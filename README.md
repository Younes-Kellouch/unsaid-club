# UNSAID — File 001 (waitlist site)

Static site: `index.html` + `assets/`. Signups go to a free Google Sheet.

## 1. Connect the signup sheet (5 min, free)
1. DONE — the sheet "Waitlist Unsaid" and its web app are already connected (SIGNUP_URL is set in index.html).
2. **Extensions → Apps Script**, delete the sample code, paste all of `apps-script.gs`, save.
3. **Deploy → New deployment → Web app**. Set *Execute as: Me* and *Who has access: Anyone*. Authorize.
4. Copy the **Web app URL** and paste it into `const SIGNUP_URL = "";` near the bottom of `index.html`.

Until you do this, the form runs in demo mode (shows a member number, saves nothing).
Signups land in the **Signups** tab: member #, email, Instagram, phone, source, date.
Duplicate emails get their original member number back.

## 2. Put it on Vercel (free)
Option A, from your terminal in this folder:
```
npx vercel          # first time: log in, accept defaults (no build step, output = .)
npx vercel --prod   # publishes to https://<project>.vercel.app
```
Option B: push the folder to a GitHub repo, then vercel.com → Add New → Project → import it → Deploy.

Rename the project to `unsaid-club` in Vercel settings to get `unsaid-club.vercel.app` (if free).

## 3. Link it
- Instagram bio link: `https://unsaid-club.vercel.app/?src=ig_bio`
- In reels: "Link in bio" — the `?src=` tag is saved with each signup so you know where people came from.
- Custom domain later (e.g. unsaid.club): Vercel → Project → Settings → Domains.

Note: Vercel's free Hobby plan is meant for non-commercial use. Fine for the pre-launch list;
when you start selling, move to Netlify or Cloudflare Pages (free, commercial OK) or upgrade.
