import type { CSSProperties } from "react";

/*
 * Animated step illustrations for "Get started".
 * Every element's resting style is its final state, and the animations in
 * global.css (gs-*) only play when the user has not asked for reduced motion,
 * so the pictures stay readable either way.
 */

const accent = (color: string) => ({ "--c": color } as CSSProperties);

export function InstallIllustration() {
  return (
    <svg className="gs-illustration" viewBox="0 0 480 240" role="img" aria-labelledby="gs-install-title">
      <title id="gs-install-title">The package installs into node_modules with one command</title>
      <defs>
        <clipPath id="gs-term-clip"><rect x="32" y="52" width="250" height="26" /></clipPath>
      </defs>

      {/* Terminal */}
      <rect x="16" y="16" width="290" height="118" rx="12" className="gs-panel" />
      <circle cx="34" cy="34" r="4" fill="#f85149" />
      <circle cx="48" cy="34" r="4" fill="#e3b341" />
      <circle cx="62" cy="34" r="4" fill="#3fb950" />
      <text x="34" y="70" className="gs-mono gs-text" fontSize="11.5">
        <tspan className="gs-prompt">$ </tspan>pnpm add @asafarim/markdown-utils
      </text>
      <g clipPath="url(#gs-term-clip)">
        <rect x="32" y="52" width="250" height="26" className="gs-type-cover" />
      </g>
      <text x="34" y="96" className="gs-mono gs-ok gs-fade gs-d-2" fontSize="11">+ @asafarim/markdown-utils {__APP_VERSION__}</text>
      <text x="34" y="116" className="gs-mono gs-muted gs-fade gs-d-2-5" fontSize="11">Done in 1.2s · 0 dependencies</text>

      {/* Folder */}
      <g className="gs-folder">
        <path d="M330 96h40l10 12h80v100H330z" className="gs-card" />
        <text x="395" y="198" textAnchor="middle" className="gs-mono gs-muted" fontSize="11">node_modules</text>
      </g>

      {/* Package box dropping in */}
      <g className="gs-drop">
        <path d="M395 116l26 13v28l-26 13-26-13v-28z" className="gs-box" style={accent("var(--accent-green)")} />
        <path d="M369 129l26 13 26-13 M395 142v28" className="gs-box-line" style={accent("var(--accent-green)")} />
      </g>

      {/* Success badge */}
      <g className="gs-pop gs-d-2-5">
        <circle cx="452" cy="112" r="14" className="gs-badge" style={accent("var(--accent-green)")} />
        <path d="M445 112l5 5 9-10" className="gs-badge-check" />
      </g>

      {/* Package managers */}
      {[{ x: 16, t: "npm" }, { x: 86, t: "yarn" }, { x: 156, t: "pnpm" }].map((p, i) => (
        <g key={p.t} className={`gs-fade gs-d-${i + 1}`}>
          <rect x={p.x} y="160" width="60" height="26" rx="13" className="gs-chip" />
          <text x={p.x + 30} y="177" textAnchor="middle" className="gs-mono gs-secondary" fontSize="11">{p.t}</text>
        </g>
      ))}
      <text x="16" y="214" className="gs-muted" fontSize="12">Node ≥ 16 · browsers · ESM + CJS</text>
    </svg>
  );
}

const MODULES = [
  { name: "content", color: "var(--accent-green)", x: 32, y: 66, picked: true, to: [268, 40] },
  { name: "path", color: "var(--accent-blue)", x: 116, y: 66, picked: true, to: [269, 40] },
  { name: "date", color: "var(--accent-purple)", x: 32, y: 136, picked: false, to: [0, 0] },
  { name: "validation", color: "var(--accent-orange)", x: 116, y: 136, picked: false, to: [0, 0] },
];

