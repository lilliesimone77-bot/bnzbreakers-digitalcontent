import { useState } from "react";
import { STATUSES } from "../data/initialData";
import ContentCard from "./ContentCard";
import ContentModal from "./ContentModal";

const STATUS_COLORS = {
  "Ideas": "#6b7280",
  "Draft": "#f59e0b",
  "In Review": "#6366f1",
  "Scheduled": "#8b5cf6",
  "Published": "#10b981",
};

export default function KanbanBoard({ content, setContent }) {
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);

  const save = (form) => {
    if (editing) {
      setContent((c) => c.map((i) => (i.id === form.id ? form : i)));
    } else {
      setContent((c) => [...c, form]);
    }
    setEditing(null);
    setCreating(false);
  };

  const del = (id) => {
    setContent((c) => c.filter((i) => i.id !== id));
    setEditing(null);
  };

  const onDragStart = (e, item) => {
    setDragging(item);
    e.dataTransfer.effectAllowed = "move";
  };

  const onDrop = (e, status) => {
    e.preventDefault();
    if (dragging && dragging.status !== status) {
      setContent((c) => c.map((i) => (i.id === dragging.id ? { ...i, status } : i)));
    }
    setDragging(null);
    setDragOver(null);
  };

  return (
    <div className="kanban-view">
      <div className="view-header">
        <div>
          <h1>Overview</h1>
          <p className="view-subtitle">{content.length} items across {STATUSES.length} stages</p>
        </div>
        <button className="btn btn-primary" onClick={() => setCreating(true)}>+ New Content</button>
      </div>

      <div className="kanban-columns">
        {STATUSES.map((status) => {
          const items = content.filter((i) => i.status === status);
          return (
            <div
              key={status}
              className={`kanban-column ${dragOver === status ? "drag-over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(status); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => onDrop(e, status)}
            >
              <div className="column-header">
                <div className="column-title">
                  <span className="column-dot" style={{ background: STATUS_COLORS[status] }} />
                  <span>{status}</span>
                </div>
                <span className="column-count">{items.length}</span>
              </div>
              <div className="column-cards">
                {items.map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, item)}
                    className={dragging?.id === item.id ? "dragging" : ""}
                  >
                    <ContentCard item={item} onClick={setEditing} />
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="column-empty">Drop here</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {(editing || creating) && (
        <ContentModal
          item={editing}
          onClose={() => { setEditing(null); setCreating(false); }}
          onSave={save}
          onDelete={del}
        />
      )}
    </div>
  );
}
