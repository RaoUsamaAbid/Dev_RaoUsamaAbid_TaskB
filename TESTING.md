# Testing Guide - Curl Requests

This document contains curl requests to test all endpoints and scenarios of the Micro Scraper API.

## Prerequisites

1. Start the server:
   ```bash
   node src/server.js
   ```

2. The server runs on `http://localhost:3010` by default (or the port specified in your `PORT` environment variable).

---

## Health Check

### Test Health Endpoint
```bash
curl -X GET http://localhost:3010/health
```

**Expected Response:**
```json
{"status":"ok"}
```

---

## Scraping Endpoint

### 1. Successful Scrape - Basic Example
```bash
curl -X GET "http://localhost:3010/api/scrape?url=https://example.com"
```

**Expected Response:**
```json
{
  "title": "Example Domain",
  "metaDescription": "This domain is for use in illustrative examples in documents.",
  "h1": "Example Domain",
  "status": 200
}
```

### 2. Successful Scrape - With URL Encoding
For URLs with special characters, use URL encoding:
```bash
curl -X GET "http://localhost:3010/api/scrape?url=https://www.google.com/search?q=test&hl=en"
```

Or use `--data-urlencode` with curl:
```bash
curl -G "http://localhost:3010/api/scrape" --data-urlencode "url=https://www.google.com/search?q=test&hl=en"
```

### 3. Successful Scrape - Marketing Page
```bash
curl -X GET "http://localhost:3010/api/scrape?url=https://www.github.com"
```

### 4. Successful Scrape - Another Example
```bash
curl -X GET "http://localhost:3010/api/scrape?url=https://nodejs.org"
```

---

## Error Scenarios

### 5. Missing URL Parameter (400 Error)
```bash
curl -X GET "http://localhost:3010/api/scrape"
```

**Expected Response:**
```json
{"error":"Invalid URL"}
```

### 6. Invalid URL - Not HTTP/HTTPS (400 Error)
```bash
curl -X GET "http://localhost:3010/api/scrape?url=ftp://example.com"
```

**Expected Response:**
```json
{"error":"Invalid URL"}
```

### 7. Invalid URL - Malformed (400 Error)
```bash
curl -X GET "http://localhost:3010/api/scrape?url=not-a-url"
```

**Expected Response:**
```json
{"error":"Invalid URL"}
```

### 8. Invalid URL - Empty String (400 Error)
```bash
curl -X GET "http://localhost:3010/api/scrape?url="
```

**Expected Response:**
```json
{"error":"Invalid URL"}
```

### 9. Non-existent Domain (500 Error)
```bash
curl -X GET "http://localhost:3010/api/scrape?url=https://this-domain-definitely-does-not-exist-12345.com"
```

**Expected Response:**
```json
{"error":"Failed to scrape"}
```

### 10. Timeout Scenario (504 Error)
For testing timeout, you can use a URL that takes too long to respond (if you have one), or wait for the 20-second timeout:
```bash
curl -X GET "http://localhost:3010/api/scrape?url=https://httpstat.us/200?sleep=25000" --max-time 25
```

**Expected Response (after 20 seconds):**
```json
{"error":"Timeout"}
```

---

## Pretty Print JSON Responses

Add `| jq` to format JSON responses (requires `jq` to be installed):

```bash
curl -X GET "http://localhost:3010/api/scrape?url=https://example.com" | jq
```

---

## Verbose Output (Debugging)

Use `-v` flag to see request/response headers:

```bash
curl -v -X GET "http://localhost:3010/api/scrape?url=https://example.com"
```

---

## Testing with Different Ports

If your server runs on a different port (e.g., 3000), replace `3010` with your port:

```bash
curl -X GET "http://localhost:3000/api/scrape?url=https://example.com"
```

---

## Quick Test Script

You can save this as `test.sh` and run it:

```bash
#!/bin/bash

BASE_URL="http://localhost:3010"

echo "1. Testing Health Check..."
curl -s "$BASE_URL/health" | jq
echo -e "\n"

echo "2. Testing Successful Scrape..."
curl -s "$BASE_URL/api/scrape?url=https://example.com" | jq
echo -e "\n"

echo "3. Testing Missing URL..."
curl -s "$BASE_URL/api/scrape" | jq
echo -e "\n"

echo "4. Testing Invalid URL..."
curl -s "$BASE_URL/api/scrape?url=not-a-url" | jq
echo -e "\n"
```

Make it executable and run:
```bash
chmod +x test.sh
./test.sh
```

