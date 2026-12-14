// 대상 서버가 무엇이고 부수 효과(메일 로그, 업로드 파일)를 어디에 남기는지 실제 요청으로 알아낸다.
// 후보 폴더를 추측만 하면 "메일이 없다" 류의 검사가 엉뚱한 파일을 보고 통과할 수 있어서다.
const fs = require('fs');
const path = require('path');
const { request } = require('@playwright/test');
const env = require('./env');
const db = require('./db');

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
const size = (f) => (fs.existsSync(f) ? fs.statSync(f).size : 0);

async function detect(conn) {
  await db.reset(conn);
  const api = await request.newContext({ baseURL: env.baseURL });
  const home = await api.get('/');
  if (!home.ok()) throw new Error(`대상 서버가 응답하지 않습니다: ${env.baseURL} (${home.status()})`);
  const cookie = home.headers()['set-cookie'] || '';
  const kind = /PHPSESSID/.test(cookie) ? 'php' : /JSESSIONID/.test(cookie) ? 'java' : 'other';

  const before = env.mailLogCandidates.map(size);
  await api.post('/member/login.php', { form: { email: 'gold@example.test', passwd: 'demo1234' }, maxRedirects: 0 });
  await api.post('/cart/add.php', { form: { prd_id: '1', qty: '1' } });
  await api.post('/checkout/place.php', {
    form: { rcv_zip: '04524', rcv_addr1: 'probe', rcv_name: 'probe', rcv_tel: '010' },
    maxRedirects: 0,
  });
  const mailLog = env.mailLogCandidates.find((f, i) => size(f) > before[i]);
  if (!mailLog) throw new Error(`주문 메일이 어느 후보에도 기록되지 않았습니다(DB가 대상 서버와 같은지, MAIL_LOG 를 확인): ${env.mailLogCandidates.join(', ')}`);
  fs.truncateSync(mailLog, before[env.mailLogCandidates.indexOf(mailLog)]);

  await api.post('/admin/login.php', { form: { email: 'admin@example.test', passwd: 'demo1234' }, maxRedirects: 0 });
  await api.post('/admin/products.php', {
    multipart: { act: 'reg', prd_id: '0', cate_cd: 'C10', prd_nm: 'probe', price: '1', stock: '1', prd_desc: '', img: { name: 'probe.png', mimeType: 'image/png', buffer: PNG } },
    maxRedirects: 0,
  });
  const img = await db.scalar(conn, "SELECT img_file FROM product WHERE prd_nm = 'probe'");
  const uploadDir = img && env.uploadCandidates.find((d) => fs.existsSync(path.join(d, img)));
  if (!uploadDir) throw new Error(`업로드 파일을 찾지 못했습니다(UPLOAD_DIR 확인): ${env.uploadCandidates.join(', ')}`);
  fs.unlinkSync(path.join(uploadDir, img));

  await api.dispose();
  await db.reset(conn);
  return { kind, mailLog, uploadDir };
}

module.exports = { detect, PNG };
