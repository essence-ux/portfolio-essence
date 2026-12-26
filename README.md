# Hari Hara Sudhan — Portfolio

React + Vite + plain CSS, with Lucide icons and self-hosted Anton and Inter.
Colours are CSS variables at the top of `src/styles/base.css`.

## Run locally
Needs Node.js 20.19+ (or 22.12+).

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build in dist/
    npm run preview   # serve the production build

## Before sharing with recruiters
1. `src/data/site.js`: add email, GitHub and LinkedIn.
2. `public/resume.pdf`: replace the placeholder with your resume (same file name).
3. `public/images/projects/`: add screenshots, then set `src` in `src/data/projects.js`.
4. `src/data/projects.js`: add each `problem` statement and `links` URL. Check the `role` text is accurate.
   Remove any link entry you will never have.
5. Confirm L2M Labs / SenseImage are happy for you to show screenshots and details.
6. Optional: after deploying, add `<link rel="canonical">`, `og:url` and `og:image` to `index.html`.

## Deploy on Vercel
**From GitHub (recommended)**
1. Push this folder to a new GitHub repository:
   `git init && git add . && git commit -m "Portfolio" && git branch -M main`
   then `git remote add origin <your-repo-url> && git push -u origin main`
2. On vercel.com choose Add New > Project and import the repository.
3. Framework preset: Vite. Build command: `npm run build`. Output: `dist`. Click Deploy.

**From the terminal:** run `npx vercel` in this folder, then `npx vercel --prod`.

Pages use hash URLs (`/#/projects/senseimage`), so no rewrite rules are needed.
Search engines treat the site as one page.

## Structure
    index.html            SEO metadata
    public/               favicon, robots.txt, resume.pdf, screenshots
    src/
      data/               all editable content (site, projects, profile)
      components/         reusable UI (Navbar, SplitText, Marquee, Cursor, Section, ...)
      sections/           home page sections
      pages/              Home, CaseStudy, NotFound
      hooks/              hash routing and scrolling
      styles/             base.css (tokens, motion), components.css (layout, responsive)
      App.jsx, main.jsx
