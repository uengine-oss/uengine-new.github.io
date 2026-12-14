// 명세의 모든 시나리오 ID 가 .feature 에 하나씩 있는지 확인한다.
const fs = require('fs');
const path = require('path');
const env = require('./env');

const ID = /\b[A-Z]{3}-\d{3}-S\d+\b/;
const ids = (files, line) => files.flatMap((f) => fs.readFileSync(f, 'utf8').split('\n').filter((l) => line.test(l)).map((l) => l.match(ID)?.[0]).filter(Boolean));
const specRoot = path.join(env.repo, 'openspec/specs');
const specs = fs.readdirSync(specRoot).map((d) => path.join(specRoot, d, 'spec.md')).filter(fs.existsSync);
const featureRoot = path.join(__dirname, '../features');
const features = fs.readdirSync(featureRoot).map((f) => path.join(featureRoot, f));

const inSpec = ids(specs, /^#### Scenario:/);
const inTest = ids(features, /^\s*Scenario:/);
const missing = inSpec.filter((id) => !inTest.includes(id));
const extra = inTest.filter((id) => !inSpec.includes(id));
const dup = inTest.filter((id, i) => inTest.indexOf(id) !== i);
console.log(`명세 ${inSpec.length}개 / 테스트 ${inTest.length}개`);
if (missing.length) console.log('없는 시나리오:', missing.join(' '));
if (extra.length) console.log('명세에 없는 ID:', extra.join(' '));
if (dup.length) console.log('중복 ID:', dup.join(' '));
process.exit(missing.length || extra.length || dup.length ? 1 : 0);
