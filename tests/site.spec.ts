import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { DISCLAIMER } from '../src/config/site';

const routes = ['/', '/dashboard', '/markets', '/getting-started', '/pricing', '/features', '/safety', '/learn', '/why-us', '/sources'];

for (const width of [360, 768, 1440]) {
  for (const route of routes) {
    test(`${route} renders directly and fits a ${width}px viewport`, async ({ page }) => {
      await page.setViewportSize({ width, height: 950 });
      const runtimeErrors: string[] = [];
      page.on('pageerror', error => runtimeErrors.push(error.message));
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('main')).toBeVisible();
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page.getByRole('contentinfo').getByText(DISCLAIMER, { exact: true })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Sources & disclosures', exact: true })).toHaveAttribute('href', /^\/sources\/?$/);
      await page.evaluate(() => document.fonts.ready);
      const dimensions = await page.evaluate(() => ({
        page: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(dimensions.page, `${route} page width at ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
      expect(runtimeErrors, 'No uncaught runtime error while rendering the route').toEqual([]);
    });
  }
}

test('the footer reaches every advertised content route', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.getByRole('contentinfo').getByRole('link').evaluateAll(links => links.map(link => link.getAttribute('href')?.replace(/\/$/, '')));
  for (const route of routes.filter(route => route !== '/')) expect(hrefs).toContain(route);
});

test('mobile navigation opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open menu', exact: true });
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(page.getByRole('button', { name: 'Close menu', exact: true })).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Markets', exact: true }).click();
  await expect(page).toHaveURL(/\/markets\/?$/);
  await expect(page.getByRole('button', { name: 'Open menu', exact: true })).toHaveAttribute('aria-expanded', 'false');
});

test('brokerage calculator changes market, applies minimums and rejects invalid input', async ({ page }) => {
  await page.goto('/pricing');
  const amount = page.locator('#trade-value');
  const total = page.getByTestId('brokerage-total');
  await expect(total).toHaveText(/MYR\s*5\.00/);
  await amount.fill('10000');
  await expect(total).toHaveText(/MYR\s*8\.00/);
  await page.getByLabel('Market', { exact: true }).selectOption('US');
  await expect(total).toHaveText(/USD\s*10\.00/);
  await amount.fill('1005');
  await expect(total).toHaveText(/USD\s*1\.01/);
  for (const input of ['', '0', '-1', '1e4', '1000000000.01']) {
    await amount.fill(input);
    await expect(amount).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByRole('main').getByRole('alert')).toBeVisible();
    await expect(total).toHaveText('—');
  }
  await amount.fill('2000');
  await expect(amount).toHaveAttribute('aria-invalid', 'false');
  await expect(total).toHaveText(/USD\s*2\.00/);
  await expect(page.getByText('Brokerage only · per order', { exact: true })).toBeVisible();
});

test('the onboarding walkthrough goes back, completes and restarts without personal fields', async ({ page }) => {
  await page.goto('/getting-started');
  const walkthrough = page.getByRole('region', { name: 'Educational onboarding walkthrough' });
  await expect(walkthrough.locator('input, select, textarea, input[type="file"]')).toHaveCount(0);
  await expect(walkthrough.getByRole('button', { name: 'Previous step' })).toBeDisabled();
  await walkthrough.getByRole('button', { name: 'Next step' }).click();
  await expect(walkthrough.getByRole('heading', { name: 'Learn what personal details real brokers request' })).toBeVisible();
  await walkthrough.getByRole('button', { name: 'Previous step' }).click();
  await expect(walkthrough.getByRole('heading', { name: 'Understand account eligibility' })).toBeVisible();
  for (let step = 0; step < 4; step++) await walkthrough.getByRole('button', { name: 'Next step' }).click();
  await walkthrough.getByRole('button', { name: 'Finish walkthrough' }).click();
  await expect(walkthrough.getByRole('heading', { name: 'Demo completed — no real account was created.' })).toBeVisible();
  await walkthrough.getByRole('button', { name: 'Restart walkthrough' }).click();
  await expect(walkthrough.getByRole('heading', { name: 'Understand account eligibility' })).toBeVisible();
});

test('dashboard search, watchlist, symbol selection and theme stay consistent', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.locator('#selected-instrument')).toHaveText('AAPL');
  await expect(page.locator('[data-widget="advanced-chart"] tv-advanced-chart')).toHaveAttribute('symbol', 'NASDAQ:AAPL');
  await page.getByLabel('Search instruments', { exact: true }).fill('Alphabet');
  await expect(page.getByRole('button', { name: 'View GOOGL', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'View MSFT', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Add GOOGL to watchlist', exact: true }).click();
  await expect(page.getByRole('button', { name: 'GOOGL already in watchlist', exact: true })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Remove GOOGL from watchlist', exact: true })).toHaveCount(1);
  await page.getByRole('button', { name: 'View GOOGL', exact: true }).click();
  await expect(page.locator('#selected-instrument')).toHaveText('GOOGL');
  await expect(page.locator('[data-widget="advanced-chart"] tv-advanced-chart')).toHaveAttribute('symbol', 'NASDAQ:GOOGL');
  await expect(page.locator('tv-advanced-chart')).toHaveCount(1);
  await page.getByRole('button', { name: 'Switch to light theme', exact: true }).click();
  await expect(page.locator('[data-widget="advanced-chart"] tv-advanced-chart')).toHaveAttribute('theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark theme', exact: true }).click();
  await expect(page.locator('[data-widget="advanced-chart"] tv-advanced-chart')).toHaveAttribute('theme', 'dark');
  await page.getByRole('button', { name: 'Remove GOOGL from watchlist', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Remove GOOGL from watchlist', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Add GOOGL to watchlist', exact: true })).toBeEnabled();
  await page.getByLabel('Search instruments', { exact: true }).fill('not-a-company');
  await expect(page.getByText('No instruments match. Try another name or market.', { exact: true })).toBeVisible();
});

test('watchlist persistence is opt-in and removable', async ({ page }) => {
  await page.goto('/dashboard');
  const storageKey = 'arus-vista-watchlist-v1';
  expect(await page.evaluate(key => localStorage.getItem(key), storageKey)).toBeNull();
  await page.getByRole('button', { name: 'Add GOOGL to watchlist', exact: true }).click();
  expect(await page.evaluate(key => localStorage.getItem(key), storageKey)).toBeNull();
  await page.getByLabel('Save list in this browser', { exact: true }).check();
  expect(JSON.parse((await page.evaluate(key => localStorage.getItem(key), storageKey))!)).toContain('NASDAQ:GOOGL');
  await page.reload();
  await expect(page.getByLabel('Save list in this browser', { exact: true })).toBeChecked();
  await expect(page.getByRole('button', { name: 'Remove GOOGL from watchlist', exact: true })).toBeVisible();
  await page.getByLabel('Save list in this browser', { exact: true }).uncheck();
  expect(await page.evaluate(key => localStorage.getItem(key), storageKey)).toBeNull();
});

test('unsupported Bursa embedding shows coverage information rather than a fake chart', async ({ page }) => {
  await page.goto('/dashboard');
  await page.getByRole('combobox', { name: /^Market/ }).selectOption('Malaysia');
  await page.getByRole('button', { name: 'View MAYBANK', exact: true }).click();
  await expect(page.locator('#selected-instrument')).toHaveText('MAYBANK');
  await expect(page.getByRole('heading', { name: 'Bursa chart unavailable in this embed', exact: true })).toBeVisible();
  await expect(page.locator('tv-advanced-chart')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Check the official symbol page', exact: false })).toHaveAttribute('href', 'https://www.tradingview.com/symbols/MYX-MAYBANK/');
});

test('mobile dashboard instrument selector updates the chart', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 850 });
  await page.goto('/dashboard');
  await page.getByLabel('Instrument', { exact: true }).selectOption('NASDAQ:MSFT');
  await expect(page.locator('#selected-instrument')).toHaveText('MSFT');
  await expect(page.locator('[data-widget="advanced-chart"] tv-advanced-chart')).toHaveAttribute('symbol', 'NASDAQ:MSFT');
});

test('mobile instrument information collapses and the expanded watchlist scrolls within its panel', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 850 });
  await page.goto('/dashboard');
  const brief = page.locator('details').filter({ has: page.getByRole('heading', { name: 'Instrument brief', exact: true }) });
  const summary = brief.locator('summary');
  const providerLink = brief.getByRole('link', { name: 'Official symbol reference', exact: false });
  await expect(brief).toHaveJSProperty('open', true);
  await expect(providerLink).toBeVisible();
  await summary.click();
  await expect(brief).toHaveJSProperty('open', false);
  await expect(providerLink).toBeHidden();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(brief).toHaveJSProperty('open', true);
  await expect(providerLink).toBeVisible();
  await page.getByRole('button', { name: 'Add GOOGL to watchlist', exact: true }).click();
  await page.getByRole('button', { name: 'Add MAYBANK to watchlist', exact: true }).click();
  const lastRemoval = page.getByRole('button', { name: 'Remove MAYBANK from watchlist', exact: true });
  const dimensions = await lastRemoval.evaluate(button => {
    const container = button.parentElement!.parentElement!;
    return { height: container.clientHeight, scrollHeight: container.scrollHeight, overflow: getComputedStyle(container).overflowY };
  });
  expect(dimensions.height).toBeLessThanOrEqual(150);
  expect(dimensions.scrollHeight).toBeGreaterThan(dimensions.height);
  expect(dimensions.overflow).toBe('auto');
  await lastRemoval.scrollIntoViewIfNeeded();
  expect(await lastRemoval.evaluate(button => button.parentElement!.parentElement!.scrollTop)).toBeGreaterThan(0);
});

test('glossary searches terms and definitions, explains no matches and clears the search', async ({ page }) => {
  await page.goto('/learn');
  const glossary = page.getByRole('region', { name: 'Your investing glossary.', exact: true });
  const search = glossary.getByRole('searchbox', { name: 'Find a term', exact: true });
  await expect(glossary.locator('dt')).toHaveCount(12);
  await search.fill('LiQuIdItY');
  await expect(glossary.locator('dt')).toHaveText(['Liquidity']);
  await expect(glossary.getByRole('status')).toHaveText(/1 term matching/);
  await search.fill('Borrowed');
  await expect(glossary.locator('dt')).toHaveText(['Margin']);
  await search.fill('not-a-financial-term');
  await expect(glossary.locator('dt')).toHaveCount(0);
  await expect(glossary.getByRole('heading', { name: 'No matching terms.', exact: true })).toBeVisible();
  await glossary.getByRole('button', { name: 'Clear search', exact: true }).click();
  await expect(search).toHaveValue('');
  await expect(glossary.locator('dt')).toHaveCount(12);
});

test('educational quiz gives immediate feedback, scores answers and resets', async ({ page }) => {
  await page.goto('/learn');
  const quiz = page.getByRole('region', { name: 'Three questions. Better habits.', exact: true });
  await expect(quiz.getByText('0 of 3 questions answered.', { exact: true })).toBeVisible();
  await quiz.getByRole('radio', { name: 'The investment will keep rising.', exact: true }).check();
  await expect(quiz.getByText('Take another look.', { exact: true })).toBeVisible();
  await quiz.getByRole('radio', { name: 'Prices rose during the displayed period; future results remain uncertain.', exact: true }).check();
  await expect(quiz.getByText('Take another look.', { exact: true })).toHaveCount(0);
  await quiz.getByRole('radio', { name: 'No. Other market, tax or FX costs may apply.', exact: true }).check();
  await quiz.getByRole('radio', { name: 'Pause and independently check the entity and its official contact details.', exact: true }).check();
  await expect(quiz.getByText('You answered all three questions. 3 of 3 correct.', { exact: true })).toBeVisible();
  await expect(quiz.getByText('Correct.', { exact: true })).toHaveCount(3);
  await quiz.getByRole('button', { name: 'Reset quiz', exact: true }).click();
  await expect(quiz.getByText('0 of 3 questions answered.', { exact: true })).toBeVisible();
  await expect(quiz.locator('input[type="radio"]:checked')).toHaveCount(0);
});

test('keyboard visitors can skip the header and navigate the primary menu', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 950 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content', exact: true })).toBeFocused();
  await expect(page.getByRole('link', { name: 'Skip to content', exact: true })).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('main').getByRole('link', { name: 'Explore Markets', exact: true })).toBeFocused();
  await page.goto('/');
  const marketsLink = page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Markets', exact: true });
  for (let presses = 0; presses < 8; presses++) {
    await page.keyboard.press('Tab');
    if (await marketsLink.evaluate(element => element === document.activeElement)) break;
  }
  await expect(marketsLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/markets\/?$/);
  await expect(marketsLink).toHaveAttribute('aria-current', 'page');
});

test('saved watchlists discard unknown IDs and duplicates when restored', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('arus-vista-watchlist-v1', JSON.stringify(['UNKNOWN:SYMBOL', 'NASDAQ:AAPL', 'NASDAQ:AAPL', 99, null])));
  await page.goto('/dashboard?symbol=UNKNOWN:SYMBOL');
  await expect(page.getByLabel('Save list in this browser', { exact: true })).toBeChecked();
  await expect(page.getByRole('button', { name: 'Remove AAPL from watchlist', exact: true })).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Remove MSFT from watchlist', exact: true })).toHaveCount(0);
  await expect(page.locator('#selected-instrument')).toHaveText('AAPL');
  await page.getByRole('button', { name: 'Remove AAPL from watchlist', exact: true }).click();
  await expect(page.getByText('Your watchlist is empty. Add an instrument from the list below.', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('arus-vista-watchlist-v1')!))).toEqual([]);
});

test('a blocked browser store keeps the watchlist usable for the visit', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Storage.prototype, 'setItem', { value() { throw new DOMException('Storage blocked for this test.', 'SecurityError'); } });
  });
  await page.goto('/dashboard');
  await page.getByLabel('Save list in this browser', { exact: true }).click();
  await expect(page.getByLabel('Save list in this browser', { exact: true })).not.toBeChecked();
  await expect(page.getByText('Browser storage is unavailable. Your watchlist works for this visit.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Add GOOGL to watchlist', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Remove GOOGL from watchlist', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Remove GOOGL from watchlist', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Add GOOGL to watchlist', exact: true })).toBeEnabled();
});

for (const route of ['/', '/pricing', '/safety', '/dashboard']) {
  test(`${route} has no detected WCAG A/AA violations in the first-party interface`, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .exclude('iframe')
      .exclude('tv-advanced-chart')
      .exclude('tv-ticker-tape')
      .exclude('tv-market-overview')
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
