<div align="center">
  <img src="docs/assets/banner.webp" alt="ZK://DEV portfolio — a phosphor terminal window holding the real hero screenshot next to the Arabic title زياد خالد, role line, and live counts" width="100%">
</div>

<h1 align="center">ZK://DEV — Portfolio</h1>

<p align="center">
  <b>A single static page, written in RTL Arabic, that reads its projects from the GitHub API, its timeline and skills from a JSON file, its weather from Open-Meteo, and sends contact messages through FormSubmit. No framework, no bundler, no build step.</b>
</p>

<p align="center">
  <img alt="HTML / CSS / JS" src="https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-no%20dependencies-22d3ee?style=flat-square">
  <img alt="No build step" src="https://img.shields.io/badge/build%20step-none-ffb020?style=flat-square">
  <img alt="RTL Arabic" src="https://img.shields.io/badge/UI-RTL%20Arabic-7ee787?style=flat-square">
  <img alt="Reduced motion" src="https://img.shields.io/badge/reduced%20motion-supported-8fa6c8?style=flat-square">
  <a href="https://zyadkhaled-zk.github.io/portfolio/"><img alt="Live site" src="https://img.shields.io/badge/live-zyadkhaled--zk.github.io%2Fportfolio-22d3ee?style=flat-square"></a>
  <a href="https://github.com/ZyadKhaled-ZK/portfolio/actions/workflows/deploy.yml"><img alt="Deploy to GitHub Pages" src="https://github.com/ZyadKhaled-ZK/portfolio/actions/workflows/deploy.yml/badge.svg"></a>
</p>

---

```console
$ curl -s https://zyadkhaled-zk.github.io/portfolio/ | grep '<title>'
<title>زياد خالد | CYBERDEVELOPER_</title>

$ whoami
Zyad Khaled — .NET Backend / Full-Stack developer, Computer Science student at Benha National University.

$ cat README.md
This repository is the portfolio itself: one index.html, one stylesheet, one script,
one JSON data file and a folder of small standalone web experiments.
```

**Live:** <https://zyadkhaled-zk.github.io/portfolio/>

## Table of Contents

