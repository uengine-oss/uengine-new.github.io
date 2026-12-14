const { expect } = require('@playwright/test');
const { Given, When, Then } = require('../support/fixtures');

// ---- 로그인 / 브라우저 ----------------------------------------------------
Given('{string} 회원으로 로그인했다', async ({ world }, role) => world.login(role));
Given('관리자로 로그인했다', async ({ world }) => world.login('관리자'));
Given('{string} 브라우저에서 {string} 회원으로 로그인했다', async ({ world }, name, role) => world.login(role, name));
Given('{string} 브라우저에서 관리자로 로그인했다', async ({ world }, name) => world.login('관리자', name));
Given('{string} 브라우저를 사용한다', async ({ world }, name) => { world.current = name; });

// ---- 요청 -----------------------------------------------------------------
When('GET {string} 을 요청한다', async ({ world }, url) => { await world.request('GET', url); });
When('POST {string} 에 {string} 을 보낸다', async ({ world }, url, body) => { await world.request('POST', url, { body }); });
When('POST {string} 을 빈 본문으로 보낸다', async ({ world }, url) => { await world.request('POST', url, { body: '' }); });
When('브라우저에서 {string} 을 연다', async ({ world }, url) => { await world.open(url); });

// ---- 응답 -----------------------------------------------------------------
Then('응답 상태는 {int} 이다', async ({ world }, status) => { expect(world.res.status).toBe(status); });
Then('{string} 로 302 이동한다', async ({ world }, url) => {
  expect(world.res.status).toBe(302);
  const location = new URL(world.res.headers.location, 'http://target');
  expect(location.pathname + location.search).toBe(await world.expand(url));
});
Then('{string} 경고 후 {string} 로 이동한다', async ({ world }, message, url) => {
  expect(world.res.status).toBe(200);
  expect(world.res.body).toContain(`alert('${await world.expand(message)}')`);
  expect(world.res.body).toContain(`location.href='${await world.expand(url)}'`);
});
Then('{string} 경고 후 이전 화면으로 돌아간다', async ({ world }, message) => {
  expect(world.res.status).toBe(200);
  expect(world.res.body).toContain(`alert('${await world.expand(message)}')`);
  expect(world.res.body).toContain('history.back()');
});
Then('응답 본문은 {string} 이다', async ({ world }, body) => { expect(world.res.body.trim()).toBe(body); });
Then('응답 본문에 {string} 가 있다', async ({ world }, text) => { expect(world.res.body).toContain(await world.expand(text)); });
// "text/csv; charset=CP949" 와 "text/csv;charset=CP949" 는 HTTP 상 같은 값이다(';' 뒤 공백은 선택).
const headerValue = (v) => String(v).replace(/;\s*/g, '; ');
Then('응답 헤더 {string} 는 {string} 이다', async ({ world }, name, value) => { expect(headerValue(world.res.headers[name.toLowerCase()])).toBe(headerValue(value)); });
Then('JSON 응답은 다음과 같다:', async ({ world }, json) => { expect(JSON.parse(world.res.body)).toEqual(JSON.parse(json)); });
Then('JSON 응답의 {string} 값은 {int} 이다', async ({ world }, key, value) => { expect(JSON.parse(world.res.body)[key]).toBe(value); });

// ---- 화면 -----------------------------------------------------------------
Then('화면에 {string} 가 보인다', async ({ world }, text) => { expect(await world.text()).toContain(await world.expand(text)); });
Then('화면에 {string} 가 보이지 않는다', async ({ world }, text) => { expect(await world.text()).not.toContain(await world.expand(text)); });
Then('{string} 영역에 {string} 가 보인다', async ({ world }, selector, text) => {
  expect(await world.text(selector)).toContain(await world.expand(text));
});
Then('{string} 영역에 {string} 가 보이지 않는다', async ({ world }, selector, text) => {
  expect(await world.text(selector)).not.toContain(await world.expand(text));
});
Then('{string} 영역의 텍스트는 {string} 이다', async ({ world }, selector, text) => {
  expect(await world.texts(selector)).toEqual([await world.expand(text)]);
});
Then('{string} 요소는 {int} 개다', async ({ world }, selector, count) => {
  await expect((await world.screen()).locator(selector)).toHaveCount(count);
});
// 표의 각 줄이 같은 순서의 요소에 포함되어야 하고, 개수도 같아야 한다.
Then('{string} 목록은 순서대로 다음을 담고 있다:', async ({ world }, selector, table) => {
  const actual = await world.texts(selector);
  const expected = [];
  for (const [value] of table.raw()) expected.push(await world.expand(value));
  expect(actual.length, `실제 목록: ${JSON.stringify(actual)}`).toBe(expected.length);
  expected.forEach((value, i) => expect(actual[i]).toContain(value));
});
Then('입력란 {string} 의 값은 {string} 이다', async ({ world }, selector, value) => {
  await expect((await world.screen()).locator(selector).first()).toHaveValue(await world.expand(value));
});
Then('{string} 의 {string} 속성은 {string} 이다', async ({ world }, selector, attr, value) => {
  await expect((await world.screen()).locator(selector).first()).toHaveAttribute(attr, await world.expand(value));
});
Then('{string} 요소에 취소선이 있다', async ({ world }, selector) => {
  await expect((await world.screen()).locator(selector).first()).toHaveAttribute('style', /line-through/);
});
Then('알림창에 {string} 가 떴다', async ({ world }, message) => { expect(world.dialogs).toContain(message); });
Then('브라우저 주소는 {string} 이다', async ({ world }, url) => {
  await world.page.waitForURL((u) => u.pathname + u.search === url);
});
