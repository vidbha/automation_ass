
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000, 
  expect: {
    timeout: 10000 
  },
  use: {
    headless: false, 
    viewport: { width: 1280, height: 720 },
    actionTimeout: 15000,
    ignoreHTTPSErrors: true,
    trace: 'on-first-retry',
  },
});