# Architecture Decisions

- Brand: the official BXIM Consultancy logo is `src/assets/bxim-logo.png` (exported from the Canva design "BXIM Consultancy logo - master"). Do not redraw it.
- Design tokens live in `src/styles.css` (logo blue #4A9BDB, deep blue #2F7FC1, navy #1F2A37, slate #3E4A59, action amber #F2A33A for primary CTAs only). Fonts are self-hosted via @fontsource (Quicksand headings, Inter body).
- Company facts (addresses, IDs, emails, prices) come only from `src/lib/site.ts`; per-page metadata uses `pageHead()` so every page has a canonical URL on https://www.bxim.in.
- Security headers (CSP, HSTS, X-Frame-Options, COOP) are added to every server response in `src/server.ts`.
- Public pages must not depend on Supabase; it is only used for the admin login and is skipped when its env vars are absent.
- Contact and pilot forms share `submitContact` (DynamoDB `contact_submissions`), with a `need` field and a honeypot.
- Keep request error handling in `src/start.ts` limited to APIs exported by the installed TanStack Start version.
- Hosting: AWS Lambda + S3 + CloudFront via `.github/workflows/deploy.yml`. The OIDC role must trust `united100/bxim-website` (run `setup-github-deploy.py`) before deploys from this repo can work.
