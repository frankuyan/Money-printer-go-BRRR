## 2025-01-05 - Missing Security Headers in Static Export
**Vulnerability:** Missing HTTP security headers (X-Frame-Options, X-Content-Type-Options, etc.) in a Next.js static export (`next export`).
**Learning:** `next.config.js` headers configuration does not apply to static exports (`next export`). Headers must be configured in the deployment platform configuration (e.g., `now.json` for Vercel, `_headers` for Netlify, or web server config).
**Prevention:** Always verify where headers are served from in static site architectures.
