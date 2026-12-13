import { defineConfig } from '@playwright/test';

// Tests use their own ports and build folder, so they can run beside `npm run dev:local`
// and never overwrite the deployable `.next` build.
const fixturePort = process.env.FIXTURE_PORT || '4011';
const appPort = process.env.TEST_APP_PORT || '3217';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  use: { baseURL: `http://127.0.0.1:${appPort}`, trace: 'retain-on-failure' },
  webServer: [
    {
      command: 'node tests/fixtures/wordpress.cjs',
      url: `http://127.0.0.1:${fixturePort}/health`,
      env: { FIXTURE_PORT: fixturePort },
    },
    {
      command: `npm run build && npm run start -- --hostname 127.0.0.1 --port ${appPort}`,
      url: `http://127.0.0.1:${appPort}/api/hello`,
      env: {
        NEXT_PUBLIC_WORDPRESS_URL: `http://127.0.0.1:${fixturePort}`,
        EDISHUB_LOCAL_PREVIEW: '1',
        EDISHUB_DIST_DIR: '.next-test',
      },
      timeout: 180_000,
    },
  ],
});
