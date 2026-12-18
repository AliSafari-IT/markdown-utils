import { useMemo, useState } from "react";
import {
  filenameToSlug,
  filenameToTitle,
  extractDateFromPath,
  isMarkdownFile,
  normalizePath,
  getRelativePath,
  getFileNameWithoutExtension,
  getDirectoryPath,
  groupPathsByDirectory,
  sortPathsByDate,
  formatDate,
  getTimeAgo,
  getCreationDate,
  getUpdateDate,
} from "@asafarim/markdown-utils";

const SAMPLE_FILES = [
  "/blog/2024-03-15_hello-world.md",
  "/blog/2023-11-02_advanced-techniques.md",
  "/docs/getting-started.md",
  "/docs/api-reference.md",
  "/tutorials/2024-01-20_beginner-guide.md",
];

function Field({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} className="field-input" type="text" value={value} onChange={(e) => onChange(e.target.value)} spellCheck={false} />
    </div>
  );
}

function Rows({ rows }: { rows: [string, string | boolean | null][] }) {
  return (
    <dl className="kv">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd style={{ color: v === null ? "var(--text-muted)" : typeof v === "boolean" ? (v ? "var(--accent-green)" : "var(--accent-orange)") : undefined }}>
            {v === null ? "null" : String(v)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function PathsAndDates() {
  const [filename, setFilename] = useState("2024-03-15_hello-world.md");
  const [filepath, setFilepath] = useState("/content/blog/2024/03/my-article.md");
  const [basepath, setBasepath] = useState("content");
  const [dateInput, setDateInput] = useState("Created: 2024-03-15\nUpdated: 2024-06-01");

  const fileRows = useMemo<[string, string | boolean | null][]>(() => [
    ["filenameToSlug", filenameToSlug(filename)],
    ["filenameToTitle", filenameToTitle(filename)],
    ["getFileNameWithoutExtension", getFileNameWithoutExtension(filename)],
    ["isMarkdownFile", isMarkdownFile(filename)],
    ["extractDateFromPath", extractDateFromPath(filename)?.toISOString().slice(0, 10) ?? null],
  ], [filename]);

  const pathRows = useMemo<[string, string | boolean | null][]>(() => [
    ["normalizePath", normalizePath(filepath)],
    ["getDirectoryPath", getDirectoryPath(filepath)],
    ["getRelativePath", getRelativePath(filepath, basepath)],
    ["extractDateFromPath", extractDateFromPath(filepath)?.toISOString().slice(0, 10) ?? null],
  ], [filepath, basepath]);

  const dateRows = useMemo<[string, string | boolean | null][]>(() => {
    const created = getCreationDate(dateInput);
    const updated = getUpdateDate(dateInput);
    return [
      ["getCreationDate", created ? formatDate(created) : null],
      ["getUpdateDate", updated ? formatDate(updated) : null],
      ["getTimeAgo(created)", created ? getTimeAgo(created) : null],
      ["formatDate(long)", created ? formatDate(created, { dateStyle: "full" }) : null],
    ];
  }, [dateInput]);

  const batch = useMemo(() => ({
    sortedByDate: sortPathsByDate(SAMPLE_FILES),
    groupedByDirectory: groupPathsByDirectory(SAMPLE_FILES),
  }), []);

  return (
    <section id="paths-dates" className="section">
      <div className="container">
        <p className="section-label">Files, paths & dates</p>
        <h2 className="section-title">From file names to clean URLs</h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>
          Build slugs, titles and publish dates straight from your content folder, no front matter required.
        </p>

        <div className="grid-3">
          <div className="card">
            <h3 className="card-title"><span className="badge badge-green">file</span> File name</h3>
            <Field id="filename-input" label="File name" value={filename} onChange={setFilename} />
            <Rows rows={fileRows} />
          </div>
          <div className="card">
            <h3 className="card-title"><span className="badge badge-blue">path</span> Path</h3>
            <Field id="filepath-input" label="File path" value={filepath} onChange={setFilepath} />
            <Field id="basepath-input" label="Base folder" value={basepath} onChange={setBasepath} />
            <Rows rows={pathRows} />
          </div>
          <div className="card">
            <h3 className="card-title"><span className="badge badge-purple">date</span> Dates in content</h3>
            <div style={{ marginBottom: 14 }}>
              <label htmlFor="date-input" className="field-label">Markdown content</label>
              <textarea id="date-input" className="field-input" rows={2} value={dateInput} onChange={(e) => setDateInput(e.target.value)} spellCheck={false} />
            </div>
            <Rows rows={dateRows} />
          </div>
        </div>

        <div className="card" style={{ marginTop: 24 }}>
          <h3 className="card-title"><span className="badge badge-orange">batch</span> A whole content folder</h3>
          <pre className="result-json">{JSON.stringify(batch, null, 2)}</pre>
        </div>
      </div>
    </section>
  );
}
