import { useState, useEffect } from "react";

const PRIORITIES = ["High", "Medium", "Low"];
const CATEGORIES = ["Post", "Shoot", "Plan"];
const POST_TYPES = ["Static", "Video", "Carousel"];

const PRIORITY_COLORS = {
  High:   { bg: "rgba(239,68,68,0.1)",   text: "#dc2626" },
  Medium: { bg: "rgba(245,158,11,0.1)",  text: "#b45309" },
  Low:    { bg: "rgba(34,197,94,0.1)",   text: "#15803d" },
};

const POST_TYPE_COLORS = {
  Static:   { bg: "rgba(99,102,241,0.1)",  text: "#6366f1" },
  Video:    { bg: "rgba(236,72,153,0.1)",  text: "#db2777" },
  Carousel: { bg: "rgba(51,179,209,0.1)",  text: "#035DA7" },
};

const initialTasks = [
  { id: 1, text: "Schedule Instagram posts for next week", priority: "High",   category: "Post",  postType: "Static",   done: false, dueDate: "2026-06-18", notes: "Use the content calendar" },
  { id: 2, text: "Film behind-the-scenes practice footage", priority: "Medium", category: "Shoot", postType: "",         done: false, dueDate: "2026-06-20", notes: "" },
  { id: 3, text: "Draft TikTok captions for game day series", priority: "High", category: "Post",  postType: "Video",    done: false, dueDate: "2026-06-17", notes: "Keep it punchy and on-brand" },
  { id: 4, text: "Review and approve last week's content",  priority: "Medium", category: "Plan",  postType: "",         done: true,  dueDate: "2026-06-14", notes: "" },
  { id: 5, text: "Update player bios on LinkedIn",          priority: "Low",    category: "Post",  postType: "Carousel", done: false, dueDate: "2026-06-25", notes: "" },
  { id: 6, text: "Plan content around upcoming home game",  priority: "High",   category: "Plan",  postType: "",         done: false, dueDate: "2026-06-19", notes: "Spark Arena vs Adelaide 36ers" },
];

function loadTasks() {
  try {
    const saved = localStorage.getItem("breakers-todo-tasks");
    if (saved) return JSON.parse(saved);
  } catch {}
  return initialTasks;
}

function getNextId(tasks) {
  return tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
}

function PriorityBadge({ priority }) {
  const c = PRIORITY_COLORS[priority];
  return (
    <span className="todo-priority-badge" style={{ background: c.bg, color: c.text }}>
      {priority}
    </span>
  );
}

function PostTypeBadge({ postType }) {
  if (!postType) return null;
  const c = POST_TYPE_COLORS[postType] || { bg: "var(--surface2)", text: "var(--text-muted)" };
  return (
    <span className="todo-priority-badge" style={{ background: c.bg, color: c.text }}>
      {postType}
    </span>
  );
}

