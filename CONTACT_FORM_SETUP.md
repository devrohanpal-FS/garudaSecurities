# Contact Form & Email Delivery Setup Guide

All website enquiry forms ([`client/src/components/contact/ContactForm.jsx`](client/src/components/contact/ContactForm.jsx)) submit `POST /api/leads`. You can serve `/api/leads` and `/api/health` in either of two ways:

- **Option A (Recommended on Hostinger Shared Hosting — No Separate Node Server):** Ready-to-run PHP SMTP endpoints are included at `client/public/api/health.php` and `client/public/api/leads.php` (routed cleanly via `client/public/.htaccess`). After uploading `client/dist/` to `public_html/`, copy `public_html/api/config.example.php` → `public_html/api/config.local.php` and fill in your **new 16-char Gmail App Password** (`config.local.php` is gitignored and blocked from direct web access by `.htaccess`). Verify `https://garudasecurityservices.in/api/health` returns `"emailConfigured": true`.
- **Option B (Separate Node/Express Backend):** Deploy `server/` ([`server/controllers/leadController.js`](server/controllers/leadController.js)) on Render/Railway/Hostinger Node and set `VITE_API_URL=https://<backend-domain>/api` when building `client/`.

---

## 1. Required Backend Environment Variables (`server/.env`)

Copy `server/.env.example` to `server/.env` and set real values (never commit `server/.env`):

```env
PORT=5001
NODE_ENV=production
CLIENT_URL=https://garudasecurityservices.in,https://www.garudasecurityservices.in

# Optional MongoDB Persistence (email delivery works even if DB is offline)
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/garudasecurities

# JWT Secret (for admin API routes)
JWT_SECRET=replace_with_a_long_random_secret

# Nodemailer SMTP Credentials (REQUIRED for live email delivery)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=garudasecurityservices2026@gmail.com
SMTP_PASS=<16-character-gmail-app-password>

# Destination Inbox
CONTACT_EMAIL=garudasecurityservices2026@gmail.com
```

### How to Generate a Gmail App Password (`SMTP_PASS`)
1. Sign in to `garudasecurityservices2026@gmail.com` at Google Account Security.
2. Enable **2-Step Verification** if not already enabled.
3. Visit **Security → App passwords**, create an App Password labeled e.g. `Garuda Website Backend`, and copy the 16-character password into `SMTP_PASS` on your backend host (e.g., Render / Railway / Hostinger Node).

---

## 2. Required Frontend Environment Variable (`client/.env.production`)

Because the live website is hosted statically on Hostinger (`https://garudasecurityservices.in/`), the frontend build **must** know the public HTTPS URL of the running Express backend API:

```env
VITE_API_URL=https://your-backend-domain.example.com/api
```

> **Important:** If `VITE_API_URL` is left empty in production, requests go to `https://garudasecurityservices.in/api/leads`, which hits static hosting instead of the Express API. The form will accurately display an error notice with Call & WhatsApp fallback links rather than showing a false success message.

---

## 3. Form Fields, Validation & Spam Controls

- **Fields:**
  - `Full Name` (required, 2–100 chars)
  - `Mobile Number` (required, accepts `9876543210`, `+91 9876543210`, `09876543210`, normalized and validated against `^[6-9]\d{9}$`)
  - `Email Address` (optional by default, or required via `requireEmail` prop; validated when supplied)
  - `City / Location` (required: Delhi, Noida, Ghaziabad, Greater Noida, Gurugram, Faridabad, Other Delhi NCR)
  - `Property Type` (required: Home, Office, Warehouse, Factory, School / College, Hospital, Housing Society, Retail Store, Other)
  - `Service Required` (required: CCTV Camera Installation, CCTV Repair, CCTV AMC, Audio Door Phone, Video Door Phone, Video Intercom, Access Control System, Biometric Attendance, Commercial CCTV, Warehouse CCTV, Industrial Surveillance, Other Available Services)
  - `Project Description` (optional, max 2000 chars)
  - Hidden `website` honeypot field + `sourcePage` metadata
- **Backend Protections:**
  - Dedicated rate limiter on `POST /api/leads` (max 10 requests per 15 minutes per IP).
  - 2-minute duplicate submission guard per `(mobile + service)`.
  - Strict SMTP check (`503 EMAIL_NOT_CONFIGURED` if credentials are missing; `502 EMAIL_DELIVERY_FAILED` if SMTP rejects).
  - Safe error logging (logs error codes/messages without logging `SMTP_PASS` or raw credentials).

---

## 4. Verifying Live Email Delivery After Configuring Credentials

1. Check API health endpoint:
   ```bash
   curl https://your-backend-domain.example.com/api/health
   ```
   Confirm `"status": "OK"` and `"emailConfigured": true`.
2. Submit a real test enquiry on `https://garudasecurityservices.in/contact/`.
3. Confirm the UI transitions to `"Enquiry Sent Successfully"` **and** verify an email arrives in `garudasecurityservices2026@gmail.com` with subject:
   `New Customer Enquiry – Garuda Security Services`
   containing customer name, phone, email, city, property type, required service, project description, IST timestamp, and source page.
