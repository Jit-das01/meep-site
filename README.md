<div align="center">

<img src="docs/banner.png" alt="Marine Engineering Enterprises Pvt. Ltd." width="100%" />

<br/>

[![Live site](https://img.shields.io/badge/Live%20site-marine--engineering.vercel.app-d23a2e?style=for-the-badge&logo=vercel&logoColor=white)](https://marine-engineering.vercel.app)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**A fast, editable website for a Kolkata ship repair company with more than 25 years in the trade.**

</div>

---

## Preview

<div align="center">

<img src="docs/hero.jpg" alt="Home page" width="760" />

<br/><br/>

<img src="docs/services.jpg" alt="Services section" width="500" />&nbsp;&nbsp;
<img src="docs/mobile.jpg" alt="Phone view" width="210" />

<br/><br/>

<img src="docs/coverage.jpg" alt="Coverage across India" width="760" />

</div>

The site shows what the company repairs (cargo cranes, engines, decks, pipes, motors, windlass and winch, refrigeration), who runs it, and how to reach the team at any hour.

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
