# Feature Specification: Visitor Count Analytics (Cloudflare Free Tier)

## 1. Objective & Constraints
Measure site traffic, referrers, and page views for `https://luisotavioazevedomaciel.github.io` using Cloudflare's free tier while preserving the site's minimalist performance and privacy standards.

* **Privacy:** Zero cookies, zero personal data collection, and no GDPR consent banner required.
* **Performance Budget:** `~3 KB` deferred script (`100/100` Lighthouse score maintained).
* **Environment Isolation:** Tracking must only run in production (`import.meta.env.PROD`), excluding local `npm run dev` sessions.

---

## 2. Primary Setup: Private Traffic Dashboard (Cloudflare Web Analytics)
Tracks page views, unique visits, referrers (LinkedIn, GitHub, Google), countries, and Core Web Vitals without requiring DNS migration to Cloudflare.

### 2.1 Configuration Steps
1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com) and open **Analytics & Logs $\rightarrow$ Web Analytics**.
2. Click **Add a site**, enter `luisotavioazevedomaciel.github.io` under **Set up hostname** (unproxied external site), and copy the generated beacon token.
3. Add a repository Actions variable named `CLOUDFLARE_WEB_ANALYTICS_TOKEN` containing the generated beacon token. The deployment workflow passes it to the build as `PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN`. For production builds outside GitHub Actions, set that `PUBLIC_` variable in the build environment. The token is included in the public page source; it is not a secret.

4. `src/layouts/BaseLayout.astro` injects the module beacon before `</body>` only for production builds with a configured token. Module scripts are deferred by the browser:

```astro
{import.meta.env.PROD && import.meta.env.PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN && (
  <script
    is:inline
    type="module"
    src="https://static.cloudflareinsights.com/beacon.min.js"
    data-cf-beacon={JSON.stringify({ token: import.meta.env.PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN })}
  ></script>
)}
```

### 2.2 Where to View the Numbers
* Log in to **dash.cloudflare.com $\rightarrow$ Analytics & Logs $\rightarrow$ Web Analytics $\rightarrow$ `luisotavioazevedomaciel.github.io`**.
* *Limitation:* Numbers are private to your Cloudflare dashboard; Cloudflare Web Analytics does not expose a public API or badge widget.

---

## 3. Optional Extension: Public On-Page View Counter (Cloudflare Workers + KV)
Because GitHub Pages is static, displaying a public view count directly on articles or in the footer requires a lightweight serverless counter on Cloudflare's free tier (`100,000` reads/day, `1,000` writes/day).

* **Backend (`Cloudflare Worker + KV`):** Expose a `POST/GET` endpoint (`https://views.<worker>.workers.dev/hit?slug=<path>`) with CORS restricted to `https://luisotavioazevedomaciel.github.io` that increments the slug key in Workers KV and returns `{ "views": number }`.
* **Frontend (Astro Island):** A tiny inline `fetch()` script on article pages reads the JSON response and renders the formatted count inside a monospace metadata badge.

---

## 4. Acceptance Criteria
* [ ] Cloudflare Web Analytics beacon renders only when `import.meta.env.PROD` is `true` in `BaseLayout.astro`.
* [ ] No cookies are set in the browser (`Application -> Cookies` remains empty).
* [ ] Live visits to `/` and `/pt/` register in the Cloudflare Web Analytics dashboard after GitHub Actions deployment.
* [ ] Lighthouse Performance, Accessibility, Best Practices, and SEO remain `100/100`.