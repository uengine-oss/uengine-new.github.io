const { defineConfig } = require('@playwright/test');
const { defineBddConfig } = require('playwright-bdd');
const env = require('./support/env');

const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: ['steps/*.js', 'support/fixtures.js'],
  missingSteps: 'fail-on-gen',
});

module.exports = defineConfig({
  testDir,
  // 모든 시나리오가 DB 하나를 시드 상태로 되돌려 가며 쓰므로 반드시 순차 실행한다.
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 30_000,
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }], ['html', { open: 'never' }]],
  globalSetup: require.resolve('./support/global-setup'),
  globalTeardown: require.resolve('./support/global-teardown'),
  use: { baseURL: env.baseURL },
});
