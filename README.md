# Akansha Paul — Portfolio

Neo-brutalist UI/UX portfolio featuring 3 case studies with interactive prototypes.

## Quick Start (Local)

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Deploy to GitHub Pages — Step by Step

### Method 1: Automatic (GitHub Actions) — Recommended

1. **Create a new GitHub repository**
   - Go to https://github.com/new
   - Name it `portfolio` (or whatever you want)
   - Keep it public
   - Don't add README (we already have one)

2. **Update the base path in `vite.config.js`**
   - Open `vite.config.js`
   - Change `base: '/portfolio/'` to match your repo name
   - Example: if your repo is called `my-site`, change to `base: '/my-site/'`

3. **Push the code**
   ```bash
   cd portfolio-site
   git init
   git add .
   git commit -m "Initial portfolio deploy"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Go to your repo → Settings → Pages
   - Under "Source", select **GitHub Actions**
   - The workflow will run automatically on push

5. **Done!** Your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/portfolio/
   ```

### Method 2: Manual (gh-pages branch)

```bash
npm install
npm run build
npm run deploy
```

Then go to repo Settings → Pages → Source → Deploy from branch → select `gh-pages`.

## Custom Domain (Optional)

1. In your repo Settings → Pages → Custom domain, add your domain
2. Create a `public/CNAME` file with your domain:
   ```
   yoursite.com
   ```
3. Update `vite.config.js`:
   ```js
   base: '/',  // Change from '/portfolio/' to '/'
   ```
4. Push and redeploy

## Project Structure

```
portfolio-site/
├── .github/workflows/deploy.yml  ← Auto-deploy on push
├── index.html                     ← Entry point
├── vite.config.js                 ← Build config (change base path here)
├── package.json
├── public/                        ← Static assets (add images here)
└── src/
    ├── main.jsx                   ← React mount
    └── Portfolio.jsx              ← Entire portfolio (single component)
```

## Adding Your Photo

1. Place your photo in `public/` folder (e.g., `public/akansha.jpg`)
2. In `Portfolio.jsx`, search for the photo placeholder section and replace with:
   ```jsx
   <img src="/portfolio/akansha.jpg" alt="Akansha Paul" style={{ width: "100%", height: 300, objectFit: "cover", border: BORDER, boxShadow: SHADOW_LG }} />
   ```
   (Adjust the path prefix to match your `base` in vite.config.js)

## Updating Content

All content is in `src/Portfolio.jsx`. Key sections:
- **Projects data**: Search for `const projects =` (line ~27)
- **Hero section**: Search for `function Hero`
- **About page**: Search for `activeView === "about"`
- **Contact info**: Search for `function Contact`

## Tech Stack

- React 18
- Vite 5
- DM Sans + Space Mono fonts (loaded via Google Fonts)
- Zero dependencies beyond React — no Tailwind, no UI libraries
- GitHub Actions for CI/CD
