import { useMemo, useState } from "react";
import {
  getFirstHeading,
  getAllHeadings,
  getFirstParagraph,
  extractLinks,
  extractImages,
  extractCodeBlocks,
  stripMarkdown,
  getWordCount,
  getReadingTime,
  markdownToHtml,
  getCreationDate,
  validateMarkdown,
  validateMarkdownLinks,
  validateMarkdownImages,
  validateMarkdownTables,
} from "@asafarim/markdown-utils";

const SAMPLE = `# Welcome to Our Blog

Created: 2024-03-15

This is a **comprehensive guide** to using *markdown utilities* in your projects.

## Features

- Extract headings and paragraphs
- Count words and estimate reading time
- Parse links and images
- Validate markdown syntax

Check out our [documentation](https://github.com/AliSafari-IT/markdown-utils#readme) for more details.

![Pipeline diagram](./pipeline.svg "Pipeline")

### Code Example

\`\`\`ts
import { getReadingTime } from "@asafarim/markdown-utils";
console.log(getReadingTime(post));
\`\`\`
`;

type Tab = "stats" | "structure" | "validation" | "preview" | "plain";

const TABS: { id: Tab; label: string }[] = [
  { id: "stats", label: "Stats" },
  { id: "structure", label: "Structure" },
  { id: "validation", label: "Validation" },
  { id: "preview", label: "HTML preview" },
  { id: "plain", label: "Plain text" },
];

function Json({ value }: { value: unknown }) {
  return <pre className="result-json">{JSON.stringify(value, null, 2)}</pre>;
}

export default function Playground() {
  const [markdown, setMarkdown] = useState(SAMPLE);
  const [tab, setTab] = useState<Tab>("stats");

  const stats = useMemo(() => ({
    words: getWordCount(markdown),
    minutes: getReadingTime(markdown),
    headings: getAllHeadings(markdown).length,
    links: extractLinks(markdown).length,
    images: extractImages(markdown).length,
    codeBlocks: extractCodeBlocks(markdown).length,
  }), [markdown]);

  const structure = useMemo(() => ({
    firstHeading: getFirstHeading(markdown),
    firstParagraph: getFirstParagraph(markdown),
    created: getCreationDate(markdown)?.toISOString() ?? null,
    headings: getAllHeadings(markdown),
    links: extractLinks(markdown),
    images: extractImages(markdown),
    codeBlocks: extractCodeBlocks(markdown),
  }), [markdown]);

  const validation = useMemo(() => ({
    report: validateMarkdown(markdown),
    links: validateMarkdownLinks(markdown),
    images: validateMarkdownImages(markdown),
    tables: validateMarkdownTables(markdown),
  }), [markdown]);

  const html = useMemo(() => markdownToHtml(markdown), [markdown]);
  const plain = useMemo(() => stripMarkdown(markdown), [markdown]);

  const STAT_TILES = [
    { label: "Words", value: stats.words, color: "var(--accent-green)" },
    { label: "Min read", value: stats.minutes, color: "var(--accent-blue)" },
    { label: "Headings", value: stats.headings, color: "var(--accent-purple)" },
    { label: "Links", value: stats.links, color: "var(--accent-orange)" },
    { label: "Images", value: stats.images, color: "var(--accent-yellow)" },
    { label: "Code blocks", value: stats.codeBlocks, color: "var(--accent-red)" },
  ];

  return (
    <section id="playground" className="section">
      <div className="container">
        <p className="section-label">Playground</p>
        <h2 className="section-title">Try it on your own markdown</h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>
          Everything below runs the real package in your browser. Edit the text and watch the results update.
        </p>

        <div className="playground">
          <div className="card playground-editor">
            <div className="playground-bar">
              <label htmlFor="markdown-input">post.md</label>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-secondary btn-sm" onClick={() => setMarkdown(SAMPLE)}>Reset</button>
                <button className="btn btn-secondary btn-sm" onClick={() => setMarkdown("")}>Clear</button>
              </div>
            </div>
            <textarea
              id="markdown-input"
              value={markdown}
              spellCheck={false}
              onChange={(e) => setMarkdown(e.target.value)}
            />
          </div>

          <div className="card playground-output">
            <div className="tabs" role="tablist">
              {TABS.map((t) => (
                <button key={t.id} role="tab" aria-selected={tab === t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
                  {t.label}
                </button>
              ))}
            </div>

            {tab === "stats" && (
              <div className="stat-grid">
                {STAT_TILES.map((s) => (
                  <div key={s.label} className="stat-tile" style={{ borderColor: `color-mix(in srgb, ${s.color} 40%, var(--border))` }}>
                    <span className="stat-value" style={{ color: s.color }}>{s.value}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            )}
            {tab === "structure" && <Json value={structure} />}
            {tab === "validation" && (
              <>
                <div style={{ marginBottom: 12 }}>
                  <span className={`badge ${validation.report.isValid ? "badge-green" : "badge-orange"}`}>
                    {validation.report.isValid ? "✓ Valid markdown" : `${validation.report.errors.length} error(s)`}
                  </span>
                  {validation.report.warnings.length > 0 && (
                    <span className="badge badge-orange" style={{ marginLeft: 8 }}>{validation.report.warnings.length} warning(s)</span>
                  )}
                </div>
                <Json value={validation} />
              </>
            )}
            {tab === "preview" && <div className="md-preview" dangerouslySetInnerHTML={{ __html: html }} />}
            {tab === "plain" && <pre className="result-json" style={{ whiteSpace: "pre-wrap" }}>{plain}</pre>}
          </div>
        </div>
      </div>
    </section>
  );
}
