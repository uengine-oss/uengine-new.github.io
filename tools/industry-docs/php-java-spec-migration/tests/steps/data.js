const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { expect } = require('@playwright/test');
const { Given, When, Then } = require('../support/fixtures');
const db = require('../support/db');
const env = require('../support/env');

// ---- 사전 조건 --------------------------------------------------------------
Given('DB에 다음을 반영했다:', async ({ world }, sql) => { await world.sql.query(await world.expand(sql)); });
When('DB에 다음을 반영한다:', async ({ world }, sql) => { await world.sql.query(await world.expand(sql)); });

// "6x3, 9x1" = 상품 6 세 개, 상품 9 한 개
const items = (spec) => spec.split(',').map((s) => s.trim().split('x').map(Number));
Given('회원 {int} 의 장바구니에 {string} 가 담겨 있다', async ({ world }, mem, spec) => {
  for (const [prd, qty] of items(spec)) {
    await world.sql.query('INSERT INTO cart (mem_id, prd_id, qty, regdate) VALUES (?, ?, ?, NOW())', [mem, prd, qty]);
  }
});
// 비회원 장바구니(세션)는 DB로 만들 수 없으므로 화면과 같은 요청으로 담는다.
Given('장바구니에 {string} 를 담았다', async ({ world }, spec) => {
  for (const [prd, qty] of items(spec)) {
    const res = await world.send('POST', '/cart/add.php', { body: `prd_id=${prd}&qty=${qty}` });
    expect(res.body).toContain('장바구니에 담았습니다.');
  }
});
Given('{string} 값을 {string} 이름으로 기억한다', async ({ world }, query, name) => {
  world.vars[name] = await db.scalar(world.sql, await world.expand(query));
});

// ---- DB 검사 ----------------------------------------------------------------
Then('DB에서 {string} 의 값은 {string} 이다', async ({ world }, query, value) => {
  const actual = await db.scalar(world.sql, await world.expand(query));
  expect(actual === null ? 'NULL' : String(actual)).toBe(await world.expand(value));
});

// 특수값: NULL, 지금(DB 현재 시각 ±2분), 있음(NULL/빈 값이 아님)
Then('DB의 {string} 행은 다음과 같다:', async ({ world }, from, table) => {
  const found = await db.rows(world.sql, `SELECT * FROM ${await world.expand(from)}`);
  expect(found.length, `${from} 행 수`).toBe(1);
  const row = found[0];
  for (const [column, raw] of table.raw()) {
    const expected = await world.expand(raw);
    const actual = row[column];
    expect(actual, `알 수 없는 컬럼 ${column}`).not.toBeUndefined();
    if (expected === 'NULL') expect(actual, column).toBeNull();
    else if (expected === '있음') expect(actual === null || actual === '', column).toBe(false);
    else if (expected === '지금') {
      const diff = await db.scalar(world.sql, `SELECT ABS(TIMESTAMPDIFF(SECOND, '${actual}', NOW()))`);
      expect(actual, column).not.toBeNull();
      expect(Number(diff), `${column}=${actual}`).toBeLessThanOrEqual(120);
    } else expect(actual === null ? 'NULL' : String(actual), column).toBe(expected);
  }
});
Then('DB의 {string} 행은 {int} 개다', async ({ world }, from, count) => {
  expect(Number(await db.scalar(world.sql, `SELECT COUNT(*) FROM ${await world.expand(from)}`))).toBe(count);
});

Given('현재 DB 상태를 기억한다', async ({ world }) => { world.before = await db.snapshot(world.sql); });
Then('DB는 변하지 않았다', async ({ world }) => { expect(await db.snapshot(world.sql)).toEqual(world.before); });
Then('admin_log 를 제외한 DB는 변하지 않았다', async ({ world }) => {
  const { admin_log, ...before } = world.before;
  expect(await db.snapshot(world.sql, ['admin_log'])).toEqual(before);
});

Then('다음 SQL은 유일키 위반으로 거부된다:', async ({ world }, sql) => {
  await expect(world.sql.query(sql)).rejects.toMatchObject({ code: 'ER_DUP_ENTRY' });
});

