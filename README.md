# ST Pay — Multi-Page Direct UPI Payment Gateway

## Included Files
- `index.html` — Landing page with scroll reveal animations, word-by-word tagline reveal, real UPI app strip, and in-page login modal.
- `dashboard.html` — Merchant dashboard connected to your Firebase (`st-developer-d5f35`) with in-page login/signup (no page redirect), UPI settings, HTML snippet generator, and live orders table.
- `pay.html` — Smart UPI checkout page with Android/iOS/Desktop detection, brand-accurate SVG app icons, preferred app pinning, dynamic QR code, and 12-digit UTR confirmation.
- `thanks.html` — Confirmation page with high-resolution `800x1100` Canvas PNG receipt download, Print/PDF, and automatic merchant redirect.
- `guide.html` — Step-by-step website integration guide with architecture diagram and interactive OpenStreetMap (Leaflet.js).
- `404.html` — Branded 404 fallback page.
- `assets/style.css` — Shared design system with 4 instant themes (`obsidian` default, `light`, `slate`, `emerald`), 3-line categorized drawer, and fluid scroll animations.
- `assets/app.js` — Shared Firebase Auth/RTDB module, in-page login/signup modal controller, theme manager, and scroll animation observers.
- `robots.txt`, `sitemap.xml`, `manifest.json`, `favicon.svg` — Google Search Console, SEO, and PWA files.
- `worker.js` & `firebase-rules.json` — Optional Cloudflare Worker auto-verification backend and Firebase database security rules.

## Setup Checklist
1. In **Firebase Console → Authentication → Sign-in method**, enable **Email/Password** and **Google**.
2. In **Firebase Console → Authentication → Settings → Authorized domains**, add your live domain (e.g. `yourusername.github.io` or your custom domain) so the in-page Google popup works.
3. Paste `firebase-rules.json` into **Firebase Realtime Database → Rules**.
4. Replace `https://yourdomain.com` in `sitemap.xml`, `robots.txt`, and HTML `<link rel="canonical">` tags with your real domain, then submit `sitemap.xml` in Google Search Console.
