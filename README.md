# @asafarim/markdown-utils

[![npm version](https://img.shields.io/npm/v/@asafarim/markdown-utils.svg)](https://www.npmjs.com/package/@asafarim/markdown-utils)
[![CI](https://github.com/AliSafari-IT/markdown-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/AliSafari-IT/markdown-utils/actions/workflows/ci.yml)
[![Demo](https://github.com/AliSafari-IT/markdown-utils/actions/workflows/deploy.yml/badge.svg)](https://alisafari-it.github.io/markdown-utils/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](https://www.typescriptlang.org/)

Turn raw markdown into publish-ready data. `markdown-utils` pulls titles, headings, links, slugs and dates out of your `.md` files and checks them before they ship. It is typed, tree-shakable, and has zero runtime dependencies.

**[Live demo](https://alisafari-it.github.io/markdown-utils/)** · **[Getting started](https://alisafari-it.github.io/markdown-utils/#getting-started)** · **[Playground](https://alisafari-it.github.io/markdown-utils/#playground)** · **[Roadmap](https://alisafari-it.github.io/markdown-utils/#roadmap)**

![markdown-utils demo](https://raw.githubusercontent.com/AliSafari-IT/markdown-utils/main/markdown-utils-demo.png)

## Features

- 📝 **Content parsing**: first heading, heading tree with anchors, first paragraph, links, images, code blocks
- ⏱️ **Stats**: word count and reading time, with markdown formatting ignored
- 🔗 **Paths and slugs**: URL slugs, readable titles, dates from file names, sorting and grouping a content folder
- 📅 **Dates**: find `Created:` / `Updated:` dates in content, format them, show "3 days ago"
- ✅ **Validation**: front matter, links, images, tables, and a single report for CI
- 🧩 **Built for any stack**: ESM and CommonJS builds, full type definitions, works in Node ≥ 16 and the browser

## Installation

```bash
pnpm add @asafarim/markdown-utils
# or
npm install @asafarim/markdown-utils
# or
yarn add @asafarim/markdown-utils
```

## Quick start

```ts
import {
  getFirstHeading,
  getAllHeadings,
  extractLinks,
  getWordCount,
  getReadingTime,
  filenameToSlug,
  validateMarkdown,
} from "@asafarim/markdown-utils";

const post = `# Hello World

A short intro with a [link](https://example.com).

## Install`;

getFirstHeading(post); // "Hello World"
getAllHeadings(post);  // [{ level: 1, text: "Hello World", anchor: "hello-world" },
                       //  { level: 2, text: "Install", anchor: "install" }]
extractLinks(post);    // [{ text: "link", url: "https://example.com" }]
getWordCount(post);    // 9
getReadingTime(post);  // 1 (minutes, at 200 words per minute)

filenameToSlug("2024-03-15_hello-world.md"); // "2024-03-15-hello-world"

const report = validateMarkdown(post);
if (!report.isValid) throw new Error(report.errors.join("\n"));
```

Prefer namespaces? The default export groups every helper:

```ts
import markdownUtils from "@asafarim/markdown-utils";

markdownUtils.content.getWordCount("# Hi there"); // 2
markdownUtils.path.filenameToTitle("my-great-article"); // "My Great Article"
markdownUtils.date.formatDate(new Date("2024-03-15")); // "Mar 15, 2024"
markdownUtils.validation.isValidMarkdown("# ok"); // true
```

CommonJS works too: `const { stripMarkdown } = require("@asafarim/markdown-utils");`

## API reference

### Content

| Function | Returns |
| --- | --- |
| `getFirstHeading(md)` | Text of the first heading, or `""` |
| `getAllHeadings(md, maxLevel = 6)` | `{ level, text, anchor }[]` |
| `getFirstParagraph(md)` | First paragraph of text |
| `extractLinks(md)` | `{ text, url }[]` |
| `extractImages(md)` | `{ alt, src, title? }[]` |
| `extractCodeBlocks(md)` | `{ language, content }[]` for fenced blocks |
| `stripMarkdown(md)` | Plain text without markdown syntax |
| `getWordCount(md)` | Number of words, formatting ignored |
| `getReadingTime(md, wordsPerMinute = 200)` | Minutes, rounded up |
| `markdownToHtml(md)` | A lightweight HTML string (headings, emphasis, links, images, lists, code) |

```ts
stripMarkdown("# My Document\n\n**Bold text** and *italic text*.");
// "My Document\nBold text and italic text."
```

### Paths and files

| Function | Returns |
| --- | --- |
| `filenameToSlug(name)` | URL-safe slug: `"My Great Article!"` → `"my-great-article"` |
| `filenameToTitle(name)` | Readable title: `"2024-03-15_hello-world.md"` → `"Hello World"` |
| `extractDateFromPath(path)` | `Date` from a `YYYY-MM-DD` in the path, or `null` |
| `sortPathsByDate(paths, order = "desc")` | Paths sorted by their date, newest first by default |
| `groupPathsByDirectory(paths)` | `Record<directory, paths[]>` |
| `getRelativePath(path, baseFolderName)` | `("/content/blog/post.md", "content")` → `"blog/post.md"` |
| `getDirectoryPath(path)` | `"/docs/guide/intro.md"` → `"/docs/guide"` |
| `getFileNameWithoutExtension(path)` | `"/docs/my-file.md"` → `"my-file"` |
| `isMarkdownFile(path)` | `true` for `.md` files |
| `normalizePath(path)` | Path with forward slashes |
| `getGitHash(name)` | Trailing `_<hash>` of a name (`"post_a1b2c3"` → `"a1b2c3"`), or `"-"` |

```ts
groupPathsByDirectory(["/blog/a.md", "/blog/b.md", "/docs/c.md"]);
// { "/blog": ["/blog/a.md", "/blog/b.md"], "/docs": ["/docs/c.md"] }
```

> Pass a file name, not a full path, to `filenameToSlug` and `filenameToTitle`. Path-aware slugs are on the [roadmap](https://github.com/AliSafari-IT/markdown-utils/issues/5).

### Dates

| Function | Returns |
| --- | --- |
| `getCreationDate(md)` | `Date` from lines like `Date: 2024-12-07` or `Created: …`, or `undefined` |
| `getUpdateDate(md)` | `Date` from lines like `Updated: December 8, 2024` or `Modified: …`, or `undefined` |
| `getUpdatedTimeFromContent(md)` | `Date` from an `updated:` line, or `null` |
| `getUpdatedTimeFromPath(path)` | `Date` from the path, or `null` |
| `getMostRecentDate(created?, updated?)` | The later of the two dates |
| `formatDate(date, options?)` | `Intl.DateTimeFormat` string, `"Mar 15, 2024"` by default |
| `getTimeAgo(date)` | `"3 days ago"` |

### Validation

| Function | Returns |
| --- | --- |
| `validateMarkdown(md)` | `{ isValid, errors, warnings, stats: { wordCount, headingCount, linkCount, imageCount } }` |
| `isValidMarkdown(md)` | `boolean` |
| `validateFrontmatter(md)` | `{ isValid, frontmatter?, content?, error? }` |
| `validateMarkdownLinks(md)` | `{ text, url, isValid, error? }[]` |
| `validateMarkdownImages(md)` | `{ alt, src, title?, isValid, error? }[]`, for example `"Missing alt text"` |
| `validateMarkdownTables(md)` | `{ lineNumber, isValid, error? }[]` |

```ts
validateFrontmatter("---\ntitle: Hello World\n---\n# Hello");
// { isValid: true, frontmatter: { title: "Hello World" }, content: "# Hello" }
```

All result types (`MarkdownHeading`, `MarkdownLink`, `MarkdownImage`, `MarkdownCodeBlock`, `ValidationResult`, `MarkdownValidationReport`, …) are exported for TypeScript users.

## Recipes

### Blog post metadata

```ts
import { getFirstHeading, getCreationDate, getReadingTime, getWordCount } from "@asafarim/markdown-utils";

function toPostMeta(content: string) {
  return {
    title: getFirstHeading(content),
    publishedAt: getCreationDate(content),
    readingTime: getReadingTime(content),
    wordCount: getWordCount(content),
  };
}
```

### Index a content folder

```ts
import { extractDateFromPath, filenameToSlug, filenameToTitle, sortPathsByDate } from "@asafarim/markdown-utils";

const index = sortPathsByDate(files).map((path) => {
  const name = path.split("/").pop()!;
  return { path, slug: filenameToSlug(name), title: filenameToTitle(name), date: extractDateFromPath(path) };
});
```

### Fail a CI build on invalid content

```ts
import { validateMarkdown } from "@asafarim/markdown-utils";

const report = validateMarkdown(content);
if (report.warnings.length) console.warn(report.warnings);
if (!report.isValid) {
  console.error(report.errors);
  process.exit(1);
}
```

## Roadmap

The next milestone, [v1.5.0 — Content Pipeline](https://github.com/AliSafari-IT/markdown-utils/milestone/1), is tracked in six issues. See it on the [roadmap page](https://alisafari-it.github.io/markdown-utils/#roadmap).

1. [Front matter–aware parsing](https://github.com/AliSafari-IT/markdown-utils/issues/1)
2. [Table of contents builder](https://github.com/AliSafari-IT/markdown-utils/issues/2)
3. [Precise link and image extraction](https://github.com/AliSafari-IT/markdown-utils/issues/3)
4. [Safer, richer HTML rendering](https://github.com/AliSafari-IT/markdown-utils/issues/4)
5. [MDX support and content collections](https://github.com/AliSafari-IT/markdown-utils/issues/5)
6. [CLI for CI checks](https://github.com/AliSafari-IT/markdown-utils/issues/6)

## Development

```bash
git clone https://github.com/AliSafari-IT/markdown-utils.git
cd markdown-utils
pnpm install        # installs the package and the demo workspace

pnpm test           # run the tests once
pnpm test:watch     # watch mode
pnpm type-check
pnpm build          # ESM + CJS + types in dist/
pnpm demo           # demo site on http://localhost:3005 (run pnpm build first)
```

## Releases

Releases are automated with GitHub Actions:

- **Publish** (`publish.yml`): on every push to `main`, if the `version` in `package.json` is not on npm yet, the package is tested, built, published with provenance, and tagged as a `vX.Y.Z` GitHub release. To release, bump the version (`pnpm version patch --no-git-tag-version`) and merge to `main`.
- **Deploy** (`deploy.yml`): every push to `main` rebuilds the demo and deploys it to [GitHub Pages](https://alisafari-it.github.io/markdown-utils/).
- **CI** (`ci.yml`): type-check, build, tests and the demo build on Linux, Windows and macOS for every pull request.

## Contributing

Contributions are welcome. For larger changes, please open an issue first, or pick one from the [roadmap](https://github.com/AliSafari-IT/markdown-utils/milestone/1).

1. Fork the repository
2. Create a branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes and run `pnpm test`
4. Open a pull request

## Support

- 🐛 [Issues](https://github.com/AliSafari-IT/markdown-utils/issues)
- 📧 asafarim@gmail.com
- ☕ [Buy me a coffee](https://www.buymeacoffee.com/asafarim)

## License

MIT © [Ali Safari](https://github.com/AliSafari-IT). See [LICENSE](LICENSE).
