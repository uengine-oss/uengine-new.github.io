const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const env = require('./env');

const TABLES = ['category', 'product', 'member', 'cart', 'orders', 'order_item', 'order_seq', 'review', 'point_log', 'notice', 'admin_log'];

async function connect() {
  const local = ['127.0.0.1', 'localhost', '::1'].includes(env.db.host);
  if (!local && !process.env.ALLOW_REMOTE_DB_RESET) {
    throw new Error(`테스트는 DB를 통째로 지우고 다시 만듭니다. 원격 DB(${env.db.host})를 쓰려면 ALLOW_REMOTE_DB_RESET=1 을 지정하세요.`);
  }
  const conn = await mysql.createConnection({ ...env.db, dateStrings: true, multipleStatements: true, charset: 'utf8mb4' });
  await conn.query("SET time_zone = '+09:00'");
  return conn;
}

const seedSql = ['db/schema.sql', 'db/02_seed.sql'].map((f) => fs.readFileSync(path.join(env.repo, f), 'utf8'));

// scripts/reset.sh 와 같은 일: 스키마(트리거 포함 전부 삭제 후 재생성) + 시드
async function reset(conn) {
  for (const sql of seedSql) await conn.query(sql);
}

async function rows(conn, sql) {
  const [result] = await conn.query(sql);
  return result;
}

async function scalar(conn, sql) {
  const [first] = await rows(conn, sql);
  return first ? Object.values(first)[0] : undefined;
}

async function snapshot(conn, exclude = []) {
  const out = {};
  for (const t of TABLES.filter((t) => !exclude.includes(t))) out[t] = await rows(conn, `SELECT * FROM ${t} ORDER BY 1, 2`);
  return out;
}

module.exports = { connect, reset, rows, scalar, snapshot };
