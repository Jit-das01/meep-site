# MEEP: Marine Engineering Enterprises Pvt. Ltd.

Website for a Kolkata ship repair company with more than 25 years in the trade. It shows what the company repairs (cargo cranes, engines, decks, pipes, motors, windlass and winch, refrigeration), who runs it, and how to reach the team at any hour.

**Live site:** https://marine-engineering.vercel.app

![MEEP logo](favicon-192.png)

## What it does

- One-page site with a sticky quick-contact bar (call, WhatsApp, email)
- Services, client list, directors, reviews and a contact section with a map
- Problem-report and review forms that send to the company email
- Click-to-edit mode: the owner changes text and photos in the browser, with no code
- Local-business SEO: JSON-LD `LocalBusiness`, Open Graph tags, `sitemap.xml`, `robots.txt`, favicons
- Google Search Console verified and indexed

## Built with

Plain HTML, CSS and JavaScript. No framework and no build step, so it loads fast and is easy to hand over. Hosted on Vercel.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and SEO tags |
| `style.css` | Layout and styling |
| `app.js` | Click-to-edit mode, forms, interactions |
| `content.js` | All site text and photos in one place |
| `img/`, `fonts/` | Photos and self-hosted fonts |

## Run it locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Deploy

```bash
npx vercel --prod
```

## Edit content

Open the live site with `#admin` at the end of the address, sign in, click any text to change it, then download `content.js`, replace the file in this folder and deploy again.

Built by [Jit Das](https://github.com/Jit-das01).
