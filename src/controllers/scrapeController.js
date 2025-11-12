import { scrapeMetadata } from '../services/scraperService.js';
import { isValidHttpUrl, withTimeout, isTimeoutError } from '../utils/validators.js';

const REQUEST_TIMEOUT_MS = Number(process.env.REQUEST_TIMEOUT_MS ?? 20000);

export const scrapeHandler = async (req, res) => {
  const { url } = req.query;

  if (!isValidHttpUrl(url)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  try {
    const result = await withTimeout(scrapeMetadata(String(url)), REQUEST_TIMEOUT_MS);
    return res.json(result);
  } catch (error) {
    if (isTimeoutError(error)) {
      return res.status(504).json({ error: 'Timeout' });
    }

    console.error('[scrape] unexpected error', error);
    return res.status(500).json({ error: 'Failed to scrape' });
  }
};
