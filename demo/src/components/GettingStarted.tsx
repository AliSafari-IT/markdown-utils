import { useState, type ComponentType, type CSSProperties } from "react";
import CodeBlock from "./CodeBlock.tsx";
import {
  AnalyzeIllustration,
  ImportIllustration,
  InstallIllustration,
  PathsIllustration,
  ValidateIllustration,
} from "./Illustrations.tsx";

interface Step {
  number: string;
  title: string;
  description: string;
  color: string;
  code: string;
  lang: string;
  Illustration: ComponentType;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Install the package",
    description:
      "Add markdown-utils to any Node or browser project. It ships ESM, CommonJS and type definitions, with zero runtime dependencies.",
    color: "var(--accent-green)",
    Illustration: InstallIllustration,
    code: `# pnpm
pnpm add @asafarim/markdown-utils

# npm
npm install @asafarim/markdown-utils

# yarn
yarn add @asafarim/markdown-utils`,
    lang: "bash",
  },
  {
    number: "02",
    title: "Import only what you need",
    description:
      "Named imports keep your bundle small: bundlers drop every helper you don't use. Prefer namespaces? The default export groups helpers by content, path, date and validation.",
    color: "var(--accent-blue)",
    Illustration: ImportIllustration,
    code: `// Named imports (recommended, tree-shakable)
import { getAllHeadings, getReadingTime, filenameToSlug } from "@asafarim/markdown-utils";

// Grouped default export
import markdownUtils from "@asafarim/markdown-utils";
markdownUtils.content.getWordCount("# Hi there"); // 2

// CommonJS
const { stripMarkdown } = require("@asafarim/markdown-utils");`,
    lang: "typescript",
  },
  {
    number: "03",
    title: "Analyze your content",
    description:
      "Pull the title, a heading tree with anchors, links, images, code blocks, word count and reading time out of any markdown string.",
    color: "var(--accent-purple)",
    Illustration: AnalyzeIllustration,
    code: `import {
  getFirstHeading, getAllHeadings, extractLinks,
  getWordCount, getReadingTime,
} from "@asafarim/markdown-utils";

const post = \`# Hello World

A short intro with a [link](https://example.com).

## Install\`;

getFirstHeading(post); // "Hello World"
getAllHeadings(post);  // [{ level: 1, text: "Hello World", anchor: "hello-world" },
                       //  { level: 2, text: "Install", anchor: "install" }]
extractLinks(post);    // [{ text: "link", url: "https://example.com" }]
getWordCount(post);    // 9
getReadingTime(post);  // 1 (minutes, at 200 words per minute)`,
    lang: "typescript",
  },
  {
    number: "04",
    title: "Build slugs, titles & dates",
    description:
      "Turn file names into URL slugs, readable titles and publish dates, then sort or group a whole folder of posts.",
    color: "var(--accent-orange)",
    Illustration: PathsIllustration,
    code: `import {
  filenameToSlug, filenameToTitle, extractDateFromPath,
  formatDate, sortPathsByDate,
} from "@asafarim/markdown-utils";

const name = "2024-03-15_hello-world.md";

filenameToSlug(name);       // "2024-03-15-hello-world"
filenameToTitle(name);      // "Hello World"
const date = extractDateFromPath(\`blog/\${name}\`)!; // Date: 2024-03-15
formatDate(date);           // "Mar 15, 2024"

sortPathsByDate([
  "blog/2023-11-02_first.md",
  "blog/2024-03-15_hello-world.md",
]); // newest first`,
    lang: "typescript",
  },
  {
    number: "05",
    title: "Validate before you publish",
    description:
      "Catch broken front matter, empty links, images without alt text and malformed tables in a build step or CI job.",
    color: "var(--accent-green)",
    Illustration: ValidateIllustration,
    code: `import { validateMarkdown, validateFrontmatter } from "@asafarim/markdown-utils";

const report = validateMarkdown(post);
// { isValid: true, errors: [], warnings: [],
//   stats: { wordCount, headingCount, linkCount, imageCount } }

if (!report.isValid) {
  throw new Error(report.errors.join("\\n"));
}

validateFrontmatter("---\\ntitle: Hello World\\n---\\n# Hello");
// { isValid: true, frontmatter: { title: "Hello World" }, content: "# Hello" }`,
    lang: "typescript",
  },
];

export default function GettingStarted() {
  const [activeStep, setActiveStep] = useState(0);
  const [replay, setReplay] = useState(0);
  const step = STEPS[activeStep];
  const Illustration = step.Illustration;

  return (
    <section id="getting-started" className="section">
      <div className="container">
        <p className="section-label">Onboarding</p>
        <h2 className="section-title">Get started in 5 steps</h2>
        <p className="section-subtitle" style={{ marginBottom: 60 }}>
          From install to validated, publish-ready content in a few minutes.
        </p>

        <div className="gs-layout">
          {/* Step list */}
          <div className="gs-steps" role="tablist" aria-label="Getting started steps">
            {STEPS.map((s, i) => (
              <button
                key={s.number}
                role="tab"
                aria-selected={activeStep === i}
                onClick={() => setActiveStep(i)}
                className="gs-step-btn"
                style={{
                  background: activeStep === i ? "var(--bg-card)" : "transparent",
                  border: activeStep === i ? `1px solid ${s.color}` : "1px solid transparent",
                }}
              >
                <span
                  className="gs-step-num"
                  style={{
                    background: activeStep === i ? s.color : i < activeStep ? `color-mix(in srgb, ${s.color} 25%, var(--bg-tertiary))` : "var(--bg-tertiary)",
                    color: activeStep === i ? "#fff" : i < activeStep ? s.color : "var(--text-muted)",
                  }}
                >
                  {i < activeStep ? "✓" : i + 1}
                </span>
                <span style={{ fontWeight: 600, fontSize: "0.9rem", color: activeStep === i ? "var(--text-primary)" : "var(--text-secondary)" }}>
                  {s.title}
                </span>
              </button>
            ))}
            <div className="gs-progress" aria-hidden="true">
              <div style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%`, background: step.color }} />
            </div>
          </div>

          {/* Step content */}
          <div key={activeStep} role="tabpanel" style={{ animation: "fadeInUp 0.35s ease", minWidth: 0 }}>
            <div className="gs-stage" style={{ "--c": step.color } as CSSProperties}>
              <div key={replay} className="gs-stage-inner">
                <Illustration />
              </div>
              <button className="gs-replay" onClick={() => setReplay((r) => r + 1)} title="Replay animation" aria-label="Replay animation">
                ↻
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "24px 0 20px" }}>
              <span
                style={{
                  minWidth: 52, height: 52,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  borderRadius: "50%",
                  background: `color-mix(in srgb, ${step.color} 15%, transparent)`,
                  border: `2px solid ${step.color}`,
                  fontWeight: 800, fontSize: "1.1rem", color: step.color,
                }}
              >
                {step.number}
              </span>
              <div>
                <h3 style={{ color: "var(--text-primary)", marginBottom: 4 }}>{step.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.5 }}>{step.description}</p>
              </div>
            </div>

            <CodeBlock code={step.code} lang={step.lang} />

            <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
              {activeStep > 0 && (
                <button onClick={() => setActiveStep((s) => s - 1)} className="btn btn-secondary">
                  ← Previous
                </button>
              )}
              {activeStep < STEPS.length - 1 ? (
                <button onClick={() => setActiveStep((s) => s + 1)} className="btn btn-primary" style={{ background: step.color }}>
                  Next step →
                </button>
              ) : (
                <a href="#playground" className="btn btn-primary">
                  🎉 You're all set! Try the playground →
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
