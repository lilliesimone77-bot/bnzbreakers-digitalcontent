import { useState } from "react";
import { TEAM_MEMBERS, STATUSES, CONTENT_TYPES } from "../data/initialData";

export default function ContentModal({ item, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(
    item || {
      id: Date.now(),
      title: "",
      type: "Blog Post",
      status: "Ideas",
      assignee: null,
      dueDate: "",
      tags: [],
      notes: "",
    }
  );
  const [tagInput, setTagInput] = useState("");

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      const tag = tagInput.trim().replace(/^#/, "");
      if (!form.tags.includes(tag)) set("tags", [...form.tags, tag]);
      setTagInput("");
    }
  };

  const removeTag = (tag) => set("tags", form.tags.filter((t) => t !== tag));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{item ? "Edit Content" : "New Content"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <label className="field-label">Title</label>
          <input
            className="field-input"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="Content title..."
          />

          <div className="field-row">
            <div className="field-group">
              <label className="field-label">Type</label>
              <select className="field-select" value={form.type} onChange={(e) => set("type", e.target.value)}>
                {CONTENT_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="field-group">
              <label className="field-label">Status</label>
              <select className="field-select" value={form.status} onChange={(e) => set("status", e.target.value)}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field-group">
              <label className="field-label">Assignee</label>
              <select
                className="field-select"
                value={form.assignee || ""}
                onChange={(e) => set("assignee", e.target.value ? Number(e.target.value) : null)}
              >
                <option value="">Unassigned</option>
                {TEAM_MEMBERS.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
            <div className="field-group">
              <label className="field-label">Due Date</label>
              <input
                className="field-input"
                type="date"
                value={form.dueDate}
                onChange={(e) => set("dueDate", e.target.value)}
              />
            </div>
          </div>

          <label className="field-label">Tags</label>
          <div className="tags-input-container">
            {form.tags.map((tag) => (
              <span key={tag} className="tag removable">
                #{tag}
                <button onClick={() => removeTag(tag)}>✕</button>
              </span>
            ))}
            <input
              className="tag-input"
              placeholder="Add tag + Enter"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={addTag}
            />
          </div>

          <label className="field-label">Notes</label>
          <textarea
            className="field-textarea"
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder="Any notes or context..."
            rows={3}
          />
        </div>
        <div className="modal-footer">
          {item && (
            <button className="btn btn-danger" onClick={() => onDelete(item.id)}>Delete</button>
          )}
          <div className="modal-footer-right">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={() => onSave(form)} disabled={!form.title.trim()}>
              {item ? "Save Changes" : "Create"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
