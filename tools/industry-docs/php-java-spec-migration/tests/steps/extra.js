const { expect } = require('@playwright/test');
const { Given, When, Then } = require('../support/fixtures');
const db = require('../support/db');

Then('응답은 이동이나 알림 없이 중단된다', async ({ world }) => {
  expect(world.res.status).not.toBe(302);
  expect(world.res.body).not.toContain('alert(');
});
When('같은 탭에서 {string} 로 이동한다', async ({ world }, url) => {
  // alert 뒤 history.back() 이 이어지므로 로드 완료를 기다리지 않는다.
  await world.page.goto(url, { waitUntil: 'commit' });
});

Given('{string} 행을 기억한다', async ({ world }, from) => {
  [world.rowBefore] = await db.rows(world.sql, `SELECT * FROM ${from}`);
});
Then('{string} 행은 {string} 컬럼만 {string} 로 바뀌었다', async ({ world }, from, column, value) => {
  const [row] = await db.rows(world.sql, `SELECT * FROM ${from}`);
  expect(row).toEqual({ ...world.rowBefore, [column]: value });
});

Then('우편번호별 배송비 API의 추가 배송비는 다음과 같다:', async ({ world }, table) => {
  for (const [zip, fee] of table.raw()) {
    const res = await world.send('GET', `/api/shipping_fee.php?amount=10000&zip=${encodeURIComponent(zip === '(빈 값)' ? '' : zip)}`);
    expect(JSON.parse(res.body).add_dlv_fee, `우편번호 ${zip}`).toBe(Number(fee));
  }
});

// 상품 목록의 모든 페이지를 화면 순서대로 읽는다.
async function allProducts(world, url) {
  const found = [];
  for (let page = 1; page <= 10; page++) {
    await world.request('GET', `${url}${url.includes('?') ? '&' : '?'}page=${page}`);
    const items = await (await world.screen()).locator('.prd_list > li').evaluateAll((list) => list.map((li) => ({
      id: Number(li.querySelector('a').getAttribute('href').split('id=')[1]),
      price: Number(li.querySelector('.price').textContent.replace(/[^0-9]/g, '')),
      soldout: li.textContent.includes('SOLD OUT'),
    })));
    if (!items.length) break;
    found.push(...items);
  }
  return found;
}
Then('{string} 의 전체 페이지에서 상품 {string} 은 모두 판매 가능 상품 뒤에 있다', async ({ world }, url, ids) => {
  const all = await allProducts(world, url);
  const soldout = ids.split(',').map(Number);
  expect(all.slice(-soldout.length).map((p) => p.id).sort((a, b) => a - b)).toEqual(soldout);
  expect(all.slice(-soldout.length).every((p) => p.soldout)).toBe(true);
  expect(all.slice(0, -soldout.length).some((p) => p.soldout)).toBe(false);
});
Then('{string} 의 전체 페이지는 판매 가능 상품, 품절 상품 순이고 각각 가격 오름차순이다', async ({ world }, url) => {
  const all = await allProducts(world, url);
  const total = Number(await db.scalar(world.sql, "SELECT COUNT(*) FROM product WHERE del_yn = 'N'"));
  expect(all.length).toBe(total);
  const ordered = [...all].sort((a, b) => (a.soldout - b.soldout) || (a.price - b.price));
  expect(all.map((p) => [p.soldout, p.price])).toEqual(ordered.map((p) => [p.soldout, p.price]));
});
