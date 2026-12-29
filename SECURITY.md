# Security

This repository hosts a **static** Next.js site (exported to `out/` and deployed to GitHub Pages). There is no application server or database in this project.

## What we implement in code

- **Content-Security-Policy** (and related policies) via `<meta http-equiv="...">` in `app/layout.tsx`, built in `lib/csp.ts`. Allowed third parties match the site: Formspree, Google Fonts, Unsplash, and optionally hCaptcha.
- **Contact form**: JSON POST to Formspree, **honeypot** field `_gotcha`, optional **hCaptcha** when `NEXT_PUBLIC_HCAPTCHA_SITE_KEY` is set. Configure the **same secret** in Formspree’s hCaptcha integration.
- **Dependency hygiene**: `pnpm audit --audit-level=high` runs in the deploy workflow. Dependabot opens weekly PRs for npm updates.

## Recommended operator checklist (not automated)

1. **Formspree**
   - Set **notification email** to your inbox (e.g. `info@senkin.jp`).
   - Enable **domain allowlist** / spam protection for your production hostname(s).
2. **hCaptcha (optional but recommended)**
   - Create keys at [https://www.hcaptcha.com/](https://www.hcaptcha.com/).
   - Set `NEXT_PUBLIC_HCAPTCHA_SITE_KEY` in GitHub Actions **secrets** and pass it as an env var to the build step (do not commit secrets).
   - Link the **secret key** in the Formspree form settings so submissions are verified server-side.
3. **Stronger headers (optional)**
   - 本番公開は GitHub Pages。エッジで追加ヘッダーを付ける運用は現在使っていない。
   <!--
   以前の Cloudflare 向け記述。痕跡として残す。
   - If you put **Cloudflare** (or another CDN) in front of the site, add **HTTP** `Content-Security-Policy`, `Strict-Transport-Security`, etc. there. Meta CSP is a baseline; edge headers can be stricter.
   -->

## Reporting vulnerabilities

If you believe you found a security issue in this project’s code, please open a **private** advisory or contact the repository maintainers directly. Do not post exploit details in public issues before a fix is available.
