# 🎄 Noel List

A festive, phone-friendly Christmas wishlist with a fun quiz that ranks gifts by what you'd benefit from most — with links to find each one.

No build tools, no dependencies, no framework. Just HTML, CSS and vanilla JavaScript.

## What's inside

- **Wishlist** — gifts sorted with the most-loved first, ❤️ badges, category filters and a "Find it" link on every card.
- **Quiz** — six playful multiple-choice questions (including budget).
- **Smart matching** — scores every gift against your answers, your love rating and your budget, then shows your number one match plus a shortlist with "why this fits" notes.
- **Festive extras** — snowfall, countdown to Christmas, confetti on results, share button.
- **Responsive & accessible** — mobile-first layout, keyboard-friendly, and respects `prefers-reduced-motion`.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
cd christmas-wishlist
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Make it yours

Almost everything you'll want to change lives in **`data.js`**:

- `GIFTS` — rename gifts, change emoji, category, price, note and priority.
  - `priority: 1–5` controls the heart rating and pushes favourites up the wishlist.
  - `traits` are scores from `0` to `3` for: `cozy`, `tech`, `creative`, `playful`, `selfcare`, `foodie`. Higher means "this gift suits this vibe more".
  - `url` is the link on the **Find it →** button. The defaults search Google Shopping; paste exact product URLs here if you know them.
  - `benefit` is the "what you'd gain" line shown on cards and results — great for the "what would benefit me most" angle.
- `QUIZ` — edit questions and answers. Each answer can add `traits` (e.g. `{ cozy: 3 }`) or set a `budget` of `low`, `mid`, `high` or `any`. The last question must stay the budget question.
- `TRAITS` / `BUDGET_LABELS` — the human-readable words used in the results.

Colours and fonts are at the top of `styles.css` in `:root`.

### Adding or removing categories

Categories are read automatically from the gifts, so just change a gift's `category` and the filter chips update themselves.

## 🚀 Live site

**https://mforgo.github.io/xmas/**

Deployment is automatic: `.github/workflows/static.yml` deploys the root of this repository to GitHub Pages on every push to `master`. The `.nojekyll` file makes sure all files are served as-is.

To update the site, edit `data.js` (or the HTML/CSS), then:

```bash
git add .
git commit -m "Update wishlist"
git push origin master
```

The new version goes live after the Actions workflow finishes (~1 minute). You can watch it under the **Actions** tab.

## Sharing the link

The **Share my result** button uses the device share sheet on phones, and copies the result to the clipboard on laptops. Works on GitHub Pages over HTTPS.