- [Screens](#screens)
- [What the page does](#what-the-page-does)
- [How it is put together](#how-it-is-put-together)
- [Quick Start](#quick-start)
- [Deployment](#deployment)
- [Testing & Verification](#testing--verification)
- [Honest Limits](#honest-limits)
- [Roadmap](#roadmap)
- [Author](#author)

## Screens

Real Chromium captures of the site running locally on `http://127.0.0.1:5514/` with the live GitHub API and Open-Meteo reachable. Nothing is mocked; the project cards and numbers are what the page actually fetched.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/hero.webp"><img src="docs/screenshots/hero.webp" alt="Hero: RTL Arabic headline زياد خالد محمد سعد, typed role line, HUD with avatar, stats for projects, certifications and LinkedIn followers, and three CTA buttons on a cyan grid"></a><br>
      <sub><b>Hero</b> — cyan/amber terminal theme, HUD and stats fed by the loaded data.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/about.webp"><img src="docs/screenshots/about.webp" alt="About section: about_me.sh terminal, live GitHub profile card with 19 repos, and weather.sh showing 13°C and partly cloudy in Banha"></a><br>
      <sub><b>About</b> — <code>about_me.sh</code>, GitHub profile card and <code>weather.sh</code>.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/experience.webp"><img src="docs/screenshots/experience.webp" alt="Experience timeline rendered from data/linkedin.json with four cards, CURRENT badges and skill tags"></a><br>
      <sub><b>Experience</b> — timeline from <code>data/linkedin.json</code>.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/skills.webp"><img src="docs/screenshots/skills.webp" alt="Eight skill cards with language icons and cyan-to-amber progress bars"></a><br>
      <sub><b>Skills</b> — eight cards re-rendered from the JSON skills list.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/projects.webp"><img src="docs/screenshots/projects.webp" alt="Projects grid filled from the GitHub API with 14 curated repository cards, language dots, topic tags and filter buttons"></a><br>
      <sub><b>Projects</b> — live GitHub cards (14 shown after hiding the profile repo, the site itself, a fork and stubs).</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/contact.webp"><img src="docs/screenshots/contact.webp" alt="Contact section with send_message.sh form and contact links for email, GitHub, LinkedIn, Discord and Telegram"></a><br>
      <sub><b>Contact</b> — FormSubmit form and direct contact links.</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <a href="docs/screenshots/mobile-hero.webp"><img src="docs/screenshots/mobile-hero.webp" alt="390 px mobile hero with hamburger button, stacked stats and CTA buttons"></a><br>
      <sub><b>390 px hero</b> — no horizontal overflow.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="docs/screenshots/mobile-menu.webp"><img src="docs/screenshots/mobile-menu.webp" alt="Open mobile navigation menu with the six Arabic sections over the hero"></a><br>
      <sub><b>Mobile menu</b> — a real button with <code>aria-expanded</code>; closes on Escape.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="docs/screenshots/mobile-projects.webp"><img src="docs/screenshots/mobile-projects.webp" alt="Projects section on a 390 px viewport with single-column cards"></a><br>
      <sub><b>Mobile projects</b> — single-column cards.</sub>
    </td>
  </tr>
</table>

## What the page does

- **One-page RTL layout** — hero, about, experience, skills, projects and contact sections; anchors are scrolled with the fixed navbar offset.
- **Live GitHub integration** — loads the public profile (`users/:username`) and up to 100 repositories (`repos?sort=updated&per_page=100`) without a token. The card grid, category filter and hero "projects" counter are rebuilt from that response. Forks and a small `HIDDEN_REPOS` list (the profile repo, this site, a fork, scaffolds and archives) are skipped, so the grid only shows work worth opening.
- **Curated fallback** — if the GitHub API fails or is rate-limited, the hand-written cards already present in `index.html` stay on screen (Game-Store-System, SchedulerWasm, 3D Transform Library, 3amaa, Pixel Quest, Layali Alsahraa). The static skills cards also render and animate without the JSON.
- **Filters** — `[ALL] [BACKEND] [FRONTEND] [GAME] [TOOL]` classify cards from repository name, description, language and topics. A category with no matches shows a short empty-state line instead of a blank grid.
- **LinkedIn data** — `data/linkedin.json` holds profile summary, four experience entries, education, four certifications, eight skills and three languages. The script fetches the raw GitHub copy first, falls back to the local file, and renders the timeline, certification cards and skill cards. The hero counters for certifications and LinkedIn followers come from this file.
- **Weather** — `weather.sh` calls Open-Meteo with the coordinates of Banha, Egypt (`30.4648, 31.1848`), shows temperature, a WMO-code description and wind speed. No API key. When the request fails it says so instead of showing invented weather.
- **Contact form** — posts to a FormSubmit AJAX endpoint with `fetch`, includes a honeypot field and shows a live status message (`role="status"`). Direct email, GitHub, LinkedIn, Discord and Telegram links sit next to it.
- **Small web lab** — six standalone pages in `projects/` (calculator, colour picker, countdown, quote generator, todo app, simple weather card) are linked from a strip under the project grid; Pixel Quest and Layali Alsahraa remain playable from the fallback cards.
- **Accessibility and motion** — skip link, visible `:focus-visible` outlines, real `<button>` for the mobile menu with `aria-expanded`/`aria-controls`, Escape closes it, `role="progressbar"` on skill bars, `aria-pressed` on filter buttons, decorative canvas hidden with `aria-hidden`, and a `prefers-reduced-motion` path that stops typing/particles/counters and shows revealed content immediately.
- **Theme pass in this revision** — the old magenta/purple palette was replaced with cyan, amber, lime and blue on ink; gradient text, glitch pseudo-text and coloured glow shadows were removed; secondary text contrast was raised; project descriptions, timeline entries and certificate titles use `dir="auto"` so English text no longer wraps with its full stop on the wrong side.

## How it is put together

```text
portfolio/
├── index.html                 markup, inline SVG favicon, inline particle canvas
├── styles.css                 theme tokens, layout, components, focus + reduced-motion rules
├── script.js                  one IIFE: data loading, rendering, filters, menu, form, weather
├── data/
│   └── linkedin.json          profile, experience, education, certifications, skills, languages
├── projects/
│   ├── calculator.html        six standalone vanilla HTML/CSS/JS experiments
│   ├── color-picker.html
│   ├── countdown.html
│   ├── quote-generator.html
│   ├── todo-app.html
│   ├── weather-simple.html
│   ├── Pixel Quest/           small canvas platformer (index.html, game.js, style.css)
│   └── layali-alsahraa.html   Arabic interactive text RPG
├── docs/
│   ├── assets/banner.webp     1280×400 banner (real hero crop + terminal frame)
│   └── screenshots/*.webp     real Chromium captures used in this README
└── .github/workflows/deploy.yml   GitHub Pages artifact deploy on push to main
```

Data flow:

```text
page load
  ├─ initTypingEffect / initNavbar / initMenuToggle / initScrollReveal / initStatsCounter / initProjectFilters / initContactForm / initClock
  ├─ fetchGithubData()   ── GitHub REST API  ──► profile card + project cards + project counter
  ├─ fetchLinkedinData() ── raw GitHub JSON → local data/linkedin.json ──► timeline, certs, skills, two counters
  └─ initWeather()       ── Open-Meteo ──► weather.sh, or an honest "unavailable" state
```

## Quick Start

No install, no build. Because the page fetches `data/linkedin.json`, serve the folder over HTTP rather than double-clicking `index.html`:

```bash
git clone https://github.com/ZyadKhaled-ZK/portfolio.git
cd portfolio
python -m http.server 8000
# open http://127.0.0.1:8000/
```

Any static server works (`npx serve`, Live Server, nginx). To preview the GitHub Pages path exactly, keep the server root at the repository root; the site uses relative paths.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` (and on `workflow_dispatch`):

1. checks out the repository;
2. configures Pages;
3. uploads the repository root `.` as the Pages artifact;
4. deploys it to the `github-pages` environment.

The previous `_config.yml` was removed: it contained a second copy of the Pages workflow as YAML and did nothing useful for an artifact-based deploy. There is no Jekyll build step.

## Testing & Verification

There is **no automated test suite** in this repository. The following checks were run with Playwright (headless Chromium 1255) against the local server on `http://127.0.0.1:5514/`:

- **Desktop 1440×900** — page loads with status 200; `console` errors/warnings: 0; failed requests: 0; horizontal overflow: 0.
- **Live data actually rendered** — 14 project cards from the GitHub API, 4 certification cards, 4 timeline entries, 8 skill cards with widths `85/75/85/70/65/60/55/70%`; hero counters read `14`, `4`, `359`; GitHub card read `19` repos, `1` follower, `0` following; weather read `13°C · غائم جزئياً · رياح 13 كم/س · بنها، مصر` at capture time.
- **Filters** — `[BACKEND]` returned 3 cards (secure-student-portal, Game-Store-System, potato-api), `[FRONTEND]` returned 4 (SchedulerWasm, 3amaa, 3d-transform-library, gamestore-hci), `[GAME]` returned 0 and showed the empty-state line, `[TOOL]` returned 7; `[ALL]` restored all 14.
- **Fallback path** — with `api.github.com` and `raw.githubusercontent.com` blocked, the six curated cards stayed, local `data/linkedin.json` still rendered 4 timeline entries, 4 certificates and 8 skills, and skill bars animated. The only console entries were the intentionally aborted requests.
- **Mobile 390×844** — no horizontal overflow; menu button opens the menu (`aria-expanded="true"`), Escape closes it (`aria-expanded="false"`).
- **Reduced motion** — with `prefers-reduced-motion: reduce`, the particle canvas is `display:none`, the role line is set instantly to `.NET Backend Developer`, and `.reveal` elements have opacity 1.
- **Local pages** — all six lab pages, `projects/Pixel Quest/index.html` and `projects/layali-alsahraa.html` return 200 in Chromium; Pixel Quest and calculator got inline SVG favicons so they no longer log a favicon 404.
- **Contact delivery is not covered** — the form's FormSubmit request was not submitted during verification (to avoid sending test mail); it needs one real submission to confirm the inbox side.

Reproduce the fast checks with any browser: open DevTools → Network, hard-refresh, confirm only expected API calls; run Lighthouse or axe for your own accessibility score.

## Honest Limits

- **External services at runtime** — GitHub's unauthenticated API allows 60 requests per hour per IP; fonts, Font Awesome and Devicon come from Google Fonts, cdnjs and jsDelivr, so the page is not fully offline; contact delivery depends on FormSubmit's uptime.
- **Data snapshot** — experience, certifications, skills and the 359 LinkedIn followers come from `data/linkedin.json`, which is a hand-maintained snapshot. The GitHub card's follower count is live and different (1 at the time of writing); the hero label says "متابعي LinkedIn" to make that explicit.
- **No automated tests or CI checks** — the workflow only builds the Pages artifact and deploys. Nothing prevents a broken script from reaching production other than a manual browser check.
- **Form endpoint is public** — FormSubmit endpoints are designed to be used from static pages, but the hashed address is visible in the HTML. Spam protection is only the hidden `_honey` field; there is no CAPTCHA or server-side rate limit.
- **Old weather key in git history** — earlier commits used an OpenWeatherMap key in `script.js`. It was removed from the current code and replaced with keyless Open-Meteo, but it still exists in the git history; revoke that key in the OpenWeatherMap dashboard rather than treating it as secret.
- **Single theme and language** — the page is dark-only and RTL Arabic; repo names and descriptions returned by GitHub stay in English, and only the `dir="auto"` paragraphs flow correctly.
- **Mobile menu is a dropdown, not a modal** — it does not trap focus or lock background scrolling.
- **`projects/3d-transform-lib` was a stale duplicate and was removed** — the 3D Transform Library card now links to the separate, maintained repository and its live demo.
- **No license file** in this repository.

## Roadmap

- [ ] Add a small Node/Playwright smoke test (loads the page, checks console errors, filters, mobile menu) and run it in CI before deploy.
- [ ] Move the LinkedIn snapshot into a single schema-checked JSON and add a fallback copy of the timeline/certs markup for no-JS or failed fetches.
- [ ] Trap focus in the mobile menu and lock body scroll while it is open.
- [ ] Add a light theme that keeps the same contrast guarantees.
- [ ] Add a project search box alongside the category filters.
- [ ] Optionally rotate/remove the old OpenWeatherMap key from history and add `LICENSE`.

## Author

**Zyad Khaled** — [@ZyadKhaled-ZK](https://github.com/ZyadKhaled-ZK) · [LinkedIn](https://linkedin.com/in/zyadkhaled) · [zyadxtmore@gmail.com](mailto:zyadxtmore@gmail.com)

Built and maintained as the public face of my projects: plain web platform features, a terminal-inspired look, and real data instead of screenshots pasted into a page.
