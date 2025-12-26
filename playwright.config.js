const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 80000,
  expect: {
    timeout: 5000
  },
  // timeout: 30000,  // ✅ 30 seconds (was 90s)
  
  // use: {
  //   navigationTimeout: 30000,  // For page.goto()
  //   actionTimeout: 10000,      // For clicks, fills
  //   expect: {
  //     timeout: 10000  // ✅ 10 seconds (was 5s)
  //   }
  // }
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
     ['list'],
    ['allure-playwright', { outputFolder: 'test-results/allure-results' }]
  ],
  use: {
    baseURL: 'https://www.advantageonlineshopping.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});
