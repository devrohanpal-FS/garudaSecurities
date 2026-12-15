# Remaining Manual Tasks (Action Required Before / After Deployment)

These tasks require account credentials, external dashboards, or manual verification that cannot be completed autonomously from the local repository:

---

## 1. Backend Hosting & Gmail SMTP Credentials (Critical)
- [ ] Deploy the `server/` Node.js application to an active Node host (Render / Railway / Hostinger Node / VPS).
- [ ] Generate a 16-character **Gmail App Password** for `garudasecurityservices2026@gmail.com` and set `SMTP_USER`, `SMTP_PASS`, and `CONTACT_EMAIL=garudasecurityservices2026@gmail.com` in production environment variables.
- [ ] Set `VITE_API_URL` in `client/.env.production` to the live backend `/api` URL before running the final `npm --prefix client run build` for Hostinger upload.
- [ ] Perform a real end-to-end test submission from the live form and verify the email arrives in `garudasecurityservices2026@gmail.com` (real SMTP delivery remains **unverified** until live credentials are added).

---

## 2. Google Search Console, GA4 & Google Tag Manager
- [ ] Create/access the **Google Search Console** property for `https://garudasecurityservices.in/`.
- [ ] Copy the HTML verification token into `VITE_GSC_VERIFICATION` in `client/.env.production` (or use DNS TXT verification on Hostinger).
- [ ] Create a **Google Analytics 4** property and set `VITE_GA_MEASUREMENT_ID` (and optionally `VITE_GTM_ID`) in `client/.env.production`.
- [ ] After deployment, submit `https://garudasecurityservices.in/sitemap.xml` inside Google Search Console and inspect key URLs (`/`, `/cctv-installation/`, `/cctv-installation-in-delhi/`).

---

## 3. Google Business Profile (GBP) & Social Verification
- [ ] Verify / claim the Google Business Profile manually (do not automate account changes) ensuring exact consistency:
  - **Business Name:** Garuda Security Services
  - **Primary Category:** Security System Installation Service (plus relevant secondary categories: CCTV installation/repair)
  - **Phone / WhatsApp:** `+91 87662 69731`
  - **Address:** `E-70, DCM Colony, Nathupura, Delhi - 110084`
  - **Hours:** `Mon - Sun: 10:00 AM - 8:00 PM`
  - **Website:** `https://garudasecurityservices.in/`
  - **Service Areas:** Delhi, Noida, Ghaziabad, Greater Noida, Gurugram, Faridabad
- [ ] Once confirmed, share your verified Google Business Profile URL and official social profile URLs (Facebook, Instagram, LinkedIn, YouTube) so they can be added to `sameAs` in `schemaGenerator.js`, `hasMap` in `LocalBusiness` schema, and the footer.

---

## 4. Browser, Mobile & Live Validation Checks
- [ ] Test the rebuilt `client/dist/` in a desktop & mobile Chrome browser (Chrome DevTools remote debugging was unavailable during local audit, so live browser console/hydration inspection and responsive layout checks remain to be confirmed visually).
- [ ] Replace placeholder project counts (`5,000+ Completed Projects`, `1,240+ Verified Reviews`, `4.9★`) or verify exact figures from your actual business records & Google Business Profile.
- [ ] Run Google **Rich Results Test**, **Schema.org Validator**, and **PageSpeed Insights** on live URLs once deployed to Hostinger.
- [ ] Verify Hostinger `.htaccess` rules on live domain (`https://garudasecurityservices.in/nonexistent-check` returns `404`, legacy `/services/cctv-installation` returns `301` to `/cctv-installation/`).
- [ ] Review changes on branch `feature/garuda-complete-seo-lead-generation` before merging to `main` and uploading `client/dist/` to Hostinger.
