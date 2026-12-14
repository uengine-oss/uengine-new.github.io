const fs = require('fs');
const { expect } = require('@playwright/test');
const env = require('./env');
const db = require('./db');

const ACCOUNTS = { 실버: 'silver', 골드: 'gold', VIP: 'vip', 관리자: 'admin' };
const SHIPPING = {
  rcv_zip: '04524', rcv_addr1: '서울 마포구 가나로 1', rcv_addr2: '101호',
  rcv_name: '홍길동', rcv_tel: '010-1234-5678', dlv_memo: '', use_point: '0',
};

const norm = (s) => String(s).replace(/\s+/g, ' ').trim();

// "a=1&qty[6]=5" 형태를 인코딩 전 값 그대로 읽는다.
const pairs = (body) => body.split('&').filter(Boolean).map((kv) => {
  const i = kv.indexOf('=');
  return i < 0 ? [kv, ''] : [kv.slice(0, i), kv.slice(i + 1)];
});

class World {
  constructor(browser, sql, target) {
    Object.assign(this, { browser, sql, target });
    this.clients = new Map();
    this.current = '기본';
    this.cleanups = [];
    this.vars = {};
    this.res = null;
    this.live = null;
  }

  async client(name = this.current) {
    if (!this.clients.has(name)) this.clients.set(name, await this.browser.newContext({ baseURL: env.baseURL }));
    return this.clients.get(name);
  }

  // {today}, {ordno:1}, {memo:이름} 치환
  async expand(text) {
    let out = String(text);
    for (const [all, key, arg] of [...out.matchAll(/\{(today|month|ordno|orddate|var)(?::([^}]+))?\}/g)]) {
      let value;
      if (key === 'today') value = String(await db.scalar(this.sql, "SELECT DATE_FORMAT(CURDATE(), '%Y%m%d')"));
      else if (key === 'month') value = await db.scalar(this.sql, "SELECT DATE_FORMAT(CURDATE(), '%Y-%m')");
      else if (key === 'orddate') value = await db.scalar(this.sql, `SELECT DATE_FORMAT(ord_date, '%Y.%m.%d') FROM orders WHERE ord_id = ${Number(arg)}`);
      else if (key === 'ordno') value = await db.scalar(this.sql, `SELECT ord_no FROM orders WHERE ord_id = ${Number(arg)}`);
      else value = this.vars[arg];
      out = out.replace(all, value);
    }
    return out;
  }

  async send(method, url, { body, multipart, name } = {}) {
    const context = await this.client(name);
    const options = { method, maxRedirects: 0 };
    if (multipart) options.multipart = multipart;
    else if (body !== undefined) {
      options.data = new URLSearchParams(pairs(await this.expand(body))).toString();
      options.headers = { 'content-type': 'application/x-www-form-urlencoded' };
    }
    const response = await context.request.fetch(await this.expand(url), options);
    const buffer = await response.body();
    return { status: response.status(), headers: response.headers(), buffer, body: buffer.toString('utf8') };
  }

  async request(method, url, options) {
    this.live = null;
    this.res = await this.send(method, url, options);
    return this.res;
  }

  async login(role, name) {
    const account = ACCOUNTS[role];
    const url = role === '관리자' ? '/admin/login.php' : '/member/login.php';
    const res = await this.send('POST', url, { body: `email=${account}@example.test&passwd=demo1234`, name });
    expect(res.status, `${role} 로그인`).toBe(302);
  }

  async placeOrder(overrides = '', name) {
    const fields = { ...SHIPPING, ...Object.fromEntries(pairs(overrides)) };
    const body = Object.entries(fields).map(([k, v]) => `${k}=${v}`).join('&');
    return this.request('POST', '/checkout/place.php', { body, name });
  }

  // 화면 검사: 마지막 응답 HTML 을 (스크립트 없이) 그려서 본다.
  async screen() {
    if (this.live) return this.live;
    if (!this.viewer) {
      this.viewerContext = await this.browser.newContext({ javaScriptEnabled: false });
      await this.viewerContext.route('**/*', (route) => (new URL(route.request().url()).pathname.endsWith('.css') ? route.continue() : route.abort()));
      this.viewer = await this.viewerContext.newPage();
    }
    await this.viewer.setContent(this.res.body.replace('<head>', `<head><base href="${env.baseURL}/">`), { waitUntil: 'load' });
    return this.viewer;
  }

  async text(selector = 'body') {
    const page = await this.screen();
    return norm((await page.locator(selector).allInnerTexts()).join(' '));
  }

  async texts(selector) {
    const page = await this.screen();
    return (await page.locator(selector).allInnerTexts()).map(norm);
  }

  // 실제 브라우저로 열기(alert, history.back 등 스크립트 동작 확인)
  async open(url) {
    const page = await (await this.client()).newPage();
    this.dialogs = [];
    page.on('dialog', async (d) => { this.dialogs.push(d.message()); await d.accept(); });
    await page.goto(await this.expand(url));
    this.live = page;
    this.page = page;
    return page;
  }

  mail() {
    return fs.existsSync(this.target.mailLog) && fs.statSync(this.target.mailLog).isFile() ? fs.readFileSync(this.target.mailLog, 'utf8') : '';
  }

  async lock(sql) {
    this.locker = await db.connect();
    this.cleanups.push(async () => { await this.locker.end(); });
    await this.locker.query('START TRANSACTION');
    await this.locker.query(sql);
  }

  // 요청을 보내 두고, DB에서 잠금 대기가 보일 때까지 기다린다(타이밍에 의존하지 않기 위해).
  async fire(requests) {
    this.pending = requests.map((r) => this.send(r.method, r.url, { body: r.body, name: r.name }));
    await expect.poll(async () => Number(await db.scalar(this.sql,
      "SELECT COUNT(*) FROM information_schema.innodb_trx WHERE trx_state = 'LOCK WAIT'")),
    { timeout: 10_000, intervals: [150] }).toBeGreaterThanOrEqual(requests.length);
  }

  async release(sql) {
    if (sql) await this.locker.query(await this.expand(sql));
    await this.locker.query('COMMIT');
    this.responses = await Promise.all(this.pending);
    this.res = this.responses[0];
  }

  async close() {
    for (const cleanup of this.cleanups.reverse()) await cleanup();
    for (const context of this.clients.values()) await context.close();
    await this.viewerContext?.close();
  }
}

module.exports = { World, SHIPPING, norm };
