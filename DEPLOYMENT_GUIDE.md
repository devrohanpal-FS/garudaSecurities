# Production Deployment Guide — Garuda Security Services

> **Do not deploy to production until all manual credentials (`VITE_API_URL`, `SMTP_PASS`, GSC/GA4 IDs) are configured and approved after testing.**

---

## 1. Architecture Overview

- **Frontend (`client/`):** Static React + Vite SSG output (`client/dist/`), deployed to **Hostinger** (`public_html/`) using `client/public/.htaccess` (copied automatically into `client/dist/.htaccess` during `npm run build`).
- **Backend (`server/`):** Node.js + Express API (`server/server.js`), deployed to a Node.js host (e.g., Render, Railway, VPS, or Hostinger Node hosting) so `POST /api/leads` delivers real emails via Nodemailer.

---

## 2. Step 1 — Deploy Backend API (`server/`)

1. Deploy `server/` with:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start` (`node server.js`)
2. Set production environment variables on the backend host:
   - `NODE_ENV=production`
   - `PORT=5001` (or host-assigned port)
   - `CLIENT_URL=https://garudasecurityservices.in,https://www.garudasecurityservices.in`
   - `SMTP_HOST=smtp.gmail.com`
   - `SMTP_PORT=587`
   - `SMTP_USER=garudasecurityservices2026@gmail.com`
   - `SMTP_PASS=<your_gmail_app_password>`
   - `CONTACT_EMAIL=garudasecurityservices2026@gmail.com`
   - `JWT_SECRET=<strong_random_secret>`
   - `MONGODB_URI=<optional_mongodb_atlas_uri>`
3. Verify `/api/health` returns `{"status":"OK","emailConfigured":true,...}`.

---

## 3. Step 2 — Build Frontend (`client/`) With Production Env Vars

Create `client/.env.production` (do NOT commit secrets; `VITE_*` variables are public client build config):

```env
VITE_API_URL=https://your-backend-domain.example.com/api
VITE_GSC_VERIFICATION=your_google_search_console_token
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GTM_ID=
```

Run build and automated SEO checks from repo root:

```bash
npm --prefix client run build
npm --prefix client run verify:seo
```

Confirm `verify:seo` reports `PASSED: 28 indexable SSG routes, 3 noindex routes (incl. 404.html)...`.

---

## 4. Step 3 — Upload `client/dist/` to Hostinger

1. Upload the **entire contents** of `client/dist/` (including the hidden `.htaccess` file!) to Hostinger's `public_html/` directory (replacing the previous build files cleanly so old `assets /` folders are removed).
2. Confirm directory listing includes:
   - `.htaccess`
   - `404.html`
   - `index.html`
   - `robots.txt`
   - `sitemap.xml`
   - `assets/`, `images/`, `about/`, `cctv-installation/`, `cctv-installation-in-delhi/`, etc.

---

## 5. Step 4 — Post-Deployment Production Verification Checklist

Run these checks against `https://garudasecurityservices.in/` immediately after deployment:

1. **HTTP Status & Redirects:**
   - `https://garudasecurityservices.in/` → `200 OK`
   - `http://garudasecurityservices.in/` → `301` → `https://garudasecurityservices.in/`
   - `https://www.garudasecurityservices.in/` → `301` → `https://garudasecurityservices.in/`
   - `https://garudasecurityservices.in/cctv-installation/` → `200 OK` (no redirect!)
   - `https://garudasecurityservices.in/services/cctv-installation` → `301` → `https://garudasecurityservices.in/cctv-installation/`
   - `https://garudasecurityservices.in/nonexistent-check-404` → **`404 Not Found`** serving `404.html` (`noindex, nofollow`)
2. **Sitemap & Robots:**
   - `https://garudasecurityservices.in/robots.txt` → `200 text/plain`
   - `https://garudasecurityservices.in/sitemap.xml` → `200 application/xml` (28 trailing-slash URLs)
3. **Structured Data & Live Rendering:**
   - Test homepage, a service page, a location page, and a blog article in Google Rich Results Test and Schema.org Validator.
4. **Live Lead Form & WhatsApp:**
   - Submit a live test enquiry on `/contact/` and confirm arrival in `garudasecurityservices2026@gmail.com`.
   - Test the floating WhatsApp button on mobile and desktop (`https://wa.me/918766269731`).
5. **Search Console:**
   - Verify property ownership in Google Search Console and submit `https://garudasecurityservices.in/sitemap.xml`.