function PostTypeSelector({ value, onChange }) {
  return (
    <div className="post-type-selector">
      <span className="post-type-label">Post type</span>
      <div className="post-type-btns">
        {POST_TYPES.map((t) => (
          <button
            key={t}
            type="button"
            className={`post-type-btn ${value === t ? "active" : ""}`}
            onClick={() => onChange(value === t ? "" : t)}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function TaskRow({ task, onToggle, onDelete, onUpdate }) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ ...task });

  const isOverdue = !task.done && task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString());

  const saveEdit = () => {
    onUpdate(task.id, draft);
    setEditing(false);
  };

  return (
    <div className={`todo-row ${task.done ? "todo-done" : ""} ${isOverdue ? "todo-overdue" : ""}`}>
      <div className="todo-row-main" onClick={() => !editing && setExpanded((e) => !e)}>
        <button
          className={`todo-check ${task.done ? "checked" : ""}`}
          onClick={(e) => { e.stopPropagation(); onToggle(task.id); }}
        >
          {task.done && (
            <svg viewBox="0 0 12 10" fill="none" width="12" height="10">
              <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>

        <div className="todo-row-content">
          <span className="todo-text">{task.text}</span>
          <div className="todo-chips">
            <PriorityBadge priority={task.priority} />
            <span className="todo-category-badge">{task.category}</span>
            {task.category === "Post" && <PostTypeBadge postType={task.postType} />}
            {task.dueDate && (
              <span className={`todo-due ${isOverdue ? "todo-due-overdue" : ""}`}>
                {isOverdue ? "⚠ " : ""}Due {new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-NZ", { day: "numeric", month: "short" })}
              </span>
            )}
          </div>
        </div>

        <div className="todo-row-actions" onClick={(e) => e.stopPropagation()}>
          <button className="todo-action-btn" onClick={() => { setEditing((e) => !e); setExpanded(true); }} title="Edit">
            <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
              <path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="todo-action-btn todo-delete-btn" onClick={() => onDelete(task.id)} title="Delete">
            <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
              <path d="M3 4h10M6 4V3h4v1M5 4l.5 9h5L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {expanded && (
        <div className="todo-expanded">
          {editing ? (
            <div className="todo-edit-form">
              <input
                className="todo-edit-input"
                value={draft.text}
                onChange={(e) => setDraft({ ...draft, text: e.target.value })}
                placeholder="Task description"
              />
              <div className="todo-edit-row">
                <select className="todo-edit-select" value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: e.target.value })}>
                  {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
                </select>
                <select className="todo-edit-select" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value, postType: "" })}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
                <input
                  type="date"
                  className="todo-edit-select"
                  value={draft.dueDate}
                  onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
                />
              </div>
              {draft.category === "Post" && (
                <PostTypeSelector value={draft.postType} onChange={(v) => setDraft({ ...draft, postType: v })} />
              )}
              <textarea
                className="todo-edit-notes"
                value={draft.notes}
                onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                placeholder="Notes (optional)..."
                rows={2}
              />
              <div className="todo-edit-btns">
                <button className="btn btn-primary btn-sm" onClick={saveEdit}>Save</button>
                <button className="btn btn-ghost btn-sm" onClick={() => { setEditing(false); setDraft({ ...task }); }}>Cancel</button>
              </div>
            </div>
          ) : (
            task.notes && <p className="todo-notes">{task.notes}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function TodoView() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ text: "", priority: "Medium", category: "Post", postType: "", dueDate: "", notes: "" });

  useEffect(() => {
    localStorage.setItem("breakers-todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const toggle = (id) => setTasks((t) => t.map((x) => x.id === id ? { ...x, done: !x.done } : x));
  const deleteTask = (id) => setTasks((t) => t.filter((x) => x.id !== id));
  const updateTask = (id, updated) => setTasks((t) => t.map((x) => x.id === id ? { ...x, ...updated } : x));

  const addTask = () => {
    if (!newTask.text.trim()) return;
    setTasks((t) => {
      const next = [...t, { ...newTask, id: getNextId(t), done: false }];
      return next;
    });
    setNewTask({ text: "", priority: "Medium", category: "Post", postType: "", dueDate: "", notes: "" });
    setShowAdd(false);
  };

  const filtered = tasks
    .filter((t) => filter === "All" ? true : filter === "Done" ? t.done : !t.done)
    .filter((t) => catFilter === "All" ? true : t.category === catFilter)
    .sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      const po = { High: 0, Medium: 1, Low: 2 };
      return po[a.priority] - po[b.priority];
    });

  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="todo-page">
      <div className="view-header">
        <div>
          <h1>To Do</h1>
          <p className="view-subtitle">Track your tasks and stay on top of content deadlines</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd((s) => !s)}>
          + Add Task
        </button>
      </div>

      <div className="todo-progress-wrap">
        <div className="todo-progress-bar">
          <div className="todo-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="todo-progress-label">{doneCount} of {tasks.length} tasks complete — {pct}%</span>
      </div>

      {showAdd && (
        <div className="todo-add-form">
          <input
            className="todo-edit-input"
            value={newTask.text}
            onChange={(e) => setNewTask({ ...newTask, text: e.target.value })}
            placeholder="What needs to be done?"
            autoFocus
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <div className="todo-edit-row">
            <select className="todo-edit-select" value={newTask.priority} onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
            <select className="todo-edit-select" value={newTask.category} onChange={(e) => setNewTask({ ...newTask, category: e.target.value, postType: "" })}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input
              type="date"
              className="todo-edit-select"
              value={newTask.dueDate}
              onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
            />
          </div>
          {newTask.category === "Post" && (
            <PostTypeSelector value={newTask.postType} onChange={(v) => setNewTask({ ...newTask, postType: v })} />
          )}
          <textarea
            className="todo-edit-notes"
            value={newTask.notes}
            onChange={(e) => setNewTask({ ...newTask, notes: e.target.value })}
            placeholder="Notes (optional)..."
            rows={2}
          />
          <div className="todo-edit-btns">
            <button className="btn btn-primary btn-sm" onClick={addTask}>Add Task</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="todo-filters">
        <div className="todo-filter-group">
          {["All", "Active", "Done"].map((f) => (
            <button key={f} className={`todo-filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="todo-filter-group">
          {["All", ...CATEGORIES].map((c) => (
            <button key={c} className={`todo-filter-btn ${catFilter === c ? "active" : ""}`} onClick={() => setCatFilter(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="todo-list">
        {filtered.length === 0 && (
          <div className="todo-empty">No tasks here — you're all good 🎉</div>
        )}
        {filtered.map((task) => (
          <TaskRow key={task.id} task={task} onToggle={toggle} onDelete={deleteTask} onUpdate={updateTask} />
        ))}
      </div>
    </div>
  );
}
