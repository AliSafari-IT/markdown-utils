# @asafarim/markdown-utils demo

The demo site for [`@asafarim/markdown-utils`](https://www.npmjs.com/package/@asafarim/markdown-utils), live at
[alisafari-it.github.io/markdown-utils](https://alisafari-it.github.io/markdown-utils/). It shares its layout and theme with the
[envage demo](https://alisafari-it.github.io/envage/).

Sections: hero pipeline, an animated five-step getting-started guide, a live playground, paths and dates tools, the API reference,
and the roadmap at `#roadmap`.

## Run it

From the repository root:

```bash
pnpm install
pnpm build          # build the package the demo links to
pnpm demo           # http://localhost:3005
```

`pnpm --filter markdown-utils-demo build` writes the static site to `demo/dist`. The deploy workflow sets `VITE_BASE_PATH` for GitHub Pages.
