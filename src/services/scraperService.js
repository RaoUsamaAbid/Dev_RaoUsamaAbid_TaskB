import puppeteer from 'puppeteer';
import { shouldRetryNavigation } from '../utils/validators.js';

const USER_AGENT = process.env.SCRAPER_USER_AGENT;
const NAVIGATION_RETRY_COUNT = Number(process.env.NAVIGATION_RETRIES ?? 1);
const REQUEST_TIMEOUT_MS = Number(process.env.REQUEST_TIMEOUT_MS ?? 20000);
const NAVIGATION_TIMEOUT_MS = Math.max(1000, REQUEST_TIMEOUT_MS - 2000);

export async function scrapeMetadata(targetUrl) {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    if (USER_AGENT) {
      await page.setExtraHTTPHeaders({ 'User-Agent': USER_AGENT });
    }

    await navigateWithRetry(page, targetUrl, NAVIGATION_RETRY_COUNT);

    const payload = await page.evaluate(() => {
      const title = document.title?.trim() || null;
      const metaDescription = document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || null;
      const h1 = document.querySelector('h1')?.textContent?.trim() || null;
      return { title, metaDescription, h1 };
    });

    return { ...payload, status: 200 };
  } finally {
    await browser.close();
  }
}

async function navigateWithRetry(page, targetUrl, retries) {
  let attempt = 0;
  for (;;) {
    try {
      await page.goto(targetUrl, { waitUntil: 'networkidle2', timeout: NAVIGATION_TIMEOUT_MS });
      await page.waitForFunction(() => document.readyState === 'complete', { timeout: Math.min(5000, NAVIGATION_TIMEOUT_MS) });
      return;
    } catch (error) {
      if (!shouldRetryNavigation(error) || attempt >= retries) throw error;
      attempt++;
    }
  }
}
