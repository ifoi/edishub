import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  use: { baseURL: 'http://127.0.0.1:3217', trace: 'retain-on-failure' },
  webServer: [
    { command: 'node tests/fixtures/wordpress.cjs', url: 'http://127.0.0.1:4010/health' },
    {
      command: 'npm run build && npm run start -- --hostname 127.0.0.1 --port 3217',
      url: 'http://127.0.0.1:3217/api/hello',
      env: { NEXT_PUBLIC_WORDPRESS_URL: 'http://127.0.0.1:4010', EDISHUB_LOCAL_PREVIEW: '1' },
      timeout: 180_000,
    },
  ],
});
