// Fernway journeys. Run: STAGING_BASE_URL=http://localhost:8031 npx playwright test -c tests
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './playwright',
  workers: 1,
  timeout: 30_000,
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: {
    baseURL: process.env.STAGING_BASE_URL || 'http://localhost:8031',
    browserName: 'chromium',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
