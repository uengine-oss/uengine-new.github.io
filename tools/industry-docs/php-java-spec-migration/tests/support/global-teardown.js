const fs = require('fs');
const path = require('path');
const env = require('./env');
const db = require('./db');

module.exports = async () => {
  const state = JSON.parse(fs.readFileSync(path.join(env.stateDir, 'target.json'), 'utf8'));
  for (const { file, content } of state.mailBackups) {
    if (content !== null) fs.writeFileSync(file, Buffer.from(content, 'base64'));
    else fs.rmSync(file, { force: true });
  }
  const conn = await db.connect();
  await db.reset(conn);
  await conn.end();
};
