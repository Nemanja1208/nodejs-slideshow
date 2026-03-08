# Node.js — From Zero to API Hero 🚀

Interactive slideshow covering Node.js fundamentals and building a CRUD REST API with Express.

## Slides covered

1. What is Node.js? (restaurant kitchen analogy)
2. Browser JS vs Node.js comparison
3. The Event Loop (animated)
4. npm & package management
5. Your first Node.js script
6. What is Express? (hotel concierge analogy)
7. Project setup walkthrough
8. First Express server
9. HTTP Methods = CRUD (interactive cards)
10. GET — Read all / one item
11. POST — Create item
12. PUT — Update item
13. DELETE — Remove item
14. Middleware (animated pipeline)
15. Complete Books API summary
16. Testing with Thunder Client / Postman / curl
17. What you learned + what's next

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Deploying to GitHub Pages

### Option A — Automatic (recommended)

The included GitHub Actions workflow deploys automatically on every push to `main`.

1. Create a new repo on GitHub and push this project
2. Go to **Settings → Pages → Source** → select **GitHub Actions**
3. Push to `main` — the site will be live at:
   `https://<your-username>.github.io/nodejs-slideshow/`

> ⚠️ Make sure `base` in `vite.config.js` matches your repo name!

### Option B — Manual with gh-pages

```bash
npm install
npm run deploy
```

Then in GitHub → Settings → Pages → Source → select `gh-pages` branch.

## Navigation

| Key | Action |
|-----|--------|
| `→` or `Space` | Next slide |
| `←` | Previous slide |
| Click dots | Jump to slide |
