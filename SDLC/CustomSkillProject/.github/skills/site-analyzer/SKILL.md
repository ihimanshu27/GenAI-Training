---
name: site-analyzer
description: 'Analyze a web page for technical SEO basics. Use when you need to validate HTTP 200 response, favicon presence, title length up to 50 characters, and meta description length up to 130 characters.'
argument-hint: 'Provide a page URL to analyze, for example: https://example.com'
user-invocable: true
disable-model-invocation: false
---

# Site Analyzer

## Outcome
Produce a pass or fail audit for a single web page URL with these checks:
- HTTP response status is exactly 200
- Favicon is present via either `<link rel="icon">` or `<link rel="shortcut icon">`
- `<title>` exists and has length from 1 to 50 characters
- `<meta name="description">` exists and its `content` length is from 1 to 130 characters

## When To Use
- Quick SEO health checks before release
- Regression checks after template or CMS changes
- Validating landing pages for ads, campaigns, or product launches

## Inputs
- Required: one absolute URL (http or https)

## Procedure
1. Validate input URL.
   - Confirm it is absolute and uses `http` or `https`.
   - If invalid, stop and return `failed` with reason `invalid-url`.

2. Request the page and capture status and HTML.
   - Use available tools to fetch the target URL.
   - Record HTTP status code and the final URL after redirects.

3. Check HTTP status.
   - If status is not `200`, mark overall result `failed`.
   - Continue content checks only if HTML is available, but keep status failure in final result.

4. Parse favicon.
   - Search for `<link>` tags where `rel` contains `icon`.
   - Pass if at least one matching tag exists and has a non-empty `href`.
   - Otherwise fail with reason `favicon-missing`.

5. Parse title.
   - Extract `<title>` text.
   - Trim whitespace before counting characters.
   - Pass when length is between 1 and 50 (inclusive).
   - Fail with reason `title-missing` or `title-too-long`.

6. Parse meta description.
   - Extract `<meta name="description" content="...">` (case-insensitive on attribute name).
   - Trim whitespace before counting characters.
   - Pass when content length is between 1 and 130 (inclusive).
   - Fail with reason `meta-description-missing` or `meta-description-too-long`.

7. Return a structured report.
   - Include URL, final URL, HTTP status, and one result entry per check.
   - Include lengths for title and meta description.
   - Include `overall: pass` only if all checks pass.

## Decision Logic
- If URL is invalid: stop immediately.
- If HTTP is not 200: overall must fail.
- If one or more content checks fail: overall must fail.
- Only when all checks pass: overall is pass.

## Completion Criteria
- The report includes all four checks.
- Each check clearly states pass or fail.
- Character counts are shown for title and meta description.
- Output includes clear failure reasons and suggested fixes.

## Suggested Output Format
```json
{
  "url": "https://example.com",
  "finalUrl": "https://example.com",
  "httpStatus": 200,
  "checks": {
    "http200": { "status": "pass" },
    "favicon": { "status": "pass", "href": "/favicon.ico" },
    "title": { "status": "pass", "length": 23, "max": 50 },
    "metaDescription": { "status": "pass", "length": 121, "max": 130 }
  },
  "overall": "pass"
}
```

## Failure Guidance
- `httpStatus != 200`: investigate redirects, auth, WAF, or deployment routing.
- `favicon-missing`: add `<link rel="icon" href="/favicon.ico">` or equivalent.
- `title-too-long`: shorten title to 50 characters or fewer.
- `meta-description-too-long`: shorten description to 130 characters or fewer.