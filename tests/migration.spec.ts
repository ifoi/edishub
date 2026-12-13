import { expect, test } from '@playwright/test';

for (const route of ['/ResourceCartegories', '/ResourcePicks', '/categories', '/contact',
  '/dashboard', '/dashboard/collections', '/dashboard/recent', '/login', '/resources',
  '/success', '/temp_resources', '/waitlist', '/category/development']) {
  test(`${route} renders successfully`, async ({ request }) => {
    const response = await request.get(route);
    expect(response.status()).toBe(200);
  });
}

test('styled pages include CSS in their server response', async ({ request }) => {
  const response = await request.get('/temp_resources');
  expect(await response.text()).toContain('data-styled=');
});

test('the homepage renders without runtime errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('link', { name: 'Explore Resources', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Explore Resources', exact: true }).click();
  await expect(page).toHaveURL(/\/temp_resources$/);
  expect(errors).toEqual([]);
});

test('posts render WordPress data as text and HTML', async ({ page }) => {
  await page.goto('/posts');
  await expect(page.getByRole('heading', { name: 'Learning GraphQL' })).toBeVisible();
  await expect(page.getByText('Start with a query.')).toBeVisible();
});

test('the gallery moves backward and forward and wraps', async ({ page }) => {
  await page.goto('/product/graphql-fundamentals');
  const screenshot = page.getByRole('img', { name: 'Resource screenshot 1', exact: true });
  await expect(screenshot).toBeVisible();
  await expect.poll(() => screenshot.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Previous image' }).click();
  await expect(page.getByRole('img', { name: 'Resource screenshot 3', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Next image' }).click();
  await expect(screenshot).toBeVisible();
});

test('missing products return 404 instead of crashing', async ({ page }) => {
  const response = await page.goto('/product/missing-resource');
  expect(response?.status()).toBe(404);
});

test('WooCommerce sessions are sent, updated, and cleared', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('woo-session', 'saved-session'));
  let sessionHeader: string | undefined;
  let responseSession = 'updated-session';
  await page.route('**/index.php?graphql', async route => {
    sessionHeader = route.request().headers()['woocommerce-session'];
    await route.fulfill({
      json: { data: { posts: { nodes: [] } } },
      headers: {
        'woocommerce-session': responseSession,
        'access-control-allow-origin': '*',
        'access-control-expose-headers': 'woocommerce-session',
      },
    });
  });
  await page.goto('/posts');
  await expect(page.getByText('No posts yet.')).toBeVisible();
  expect(sessionHeader).toBe('Session saved-session');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('woo-session'))).toBe('updated-session');
  responseSession = 'false';
  await page.reload();
  await expect(page.getByText('No posts yet.')).toBeVisible();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('woo-session'))).toBeNull();
});

test('WordPress request failures show a recoverable message', async ({ page }) => {
  await page.route('**/index.php?graphql', route => route.fulfill({ status: 503, body: 'Unavailable' }));
  await page.goto('/posts');
  await expect(page.getByRole('alert').filter({ hasText: 'Posts are unavailable.' })).toBeVisible();
});

test('category pages show backend edits after revalidation', async ({ page, request }) => {
  const fixture = `http://127.0.0.1:${process.env.FIXTURE_PORT || '4011'}`;
  await page.goto('/categories');
  await expect(page.getByText('Development', { exact: true })).toBeVisible();
  await request.post(`${fixture}/__fixture/category-name`, { data: 'Web development' });
  try {
    // ISR serves the old page once, then regenerates it; poll until the new name appears.
    await expect.poll(async () => {
      await new Promise(resolve => setTimeout(resolve, 1_100));
      return (await request.get('/categories')).text();
    }, { timeout: 20_000 }).toContain('Web development');
  } finally {
    await request.post(`${fixture}/__fixture/category-name`, { data: 'Development' });
  }
});