export function ImportIllustration() {
  return (
    <svg className="gs-illustration" viewBox="0 0 480 240" role="img" aria-labelledby="gs-import-title">
      <title id="gs-import-title">Only the helpers you import end up in your bundle</title>

      <rect x="16" y="24" width="196" height="190" rx="14" className="gs-panel" />
      <text x="32" y="50" className="gs-mono gs-secondary" fontSize="11">@asafarim/markdown-utils</text>

      <rect x="290" y="70" width="174" height="110" rx="14" className="gs-panel gs-bundle" />
      <text x="304" y="94" className="gs-mono gs-secondary" fontSize="11">your bundle</text>

      <path d="M220 120h62" className="gs-flow" />
      <path d="M276 114l6 6-6 6" className="gs-arrow" />

      {MODULES.map((m, i) => (
        <g
          key={m.name}
          className={m.picked ? `gs-move gs-d-${i + 1}` : "gs-dim gs-d-2"}
          style={{ ...accent(m.color), "--tx": `${m.to[0]}px`, "--ty": `${m.to[1]}px` } as CSSProperties}
        >
          <rect x={m.x} y={m.y} width="76" height="56" rx="10" className="gs-tile" />
          <text x={m.x + 38} y={m.y + 33} textAnchor="middle" className="gs-mono gs-tile-text" fontSize="11">{m.name}</text>
        </g>
      ))}

      <text x="304" y="200" className="gs-muted gs-fade gs-d-3" fontSize="12">tree-shaken · ESM + CJS · typed</text>
    </svg>
  );
}

const FINDINGS = [
  { label: "heading", value: "Hello World", color: "var(--accent-green)" },
  { label: "links", value: "1", color: "var(--accent-blue)" },
  { label: "words", value: "9", color: "var(--accent-purple)" },
  { label: "reading", value: "1 min", color: "var(--accent-orange)" },
];

export function AnalyzeIllustration() {
  return (
    <svg className="gs-illustration" viewBox="0 0 480 240" role="img" aria-labelledby="gs-analyze-title">
      <title id="gs-analyze-title">A markdown file is scanned and turned into headings, links, word count and reading time</title>
      <defs>
        <linearGradient id="gs-beam" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--accent-blue)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--accent-blue)" stopOpacity="0.55" />
        </linearGradient>
        <clipPath id="gs-doc-clip"><rect x="24" y="16" width="180" height="208" rx="12" /></clipPath>
      </defs>

      <rect x="24" y="16" width="180" height="208" rx="12" className="gs-card" />
      <text x="40" y="46" className="gs-mono gs-ok" fontSize="13" fontWeight="700"># Hello World</text>
      <rect x="40" y="62" width="140" height="7" rx="3.5" className="gs-line" />
      <rect x="40" y="76" width="118" height="7" rx="3.5" className="gs-line" />
      <rect x="40" y="90" width="60" height="7" rx="3.5" className="gs-line" />
      <rect x="104" y="90" width="48" height="7" rx="3.5" className="gs-link-line" />
      <text x="40" y="124" className="gs-mono gs-link" fontSize="12" fontWeight="700">## Install</text>
      <rect x="40" y="136" width="148" height="44" rx="6" className="gs-code" />
      <rect x="50" y="150" width="96" height="6" rx="3" className="gs-line" />
      <rect x="50" y="162" width="70" height="6" rx="3" className="gs-line" />
      <rect x="40" y="194" width="100" height="7" rx="3.5" className="gs-line" />

      <g clipPath="url(#gs-doc-clip)">
        <rect x="24" y="0" width="180" height="22" className="gs-scan" fill="url(#gs-beam)" />
      </g>

      {FINDINGS.map((f, i) => (
        <g key={f.label} className={`gs-slide gs-d-${i + 3}`} style={accent(f.color)}>
          <path d={`M206 ${120}C240 120 230 ${44 + i * 50} 252 ${44 + i * 50}`} className="gs-connector" />
          <rect x="252" y={24 + i * 50} width="210" height="40" rx="10" className="gs-finding" />
          <circle cx="272" cy={44 + i * 50} r="5" className="gs-dot" />
          <text x="286" y={48 + i * 50} className="gs-mono gs-muted" fontSize="11">{f.label}</text>
          <text x="448" y={48 + i * 50} textAnchor="end" className="gs-mono gs-text" fontSize="12" fontWeight="600">{f.value}</text>
        </g>
      ))}
    </svg>
  );
}

