const fs = require('fs');
const path = require('path');
const env = require('./env');
const db = require('./db');
const { detect } = require('./target');

module.exports = async () => {
  fs.mkdirSync(env.stateDir, { recursive: true });
  const conn = await db.connect();
  try {
    await conn.query(`ALTER USER IF EXISTS '${env.appDbUser}'@'%' ACCOUNT UNLOCK`);
    // 테스트가 비우고 덮어쓰는 개발자의 메일 로그는 보관했다가 끝나면 되돌린다.
    const mailBackups = env.mailLogCandidates.map((f) => ({ file: f, content: fs.existsSync(f) ? fs.readFileSync(f, 'base64') : null }));
    const target = await detect(conn);
    const filesDir = path.join(target.uploadDir, 'files');
    const uploads = fs.existsSync(filesDir) ? fs.readdirSync(filesDir) : [];
    fs.writeFileSync(path.join(env.stateDir, 'target.json'), JSON.stringify({ ...target, uploads, mailBackups }));
    console.log(`대상: ${env.baseURL} (${target.kind})\n메일 로그: ${target.mailLog}\n업로드: ${target.uploadDir}`);
  } finally {
    await conn.end();
  }
};