// ---- 장애 주입 --------------------------------------------------------------
Given('point_log 에 기록할 때 SQL 오류가 나도록 만들었다', async ({ world }) => {
  await world.sql.query("CREATE TRIGGER test_fail_point_log BEFORE INSERT ON point_log FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'test failure'");
  world.cleanups.push(async () => { await world.sql.query('DROP TRIGGER IF EXISTS test_fail_point_log'); });
});
Given('애플리케이션이 DB에 접속할 수 없게 만들었다', async ({ world }) => {
  await world.sql.query(`ALTER USER '${env.appDbUser}'@'%' ACCOUNT LOCK`);
  world.cleanups.push(async () => {
    await world.sql.query(`ALTER USER '${env.appDbUser}'@'%' ACCOUNT UNLOCK`);
    // 커넥션 풀이 다시 붙기 전에 다음 시나리오가 시작되지 않게 한다.
    await expect.poll(async () => (await world.send('POST', '/member/login.php', { body: 'email=silver@example.test&passwd=demo1234', name: '복구확인' })).status,
      { timeout: 20_000, intervals: [300] }).toBe(302);
  });
  // 커넥션 풀을 쓰는 대상도 끊긴 상태가 되도록 기존 접속을 종료한다.
  const threads = await db.rows(world.sql, `SELECT id FROM information_schema.processlist WHERE user = '${env.appDbUser}'`);
  for (const { id } of threads) await world.sql.query(`KILL ${id}`).catch(() => {});
});

// PHP 대상은 컨테이너 마운트라 호스트에서 바꾼 것이 늦게 보인다. 보이기 전에 요청하면 장애 없이 통과해 버린다.
async function targetSees(world, flag, file) {
  if (world.target.kind !== 'php') return;
  const inside = path.posix.join('/var/www', path.relative(env.repo, file));
  await expect.poll(() => spawnSync('docker', ['compose', 'exec', '-T', 'php', 'test', ...flag, inside], { cwd: env.repo }).status,
    { timeout: 15_000, intervals: [300] }).toBe(0);
}

// 경로를 반대 종류(파일↔폴더)로 바꿔 놓으면 어떤 런타임에서도 쓰기가 실패한다.
Given('메일 로그 파일을 열 수 없게 만들었다', async ({ world }) => {
  const file = world.target.mailLog;
  fs.rmSync(file, { force: true });
  fs.mkdirSync(file);
  world.cleanups.push(async () => { fs.rmdirSync(file); fs.writeFileSync(file, ''); await targetSees(world, ['-f'], file); });
  await targetSees(world, ['-d'], file);
});
Given('업로드 저장 위치에 쓸 수 없게 만들었다', async ({ world }) => {
  const dir = path.join(world.target.uploadDir, 'files');
  const aside = `${dir}.aside`;
  fs.mkdirSync(dir, { recursive: true });
  fs.renameSync(dir, aside);
  fs.writeFileSync(dir, '');
  world.cleanups.push(async () => { fs.rmSync(dir); fs.renameSync(aside, dir); await targetSees(world, ['-d'], dir); });
  await targetSees(world, ['-f'], dir);
});

// ---- 업로드 파일 ------------------------------------------------------------
Given('업로드 폴더에 {string} 파일이 {string} 내용으로 있다', async ({ world }, name, content) => {
  const file = path.join(world.target.uploadDir, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
});
Given('업로드 폴더에 {string} 파일이 없다', async ({ world }, name) => {
  expect(fs.existsSync(path.join(world.target.uploadDir, name))).toBe(false);
});
Then('업로드 폴더에 {string} 파일이 있다', async ({ world }, name) => {
  expect(fs.existsSync(path.join(world.target.uploadDir, await world.expand(name)))).toBe(true);
});

// ---- 메일 로그 --------------------------------------------------------------
const blocks = (log) => log.split(/^={50}\n/m).slice(1);
Then('메일 로그에는 아무 것도 추가되지 않는다', async ({ world }) => { expect(world.mail()).toBe(''); });
Then('메일 로그에 메일이 {int} 통 기록된다', async ({ world }, count) => { expect(blocks(world.mail()).length).toBe(count); });
Then('메일 로그에 {string} 가 있다', async ({ world }, text) => { expect(world.mail().split('\n')).toContain(await world.expand(text)); });
Then('메일 로그에 {string} 로 시작하는 줄이 없다', async ({ world }, text) => {
  expect(world.mail().split('\n').filter((l) => l.startsWith(text))).toEqual([]);
});
Then('메일 로그의 마지막 블록은 정해진 순서와 구분선을 따른다', async ({ world }) => {
  const log = world.mail();
  expect(log).toMatch(/={50}\nDate: \d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\nFrom: 가나상사 쇼핑몰 <shop@ganasangsa\.test>\nTo: \S+\nSubject: [^\n]+\n-{50}\n[\s\S]+\n\n\n$/);
});
// 본문 전체를 줄 단위로 비교한다. YYYY-MM-DD HH:MM 자리는 {datetime} 으로 적는다.
Then('메일 본문은 다음과 같다:', async ({ world }, expected) => {
  const block = blocks(world.mail()).at(-1);
  const body = block.slice(block.indexOf(`${'-'.repeat(50)}\n`) + 51).replace(/\n+$/, '');
  const normalized = body.replace(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}/g, '{datetime}');
  expect(normalized).toBe((await world.expand(expected)).replace(/\n+$/, ''));
});
