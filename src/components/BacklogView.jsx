import { useState, useRef } from "react";

const SECTIONS = [
  {
    id: "videography",
    label: "Videography",
    accent: "#1a1a1a",
    tag: "🎬 moving image",
    placeholder: "shots you want... transitions... concepts... reels to recreate...",
    rotate: -1,
  },
  {
    id: "design",
    label: "Design",
    accent: "#1a1a1a",
    tag: "✦ visual",
    placeholder: "colours... layouts... type... textures... references...",
    rotate: 0.8,
  },
  {
    id: "socials",
    label: "Socials",
    accent: "#1a1a1a",
    tag: "⚡ content",
    placeholder: "hooks... trends... captions... post ideas...",
    rotate: -0.5,
  },
];

const ROTATIONS = [-3, 1.5, -1, 2.5, -2, 1, -1.5, 3, -0.5, 2];

function PolaroidCard({ idea, onDelete, index }) {
  const rot = ROTATIONS[index % ROTATIONS.length];
  return (
    <div className="bd-polaroid" style={{ transform: `rotate(${rot}deg)` }}>
      {idea.image && (
        <div className="bd-polaroid-img-wrap">
          <img src={idea.image} alt="" className="bd-polaroid-img" />
        </div>
      )}
      {idea.note && (
        <div className={`bd-polaroid-note ${idea.image ? "" : "note-only"}`}>
          {idea.note}
        </div>
      )}
      <button className="bd-polaroid-delete" onClick={() => onDelete(idea.id)}>✕</button>
    </div>
  );
}

function Section({ section, index }) {
  const [ideas, setIdeas] = useState([]);
  const [note, setNote] = useState("");
  const inputRef = useRef();

  const addFiles = (files) => {
    const imgs = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .map((f) => ({ id: Date.now() + Math.random(), image: URL.createObjectURL(f), note: "" }));
    setIdeas((prev) => [...prev, ...imgs]);
  };

  const addNote = () => {
    if (!note.trim()) return;
    setIdeas((prev) => [...prev, { id: Date.now(), image: null, note: note.trim() }]);
    setNote("");
    inputRef.current?.focus();
  };

  const deleteIdea = (id) => setIdeas((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className={`bd-art-section bd-section-${index}`}>
      {/* Section label — handwritten style */}
      <div className="bd-art-label">
        <span className="bd-art-underline">{section.label}</span>
        <span className="bd-art-tag">{section.tag}</span>
        {ideas.length > 0 && <span className="bd-art-count">({ideas.length})</span>}
      </div>

      {/* Input area */}
      <div className="bd-art-input-area">
        <textarea
          ref={inputRef}
          className="bd-art-textarea"
          placeholder={section.placeholder}
          value={note}
          rows={2}
          onChange={(e) => setNote(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); addNote(); } }}
        />
        <div className="bd-art-actions">
          <label className="bd-art-upload">
            <input type="file" accept="image/*" multiple hidden onChange={(e) => addFiles(e.target.files)} />
            + image
          </label>
          <button className="bd-art-add" onClick={addNote} disabled={!note.trim()}>
            add note →
          </button>
        </div>
      </div>

      {/* Drop zone */}
      <DropZone onAdd={addFiles} />

      {/* Scattered polaroids */}
      {ideas.length > 0 && (
        <div className="bd-polaroid-scatter">
          {ideas.map((idea, i) => (
            <PolaroidCard key={idea.id} idea={idea} onDelete={deleteIdea} index={i} />
          ))}
        </div>
      )}

      {ideas.length === 0 && (
        <div className="bd-art-empty">
          <span>— nothing here yet —</span>
        </div>
      )}
    </div>
  );
}

function DropZone({ onAdd }) {
  const [over, setOver] = useState(false);
  return (
    <div
      className={`bd-art-drop ${over ? "bd-art-drop-over" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault(); setOver(false);
        const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith("image/"));
        onAdd(files);
      }}
    >
      {over ? "drop it." : "drag images here"}
    </div>
  );
}

export default function BacklogView() {
  return (
    <div className="bd-art-page">
      <div className="bd-art-header">
        <h1 className="bd-art-title">Brain Dump</h1>
        <p className="bd-art-subtitle">no filter. just ideas.</p>
      </div>
      <div className="bd-art-grid">
        {SECTIONS.map((s, i) => <Section key={s.id} section={s} index={i} />)}
      </div>
    </div>
  );
}
