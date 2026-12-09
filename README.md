# Himanshu Singh — Academic Website

Personal academic website of Himanshu Singh, B.Tech. Electrical Engineering student at the Institute of Engineering & Management, Kolkata. Research focus: power demand of cloud and AI data centers, stochastic modeling, and grid stability.

**Live:** [himanshu3122.github.io](https://himanshu3122.github.io/)

A small static site built with Next.js (static export), Tailwind CSS and three.js (for the research-overview figure on the homepage).

---

## Quick start

Requires **Node.js 20+**.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to out/
```

## Deploying to GitHub Pages

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it (repository **Settings → Pages → Source: GitHub Actions**).

---

## Editing content

All content lives in `data/`; the pages read from it.

| File | What it holds |
|------|---------------|
| `data/profile.js` | Name, bio, research text, email and profile links |
| `data/news.js` | News items shown on the homepage |
| `data/publications.js` | Accepted papers (add `doi`, `pdf`, `abstract`, `bibtex` when available) |
| `data/underReview.js` | Manuscripts under review (same fields) |
| `data/projects.js` | Research projects |
| `data/site.js` | Site URL and name (used for search-engine tags) |

**Links:** in `data/profile.js`, set `scholar`, `orcid`, `linkedin` or `twitter` to a URL to show it, or `null` to hide it.

**CV:** replace `public/Himanshu_Singh_CV.pdf` to update it.

## Structure

```
data/         content (see table above)
components/   Navbar, Footer, Paper, ComputeGridScene, Meta, Redirect, ...
pages/        index (home), publications, projects, 404
              about, research, news, blog, contact: forward old links
public/       CV, icons, preview image, robots.txt, sitemap.xml, llms.txt
scripts/      generate_sitemap.js (runs on build)
styles/       globals.css, fonts/
```

## License

MIT.
