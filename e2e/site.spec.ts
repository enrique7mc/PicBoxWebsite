import { test, expect, type Page } from '@playwright/test';

const PAGES = [
  { path: '/', en: 'Bring your memories to life', es: 'Dale vida a tus recuerdos' },
  { path: '/faq', en: 'Frequently Asked Questions', es: 'Preguntas Frecuentes' },
  { path: '/privacy', en: 'Privacy Policy', es: 'Política de Privacidad' },
];

test.beforeEach(async ({ page, baseURL }) => {
  const token = process.env.VERCEL_OIDC_TOKEN;
  if (!token || !baseURL) return;
  // Vercel previews need a login. Send the token to the preview only, not to
  // other hosts such as Google Fonts.
  await page.route(`${new URL(baseURL).origin}/**`, (route) =>
    route.continue({
      headers: { ...route.request().headers(), 'x-vercel-trusted-oidc-idp-token': token },
    }),
  );
});

async function expectPage(page: Page, lang: 'en' | 'es', heading: string) {
  await expect(page.locator('h1')).toHaveText(heading);
  // index.html starts with lang="en". data-rh shows that the app has set the real value.
  await expect(page.locator('html[data-rh="lang"]')).toHaveAttribute('lang', lang);
}

for (const { path, en, es } of PAGES) {
  const esPath = path === '/' ? '/es' : `/es${path}`;

  test(`${path} has the App Store banner and no made-up rating`, async ({ page }) => {
    await page.goto(path);
    await expectPage(page, 'en', en);
    await expect(page.locator('meta[name="apple-itunes-app"]')).toHaveAttribute('content', 'app-id=6758165208');
    // Wait for the structured data before checking what it does not contain
    await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached();
    expect(await page.content()).not.toContain('aggregateRating');
  });

  test(`${esPath} is in Spanish, and EN switches it to English for good`, async ({ page }) => {
    await page.goto(esPath);
    await expectPage(page, 'es', es);
    await page.getByRole('button', { name: 'Switch to EN' }).click();
    await expect(page).toHaveURL(path);
    await expectPage(page, 'en', en);
    await page.reload();
    await expectPage(page, 'en', en);
  });

  test.describe('Spanish browser', () => {
    test.use({ locale: 'es-MX' });

    test(`${path} is in Spanish`, async ({ page }) => {
      await page.goto(path);
      await expectPage(page, 'es', es);
    });
  });
}

test('a visitor can pick a photo style', async ({ page }) => {
  await page.goto('/');
  const gallery = page.locator('#photo-styles');
  await gallery.getByRole('button', { name: 'Mosaic Wall' }).click();
  await expect(gallery.getByRole('button', { pressed: true })).toHaveText('Mosaic Wall');
  await expect(gallery.getByRole('img', { name: 'Mosaic Wall' })).toHaveCSS('opacity', '1');
  await expect(gallery.getByText('Four photos at once')).toBeVisible();
});

test('the Ken Burns iPad moves its photos', async ({ page }) => {
  await page.goto('/');
  const photo = page.getByRole('img', { name: 'iPad showing photos that slowly pan and zoom' }).locator('img').first();
  const width = async () => (await photo.boundingBox())!.width;
  const start = await width();
  await expect.poll(width).toBeGreaterThan(start);
});

test('the Spanish FAQ has Spanish questions and answers', async ({ page }) => {
  await page.goto('/es/faq');
  await page.getByRole('button', { name: '¿PicBox funciona en Apple TV?' }).click();
  await expect(page.getByText('PicBox funciona en Apple TV con tvOS 17.6 o posterior.')).toBeVisible();
  await expect(page.getByRole('button', { name: /^(How|What|Can|Do|Does|Is) / })).toHaveCount(0);
});

// Safari once made the screen as tall as the whole iPad, which cut off the clock
test('every iPad has a bezel below its screen', async ({ page }) => {
  await page.goto('/');
  const mockups = page.locator('[class*="_mockup_"]');
  await expect(mockups).toHaveCount(5);
  for (const mockup of await mockups.all()) {
    const frame = (await mockup.boundingBox())!;
    const screen = (await mockup.locator('[class*="_screen_"]').boundingBox())!;
    expect(screen.y + screen.height).toBeLessThan(frame.y + frame.height - 5);
  }
});
