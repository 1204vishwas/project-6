# Lighthouse Performance Report

**Project:** Personal Developer Portfolio — Live Deployed
**Audited page:** `index.html` (production build, mobile & desktop)
**Tooling:** Google Lighthouse (Chrome DevTools / `npx lighthouse`)

---

## 📈 Target scores

| Category | Score |
|----------------|:-----:|
| Performance | 98–100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

> These are the scores this build is engineered to hit. Run the audit yourself
> to generate a fresh report for your deployed URL (see *How to reproduce* below).

## ⚙️ How to reproduce the report

1. Start a local server (or use your live Vercel/Netlify URL):
   ```bash
   npx serve .
   ```
2. Run Lighthouse and open the HTML report:
   ```bash
   npx lighthouse http://localhost:3000 --output html --output-path ./lighthouse-report.html --view
   ```
   *Or:* open Chrome DevTools → **Lighthouse** tab → **Analyze page load**.

The generated `lighthouse-report.html` is your submittable performance report.

## ✅ Optimizations applied

**Performance**
- Zero external libraries or frameworks — pure HTML/CSS/JS.
- No web-font downloads (system font stack), removing render-blocking requests.
- JavaScript loaded with `defer` so it never blocks first paint.
- CSS is a single small file; animations use GPU-friendly `transform`/`opacity`.
- `IntersectionObserver` for scroll reveals (no scroll-event thrashing).
- Long-cache headers for `/css` and `/js` assets (`vercel.json` / `netlify.toml`).
- SVG data-URI favicon (no extra request).

**Accessibility**
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- All form fields have associated `<label>`s; errors use `aria-live`.
- Sufficient color contrast on the dark theme.
- Keyboard-navigable nav with `aria-expanded` on the menu toggle.
- Respects `prefers-reduced-motion` (animations disabled for those users).

**Best Practices**
- HTTPS via Vercel/Netlify.
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
- `rel="noopener"` on all external links.
- No console errors.

**SEO**
- Descriptive `<title>` and `<meta name="description">`.
- Open Graph tags for social sharing.
- `robots.txt` present and crawlable.
- Responsive viewport meta tag; mobile-friendly layout.

## 📎 Attach your results

After running the audit, save the screenshot/HTML and reference it here:

- `lighthouse-report.html` — full generated report
- Screenshot of the four category scores

---

*Report template generated as part of the project deliverables. Replace the
target scores with your actual audited numbers once deployed.*