const OUTPUTS = [
  { fn: "filenameToSlug", value: "2024-03-15-hello-world", x: 10, color: "var(--accent-green)" },
  { fn: "filenameToTitle", value: "Hello World", x: 168, color: "var(--accent-blue)" },
  { fn: "formatDate", value: "Mar 15, 2024", x: 326, color: "var(--accent-purple)" },
];

export function PathsIllustration() {
  return (
    <svg className="gs-illustration" viewBox="0 0 480 240" role="img" aria-labelledby="gs-paths-title">
      <title id="gs-paths-title">One file name becomes a slug, a title and a publish date</title>

      <g className="gs-fade">
        <rect x="80" y="18" width="320" height="42" rx="21" className="gs-chip" />
        <text x="240" y="44" textAnchor="middle" className="gs-mono gs-text" fontSize="13">
          <tspan className="gs-date-part">2024-03-15</tspan>_hello-world<tspan className="gs-muted">.md</tspan>
        </text>
      </g>

      {OUTPUTS.map((o, i) => (
        <g key={o.fn} style={accent(o.color)}>
          <path d={`M240 60C240 100 ${o.x + 72} 96 ${o.x + 72} 136`} className={`gs-draw gs-d-${i + 1}`} pathLength={1} />
          <g className={`gs-pop gs-d-${i + 2}`}>
            <rect x={o.x} y="136" width="144" height="70" rx="12" className="gs-finding" />
            <text x={o.x + 72} y="160" textAnchor="middle" className="gs-mono gs-muted" fontSize="10">{o.fn}()</text>
            <text x={o.x + 72} y="186" textAnchor="middle" className="gs-mono gs-accent" fontSize={o.value.length > 16 ? 10 : 12.5} fontWeight="600">{o.value}</text>
          </g>
        </g>
      ))}
      <text x="240" y="230" textAnchor="middle" className="gs-muted gs-fade gs-d-4" fontSize="11.5">sortPathsByDate() · groupPathsByDirectory() · getRelativePath()</text>
    </svg>
  );
}

const CHECKS = ["Front matter", "Links", "Images", "Tables"];

export function ValidateIllustration() {
  return (
    <svg className="gs-illustration" viewBox="0 0 480 240" role="img" aria-labelledby="gs-validate-title">
      <title id="gs-validate-title">Front matter, links, images and tables are checked before the page is published</title>

      <rect x="176" y="16" width="288" height="208" rx="14" className="gs-panel" />
      <text x="194" y="42" className="gs-mono gs-secondary" fontSize="11">validateMarkdown(post)</text>
      {CHECKS.map((c, i) => (
        <g key={c} className={`gs-row gs-d-${i + 1}`}>
          <rect x="192" y={56 + i * 40} width="256" height="32" rx="8" className="gs-row-bg" />
          <text x="208" y={77 + i * 40} className="gs-text" fontSize="13">{c}</text>
          <circle cx="426" cy={72 + i * 40} r="10" className="gs-check-ring" />
          <path d={`M420 ${72 + i * 40}l4 4 8-8`} className="gs-check" pathLength={1} />
        </g>
      ))}

      <g className="gs-pop gs-d-5">
        <circle cx="88" cy="112" r="58" className="gs-ready-glow" />
        <circle cx="88" cy="112" r="46" className="gs-badge" style={accent("var(--accent-green)")} />
        <path d="M68 112l14 14 26-28" className="gs-badge-check gs-badge-check-lg" />
        <text x="88" y="200" textAnchor="middle" className="gs-mono gs-ok" fontSize="12" fontWeight="700">READY TO PUBLISH</text>
      </g>
    </svg>
  );
}
