import { useState, useRef } from "react";

const SECTIONS = [
  {
    id: "videography",
    label: "Videography",
    emoji: "🎬",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.25)",
    placeholder: "Shots you want, transitions, concepts, inspo reels...",
  },
  {
    id: "design",
    label: "Design",
    emoji: "✦",
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.25)",
    placeholder: "Colours, layouts, fonts, vibes, reference pieces...",
  },
  {
    id: "socials",
    label: "Socials",
    emoji: "⚡",
    color: "#0ea5e9",
    bg: "rgba(14,165,233,0.08)",
    border: "rgba(14,165,233,0.25)",
    placeholder: "Post ideas, trends to jump on, captions, hooks...",
  },
];

function ImageDropZone({ images, onAdd, color }) {
  const [over, setOver] = useState(false);
  const inputRef = useRef();

  const addFiles = (files) => {
    const imgs = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .map((f) => ({ id: Date.now() + Math.random(), name: f.name, url: URL.createObjectURL(f) }));
    onAdd(imgs);
  };

  return (
    <div
      className={`bd-drop-zone ${over ? "bd-drop-active" : ""}`}
      style={{ borderColor: over ? color : undefined }}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files); }}
      onClick={() => inputRef.current.click()}
    >
      <input ref={inputRef} type="file" accept="image/*" multiple hidden
        onChange={(e) => addFiles(e.target.files)} />
      <div className="bd-drop-inner">
        <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 16l4-4 4 4 4-6 4 6" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="3" y="3" width="18" height="18" rx="3"/>
        </svg>
        <span>{over ? "Drop it" : "Drop images or click to browse"}</span>
      </div>
    </div>
  );
}

function IdeaCard({ idea, color, onDelete }) {
  return (
    <div className="bd-idea-card">
      {idea.image && <img src={idea.image} alt={idea.note} className="bd-idea-img" />}
      {idea.note && <p className="bd-idea-note">{idea.note}</p>}
      <button className="bd-idea-delete" onClick={() => onDelete(idea.id)}>✕</button>
    </div>
  );
}

function Section({ section }) {
  const [ideas, setIdeas] = useState([]);
  const [note, setNote] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const addImages = (imgs) => {
    const newIdeas = imgs.map((img) => ({ id: img.id, image: img.url, note: "" }));
    setIdeas((prev) => [...prev, ...newIdeas]);
  };

  const addNote = () => {
    if (!note.trim()) return;
    setIdeas((prev) => [...prev, { id: Date.now(), image: null, note: note.trim() }]);
    setNote("");
  };

  const deleteIdea = (id) => setIdeas((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="bd-section" style={{ "--sec-color": section.color, "--sec-bg": section.bg, "--sec-border": section.border }}>
      <div className="bd-section-header" onClick={() => setCollapsed(!collapsed)}>
        <div className="bd-section-title">
          <span className="bd-section-emoji">{section.emoji}</span>
          <span>{section.label}</span>
          <span className="section-count" style={{ background: section.bg, color: section.color }}>{ideas.length}</span>
        </div>
        <span className="bd-collapse-arrow">{collapsed ? "▼" : "▲"}</span>
      </div>

      {!collapsed && (
        <div className="bd-section-body">
          {/* Image drop */}
          <ImageDropZone images={[]} onAdd={addImages} color={section.color} />

          {/* Note input */}
          <div className="bd-note-row">
            <textarea
              className="bd-note-input"
              placeholder={section.placeholder}
              value={note}
              rows={2}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); addNote(); } }}
            />
            <button
              className="bd-note-add"
              style={{ background: section.color }}
              onClick={addNote}
              disabled={!note.trim()}
            >
              Add
            </button>
          </div>

          {/* Ideas grid */}
          {ideas.length > 0 && (
            <div className="bd-ideas-grid">
              {ideas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} color={section.color} onDelete={deleteIdea} />
              ))}
            </div>
          )}

          {ideas.length === 0 && (
            <div className="bd-empty">
              <span style={{ fontSize: 28, opacity: 0.4 }}>{section.emoji}</span>
              <p>Nothing here yet — drop images or jot a note above</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function BacklogView() {
  return (
    <div className="brain-dump-page">
      <div className="view-header">
        <div>
          <h1>Brain Dump</h1>
          <p className="view-subtitle">Dump your ideas, inspo, and references — no filter needed</p>
        </div>
      </div>
      <div className="bd-sections">
        {SECTIONS.map((s) => <Section key={s.id} section={s} />)}
      </div>
    </div>
  );
}
