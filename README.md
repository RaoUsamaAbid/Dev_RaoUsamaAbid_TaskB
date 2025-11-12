# Micro Scraper (Task B)

A lightweight Express API that extracts essential page metadata (title, meta description, h1) from marketing pages using Puppeteer in headless mode. Handles invalid URLs, timeouts, and common navigation errors with robust error management.

## Features

- 🚀 Headless browser scraping with Puppeteer
- ⏱️ 20-second timeout protection with automatic 504 responses
- 🔄 Single retry mechanism for transient navigation errors
- 🔒 Robust URL validation and error handling
- 🤖 Configurable user-agent override
- 📦 Container-friendly (sandbox disabled for headless environments)

## Prerequisites

Before getting started, ensure you have the following installed:

- **Node.js** (version >= 20.18.0)
  - Check your version: `node --version`
  - Download from [nodejs.org](https://nodejs.org/) if needed
- **npm** (comes bundled with Node.js)
  - Check your version: `npm --version`
- **Internet connection** (required for installing dependencies and Chrome browser)
- **System requirements** for Puppeteer/Chrome:
  - Sufficient disk space (~300MB for Chrome installation)
  - Compatible operating system (macOS, Linux, or Windows)

> **Note:** Chrome/Chromium will be installed automatically via Puppeteer during setup (see Step 2 below).

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Install Chrome for Puppeteer**

   ```bash
   npx puppeteer browsers install chrome
   ```

   This is a one-time setup step that downloads Chrome for Testing to `~/.cache/puppeteer/`.

3. **Run the development server**

   ```bash
   node src/server.js
   ```

4. **Open the API**

   The service runs on `http://localhost:3000` by default.

> **Note:** If you are running this for the first time, you may need an active internet connection for `npm install` to download dependencies and for Chrome installation.

## API Details

- **Endpoint:** `GET /api/scrape?url=<encodedUrl>`
- **Query Parameters:**
  - `url` (required): HTTP/HTTPS URL to scrape
- **Successful Response:**

  ```json
  {
    "title": "Example Domain",
    "metaDescription": "This domain is for use in illustrative examples in documents.",
    "h1": "Example Domain",
    "status": 200
  }
  ```

- **Validation Errors:** Returns `400` for invalid or missing URLs.
- **Timeout Errors:** Returns `504` when request exceeds 20-second timeout.
- **Other Failures:** Returns `500` for unexpected errors.

**Example:**

```bash
curl "http://localhost:3000/api/scrape?url=https://example.com"
```

## Project Structure

```
micro-scraper/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── controllers/
│   │   └── scrapeController.js
│   ├── routes/
│   │   └── scrapeRoutes.js
│   ├── services/
│   │   └── scraperService.js
│   └── utils/
│       └── validators.js
├── package.json
└── README.md
```

## Configuration

Optional environment variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | HTTP server port |
| `REQUEST_TIMEOUT_MS` | `20000` | Request timeout in milliseconds |
| `SCRAPER_USER_AGENT` | `MicroScraperBot/1.0...` | Custom user-agent string |
| `NAVIGATION_RETRIES` | `1` | Retry attempts for navigation errors |

## Implementation Notes

- Launches Puppeteer in headless mode with sandbox disabled (safe for containerized environments).
- Waits for both network idle (`networkidle2`) and `document.readyState === "complete"` before scraping.
- Uses a 20-second watchdog timer to abort long-running requests and return `504`.
- Performs a single retry on transient network errors (bonus requirement).

## Troubleshooting

**Chrome Not Found Error:**

If you see an error like `Could not find Chrome (ver. X.X.X.X)`, run:

```bash
npx puppeteer browsers install chrome
```

This installs Chrome for Testing to `~/.cache/puppeteer/`. The error typically occurs if you skipped this step during initial setup.
