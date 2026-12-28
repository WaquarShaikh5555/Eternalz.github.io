# Shaikh's product site

A standalone static site for `shaikhs.eternalz.me`, designed independently from the Eternalz portfolio. The home page is a concise directory; product, installation, accessibility, privacy, download, terms, and FAQ topics each have their own page.

## Pages

- `/` — home and topic directory
- `/focus/` — Focus Mode coverage and behavior
- `/pdf-arena/` — the 21 PDF tools and free/Pro access notes
- `/download/` — Full/Lite editions and APK links
- `/install/` — direct Android APK installation steps; Shizuku is optional troubleshooting only
- `/accessibility/` — enabling or revoking Focus Mode's Android service
- `/privacy/` — data practices overview and link to the full policy
- `/terms/` — terms overview and link to the full terms
- `/faq/` — common setup and product questions

## Local preview

From the repository root:

```bash
python3 -m http.server 8001 --bind 0.0.0.0 --directory shaikhs-site
```

Open `http://localhost:8001`. Nested pages are directories with `index.html`, so links work on both this static server and Vercel without a build step.

## Hosting layout

The main site is served from GitHub Pages and owns the root `CNAME` (`eternalz.me`). This folder is a separate static Vercel project root, so the app subdomain can deploy independently without changing the portfolio's DNS or its existing `/shaikhs` redirect.

For Vercel, connect this repository, set the project root directory to `shaikhs-site`, use the **Vite** framework preset, and attach `shaikhs.eternalz.me`. The `npm run build` command emits the nine HTML entry pages and copies the crawl files into `dist/`; `vercel.json` supplies response security headers.

The Vercel project is deployed and `shaikhs.eternalz.me` is attached to it. Vercel reports the external DNS as misconfigured; the domain currently uses Namecheap nameservers. Add a CNAME record there with host `shaikhs` and Vercel's current recommended target `be17e38d9a382d49.vercel-dns-017.com.` (or use the exact current value shown in the Vercel domain panel). Do not replace the root-domain records used by `eternalz.me`. The custom domain will resolve after that record propagates.

## Product information

Site copy is based on the Android app's Focus Mode, PDF Arena, installation, advertising, privacy, and terms documents in the linked Mee6 repository. The privacy page explicitly distinguishes on-device Focus/PDF data from account data handled by Supabase and optional rewarded ad requests handled by AdMob.
