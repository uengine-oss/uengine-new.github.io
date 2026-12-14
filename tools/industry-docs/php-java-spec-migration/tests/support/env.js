// 대상 서버를 바꿀 때는 BASE_URL 하나만 지정하면 된다. 나머지는 기본값/자동 감지.
const path = require('path');

const repo = path.resolve(__dirname, '../..');

module.exports = {
  repo,
  baseURL: process.env.BASE_URL || 'http://127.0.0.1:18080',
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 13316),
    user: process.env.DB_ADMIN_USER || 'root',
    password: process.env.DB_ADMIN_PASS || 'root1234',
    database: process.env.DB_NAME || 'ganashop',
  },
  appDbUser: process.env.DB_APP_USER || 'ganashop',
  // 대상이 어느 폴더에 메일 로그/업로드 파일을 쓰는지는 global-setup 이 실제 요청으로 알아낸다.
  mailLogCandidates: process.env.MAIL_LOG
    ? [path.resolve(process.env.MAIL_LOG)]
    : [path.join(repo, 'logs/mail.log'), path.join(repo, 'java-naive/logs/mail.log')],
  uploadCandidates: process.env.UPLOAD_DIR
    ? [path.resolve(process.env.UPLOAD_DIR)]
    : [path.join(repo, 'www/upload'), path.join(repo, 'java-naive/upload')],
  cronCommand: process.env.CRON_COMMAND || 'docker compose exec -T php php /var/www/cron/daily_settle.php',
  stateDir: path.join(__dirname, '../.state'),
};
