const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { expect } = require('@playwright/test');
const { Given, When, Then } = require('../support/fixtures');
const { PNG } = require('../support/target');
const db = require('../support/db');
const env = require('../support/env');

// ---- 주문 ------------------------------------------------------------------
When('주문을 접수한다', async ({ world }) => { await world.placeOrder(); });
When('{string} 값으로 주문을 접수한다', async ({ world }, overrides) => { await world.placeOrder(overrides); });
Given('주문을 접수해 두었다', async ({ world }) => { expect((await world.placeOrder()).status).toBe(302); });
Given('{string} 값으로 주문을 접수해 두었다', async ({ world }, overrides) => { expect((await world.placeOrder(overrides)).status).toBe(302); });

// ---- 파일 첨부 POST ----------------------------------------------------------
When('POST {string} 에 파일 {string} 을 {string} 필드로 첨부하고 {string} 을 보낸다', async ({ world }, url, filename, field, body) => {
  const multipart = Object.fromEntries(body.split('&').map((kv) => kv.split('=')));
  multipart[field] = { name: filename, mimeType: filename.endsWith('.png') ? 'image/png' : 'application/pdf', buffer: PNG };
  await world.request('POST', url, { multipart });
});

// ---- 동시 요청 --------------------------------------------------------------
Given('테스트가 다음 조회로 행을 잠갔다:', async ({ world }, sql) => { await world.lock(await world.expand(sql)); });
// 표: | 브라우저 | URL | 본문 |
When('다음 POST 요청들을 보내 잠금 대기 상태로 만든다:', async ({ world }, table) => {
  await world.fire(table.hashes().map((r) => ({ method: 'POST', name: r.브라우저, url: r.URL, body: r.본문 })));
});
When('잠금을 푼다', async ({ world }) => { await world.release(); });
When('잠금을 쥔 쪽에서 다음을 반영하고 푼다:', async ({ world }, sql) => { await world.release(sql); });
Then('응답 중 {int} 건에 {string} 가 있다', async ({ world }, count, text) => {
  const hit = (r) => [r.body, r.body.replace(/<[^>]+>/g, ''), r.headers.location || ''].some((v) => v.includes(text));
  expect(world.responses.filter(hit).length).toBe(count);
});
When('첫 번째 응답을 확인한다', async ({ world }) => { world.res = world.responses[0]; });

// ---- cron / 웹 SAPI ---------------------------------------------------------
When('자동 구매확정 cron 을 CLI 로 실행한다', async ({ world }) => {
  world.stdout = execSync(env.cronCommand, { cwd: env.repo, encoding: 'utf8' });
});
When(/^cron 스크립트를 웹 서버\(php-fpm\)를 통해 실행한다$/ , async ({ world }) => {
  const script = fs.readFileSync(path.join(__dirname, '../support/fcgi.php'));
  world.stdout = execSync('docker compose exec -T php php -- /var/www/cron/daily_settle.php', { cwd: env.repo, input: script, encoding: 'utf8' });
});
Then('표준 출력은 다음 줄들이다:', async ({ world }, table) => {
  const lines = world.stdout.trim().split('\n');
  expect(lines.length, world.stdout).toBe(table.raw().length);
  table.raw().forEach(([text], i) => {
    expect(lines[i]).toMatch(/^\[\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\] /);
    expect(lines[i].slice(22)).toBe(text);
  });
});
Then('표준 출력에 {string} 가 있다', async ({ world }, text) => { expect(world.stdout).toContain(text); });
Then('표준 출력은 {string} 뿐이다', async ({ world }, text) => { expect(world.stdout.trim()).toBe(text); });

// ---- 이름이 매번 달라지는 업로드/내려받기 ------------------------------------
Then('{string} 의 파일명은 올린 시각과 원본명 {string} 로 만들어졌다', async ({ world }, query, original) => {
  const value = await db.scalar(world.sql, await world.expand(query));
  const match = String(value).match(/^(?:files\/)?(\d{8})_(\d{6})_[0-9A-Za-z]+_(.+)$/);
  expect(match, value).not.toBeNull();
  expect(match[3]).toBe(original);
  const [, d, t] = match;
  const seconds = await db.scalar(world.sql, `SELECT ABS(TIMESTAMPDIFF(SECOND, STR_TO_DATE('${d}${t}', '%Y%m%d%H%i%s'), NOW()))`);
  expect(Number(seconds)).toBeLessThanOrEqual(120);
  const relative = String(value).startsWith('files/') ? value : `files/${value}`;
  expect(fs.existsSync(path.join(world.target.uploadDir, relative))).toBe(true);
});
Then('CSV 파일명은 요청 시각의 {string} 형식이다', async ({ world }, _format) => {
  const match = world.res.headers['content-disposition'].match(/^attachment; filename="orders_(\d{8})_(\d{6})\.csv"$/);
  expect(match, world.res.headers['content-disposition']).not.toBeNull();
  const seconds = await db.scalar(world.sql, `SELECT ABS(TIMESTAMPDIFF(SECOND, STR_TO_DATE('${match[1]}${match[2]}', '%Y%m%d%H%i%s'), NOW()))`);
  expect(Number(seconds)).toBeLessThanOrEqual(120);
});

// ---- CSV (CP949) ------------------------------------------------------------
const csvLines = (res) => new TextDecoder('euc-kr', { fatal: true }).decode(res.buffer).split('\n').filter(Boolean);
Then('CSV 첫 줄은 {string} 이다', async ({ world }, header) => {
  expect(world.res.buffer.subarray(0, 3).toString('hex')).not.toBe('efbbbf');
  expect(csvLines(world.res)[0]).toBe(header);
});
Then('CSV 는 헤더를 빼고 {int} 줄이다', async ({ world }, count) => { expect(csvLines(world.res).length - 1).toBe(count); });
Then('CSV 에 다음 줄이 있다:', async ({ world }, line) => {
  const unquoted = csvLines(world.res).map((l) => l.replace(/"/g, ''));
  expect(unquoted).toContain(await world.expand(line.trim()));
});
