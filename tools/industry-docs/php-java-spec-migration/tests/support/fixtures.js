const fs = require('fs');
const path = require('path');
const { test: base, createBdd } = require('playwright-bdd');
const env = require('./env');
const db = require('./db');
const { World } = require('./world');

const test = base.extend({
  target: [async ({}, use) => {
    await use(JSON.parse(fs.readFileSync(path.join(env.stateDir, 'target.json'), 'utf8')));
  }, { scope: 'worker' }],

  sql: [async ({}, use) => {
    const conn = await db.connect();
    await use(conn);
    await conn.end();
  }, { scope: 'worker' }],

  // 시나리오마다: DB 시드, 메일 로그 비움, 업로드 파일 정리 → 서로 영향이 없다.
  world: async ({ browser, sql, target }, use) => {
    await db.reset(sql);
    fs.mkdirSync(path.dirname(target.mailLog), { recursive: true });
    fs.writeFileSync(target.mailLog, '');
    const world = new World(browser, sql, target);
    await use(world);
    await world.close();
    const filesDir = path.join(target.uploadDir, 'files');
    if (fs.existsSync(filesDir)) {
      for (const f of fs.readdirSync(filesDir)) {
        if (!target.uploads.includes(f)) fs.rmSync(path.join(filesDir, f), { recursive: true, force: true });
      }
    }
  },
});

const { Given, When, Then, Before } = createBdd(test);

// CLI/FastCGI 로만 확인할 수 있는 시나리오. Java 전환본에는 cron 스크립트가 없다.
Before({ tags: '@php-only' }, async ({ target, $test }) => {
  $test.skip(target.kind !== 'php', 'PHP cron 스크립트 전용 시나리오');
});

module.exports = { test, Given, When, Then };
