# Fishnet Business Website — Keyword Research & Vercel Ranking Playbook

## 1. Keyword Research (Real Indian B2B & Boat-Owner Search Intent)

### A. High-Intent Product & Price Keywords (Money Keywords)
These are searched by boat owners, fish farmers, and dealers ready to buy:
* `nylon monofilament fishing net price per kg`
* `nylon monofilament fishing net wholesale India`
* `210D nylon multifilament fishing net supplier`
* `HDPE trawl fishing net manufacturer`
* `aquaculture fish cage net price India`
* `double knot nylon gill net`
* `0.28mm / 0.32mm nylon fishing net`
* `fishing net twine and rope wholesale`

### B. Regional & Local SEO Keywords (Fastest to Rank for a 2-Month-Old Business!)
Instead of competing immediately with 30-year-old brands for `"fishing net India"`, rank first in your district/state and nearby coastal hubs:
* `fishing net supplier in [Your City / District]`
* `fishing net wholesale in [Your State, e.g. Tamil Nadu / Kerala / Andhra Pradesh / Gujarat]`
* `nylon fishnet dealer near [Your Nearest Harbor / Port]`
* `meen valai wholesale [Your City]` *(if in Tamil Nadu/Kerala, regional transliteration in FAQ/blog also captures local searches!)*

### C. Long-Tail & Specification Keywords (Low Competition, High Conversion)
* `custom mesh size fishing net manufacturer`
* `virgin nylon 6 fishing net supplier`
* `low MOQ wholesale fishing nets` (great differentiator for small boat owners!)
* `UV stabilized HDPE aquaculture net`

---

## 2. What Was Added to the Codebase for Vercel + Google Ranking
1. **`vercel.json`**:
   - `cleanUrls: true` & `trailingSlash: false` (prevents duplicate URLs like `/products` vs `/products/`).
   - Long-term `Cache-Control: public, max-age=31536000, immutable` for `/assets/*` (boosts Lighthouse Performance & repeat-visit speed).
   - Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
2. **Zero CLS & Fast LCP**:
   - All images resized & compressed (`sips`), explicit `width`/`height` on every `<img>`, `display=optional` on Google Fonts, `preload` on hero image, and `defer` on `main.js`.
3. **Full Structured Data (JSON-LD)**:
   - `WebSite`, `LocalBusiness`, `FAQPage` on `index.html`, and `BreadcrumbList` on all subpages.
4. **Crawlability**:
   - `robots.txt` + `sitemap.xml` configured for clean Vercel URLs.

---

## 3. Exact Steps to Rank #1 After Deploying to Vercel

### Step 1: Connect a Custom Domain (Important for Ranking!)
* A `*.vercel.app` subdomain can be indexed, **but a real `.com` or `.in` domain** (e.g., `yourcompanynets.com` or `.in`) builds much stronger Google trust and click-through rate.
* **Before deploying**, replace `https://yourdomain.com` in:
  * `index.html`, `products.html`, `about.html`, `contact.html` (`canonical`, `og:url`, `og:image`, JSON-LD)
  * `robots.txt` and `sitemap.xml`

### Step 2: Verify on Google Search Console (Day 1)
1. Go to [Google Search Console](https://search.google.com/search-console) and add your domain.
2. Verify ownership via **DNS TXT record** (on Vercel Domains or your domain registrar).
3. Submit your sitemap: `https://yourdomain.com/sitemap.xml`.
4. Use **URL Inspection -> Request Indexing** on `/`, `/products`, `/about`, and `/contact` so Google indexes your site within 24–48 hours instead of waiting weeks.

### Step 3: Set Up Google Business Profile (Biggest Traffic Driver for New Businesses)
* Create a free **Google Business Profile** (Google Maps) with your exact business name, harbor/office address, phone/WhatsApp, and website link.
* Upload 5–10 real photos of your net bundles, warehouse, and dispatch packages.
* Ask your first 10 customers to leave a **5-star Google Review** mentioning the product (e.g., *"Great quality nylon monofilament net and fast delivery"*).

### Step 4: Build Backlinks & B2B Citations
Google ranks new domains faster when trusted Indian directories link to your Vercel site:
* List your website URL on **IndiaMART**, **TradeIndia**, **Justdial**, **Sulekha**, and **ExportersIndia**.
* Add your website link to your **WhatsApp Business** profile, **Facebook Page**, and **YouTube Shorts** (short 15-second videos showing knot strength & bundle quality rank very well for fishnet searches!).
