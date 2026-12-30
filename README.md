# alpericoz

My portfolio site: https://alperella00.github.io/alpericoz/

Built with [Astro](https://astro.build/) and served as static files from GitHub Pages.

```bash
npm install
npm run dev      # http://localhost:4321/alpericoz/
npm run build    # writes dist/
npm run check    # type check
```

Each project is one markdown file in `src/content/projects/`. `kind: featured` gives it a page of its own,
`kind: small` a short entry on the home page. The fields are described in `src/content.config.ts`.
