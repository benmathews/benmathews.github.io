# mathews2000.com

Ben Mathews's personal site: a blog going back to 2001, a resume, a testimony page, and an about page. Built with [Astro](https://astro.build) and published to GitHub Pages.

## Working on it

```sh
npm install
npm run dev      # preview at http://localhost:4321 (shows drafts)
npm run build    # production build in dist/ (drafts excluded)
```

## Where things live

- `src/content/blog/` — posts, one Markdown file each. Set `draft: true` to hide a post from the published site.
- `src/content/pages/` — the About, Resume, and Testimony pages.
- `src/pages/` — page templates, including the contact form (`contact.astro`).
- `src/consts.ts` — site title, navigation, and the Formspree endpoint for the contact form.
- `src/styles/global.css` — colors, type, and shared styles.
- `public/` — images and downloadable files, served as-is.

## Publishing

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages. The custom domain is set in the repository's Pages settings.
