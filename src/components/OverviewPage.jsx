import { useState, useRef } from "react";
import ContentModal from "./ContentModal";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const TYPE_COLORS = {
  "Blog Post": "#6366f1", "Social Media": "#ec4899", "Video": "#ef4444",
  "Newsletter": "#f59e0b", "Infographic": "#10b981", "Podcast": "#8b5cf6",
};

const PLATFORM_COLORS = {
  instagram: "#E1306C", tiktok: "#010101", facebook: "#1877F2", linkedin: "#0A66C2",
};

const PLATFORM_LABELS = {
  instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", linkedin: "LinkedIn",
};

const STATUSES = [
  { value: "draft", label: "Draft", color: "#94a3b8" },
  { value: "awaiting_approval", label: "Awaiting Approval", color: "#f59e0b" },
  { value: "scheduled", label: "Scheduled", color: "#10b981" },
  { value: "posted", label: "Posted", color: "#6366f1" },
];

const InstagramIcon = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" fill="none" width={size} height={size}>
    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
  </svg>
);
const TikTokIcon = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);
const FacebookIcon = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.883v2.27h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
  </svg>
);
const LinkedInIcon = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 23.997 23.227 23.997 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const PLATFORM_ICONS = { instagram: InstagramIcon, tiktok: TikTokIcon, facebook: FacebookIcon, linkedin: LinkedInIcon };

// ── Image drop zone for the create-post modal ──
function ImageDropZone({ images, setImages }) {
  const [over, setOver] = useState(false);
  const inputRef = useRef();

  const addFiles = (files) => {
    const valid = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const newImgs = valid.map((f) => ({ id: Date.now() + Math.random(), url: URL.createObjectURL(f), name: f.name }));
    setImages((prev) => [...prev, ...newImgs]);
  };

  return (
    <div>
      <div
        className={`cp-drop ${over ? "cp-drop-over" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files); }}
      >
        <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={(e) => addFiles(e.target.files)} />
        {over ? "Drop it!" : "Drag & drop images, or click to browse"}
      </div>
      {images.length > 0 && (
        <div className="cp-img-previews">
          {images.map((img) => (
            <div key={img.id} className="cp-img-thumb-wrap">
              <img src={img.url} alt={img.name} className="cp-img-thumb" />
              <button className="cp-img-remove" onClick={() => setImages((p) => p.filter((i) => i.id !== img.id))}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Day modal: shows existing posts + create-post form ──
function DayModal({ dateStr, socialPostsOnDay, onClose, onCreatePost }) {
  const label = new Date(dateStr + "T12:00:00").toLocaleDateString("en-NZ", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });

  const [creating, setCreating] = useState(false);
  const [platform, setPlatform] = useState("instagram");
  const [status, setStatus] = useState("draft");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [time, setTime] = useState("");
  const [images, setImages] = useState([]);

  const handleSave = () => {
    if (!title.trim()) return;
    onCreatePost(platform, {
      id: Date.now(),
      title: title.trim(),
      caption: caption.trim(),
      type: "Social Media",
      status,
      scheduledDate: status === "scheduled" ? dateStr : undefined,
      scheduledTime: time || undefined,
      images,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal day-detail-modal" style={{ width: 560 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{label}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body" style={{ gap: 16 }}>
          {/* Existing posts */}
          {socialPostsOnDay.length > 0 && socialPostsOnDay.map(({ platform: p, post }) => {
            const Icon = PLATFORM_ICONS[p];
            const color = PLATFORM_COLORS[p];
            return (
              <div key={`${p}-${post.id}`} className="day-post-card" style={{ borderLeft: `3px solid ${color}` }}>
                <div className="day-post-platform" style={{ color }}>
                  <Icon /> {PLATFORM_LABELS[p]}
                  {post.scheduledTime && <span className="day-post-time">· {post.scheduledTime}</span>}
                  <span className="day-post-type" style={{ background: `${color}18`, color }}>{post.type}</span>
                </div>
                <div className="day-post-title">{post.title || "Untitled"}</div>
                {post.caption && <div className="day-post-caption">{post.caption}</div>}
                {post.images && post.images.length > 0 ? (
                  <div className="day-post-images">
                    {post.images.map((img) => (
                      <img key={img.id} src={img.url} alt={img.name} className="day-post-img-thumb" />
                    ))}
                  </div>
                ) : (
                  <div className="day-post-no-img">No media attached yet</div>
                )}
              </div>
            );
          })}

          {/* Create post form */}
          {!creating ? (
            <button className="cp-trigger-btn" onClick={() => setCreating(true)}>
              + Create post for this date
            </button>
          ) : (
            <div className="cp-form">
              <div className="cp-form-title">New Post</div>

              {/* Platform picker */}
              <div className="cp-field">
                <label className="field-label">Platform</label>
                <div className="cp-platform-row">
                  {["instagram", "tiktok", "facebook", "linkedin"].map((p) => {
                    const Icon = PLATFORM_ICONS[p];
                    const color = PLATFORM_COLORS[p];
                    return (
                      <button
                        key={p}
                        className={`cp-platform-btn ${platform === p ? "active" : ""}`}
                        style={platform === p ? { borderColor: color, color, background: `${color}12` } : {}}
                        onClick={() => setPlatform(p)}
                      >
                        <Icon size={15} /> {PLATFORM_LABELS[p]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Status */}
              <div className="cp-field">
                <label className="field-label">Status</label>
                <div className="cp-status-row">
                  {STATUSES.map((s) => (
                    <button
                      key={s.value}
                      className={`cp-status-btn ${status === s.value ? "active" : ""}`}
                      style={status === s.value ? { borderColor: s.color, color: s.color, background: `${s.color}12` } : {}}
                      onClick={() => setStatus(s.value)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time (if scheduled) */}
              {status === "scheduled" && (
                <div className="cp-field">
                  <label className="field-label">Time</label>
                  <input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                </div>
              )}

              {/* Title */}
              <div className="cp-field">
                <label className="field-label">Title</label>
                <input className="field-input" placeholder="Post title…" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>

              {/* Caption */}
              <div className="cp-field">
                <label className="field-label">Caption</label>
                <textarea className="field-textarea" rows={3} placeholder="Write your caption…" value={caption} onChange={(e) => setCaption(e.target.value)} />
              </div>

              {/* Images */}
              <div className="cp-field">
                <label className="field-label">Media</label>
                <ImageDropZone images={images} setImages={setImages} />
              </div>

              <div className="cp-form-actions">
                <button className="btn btn-ghost" onClick={() => setCreating(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleSave} disabled={!title.trim()}>Save Post</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function OverviewPage({ content, setContent, socialPosts, updatePlatformPosts }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [editing, setEditing] = useState(null);
  const [dayDetail, setDayDetail] = useState(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = viewDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const dateStr = (day) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const isToday = (day) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const contentOnDay = (day) => content.filter((i) => i.dueDate === dateStr(day));

  const socialOnDay = (day) => {
    const ds = dateStr(day);
    const results = [];
    if (!socialPosts) return results;
    for (const platform of ["instagram", "tiktok", "facebook", "linkedin"]) {
      (socialPosts[platform] || [])
        .filter((p) => p.status === "scheduled" && p.scheduledDate === ds)
        .forEach((post) => results.push({ platform, post }));
    }
    return results;
  };

  const handleDayClick = (day) => {
    setDayDetail({ dateStr: dateStr(day), socialPostsOnDay: socialOnDay(day) });
  };

  const handleCreatePost = (platform, post) => {
    updatePlatformPosts(platform, (prev) => [...(prev || []), post]);
  };

  const saveContent = (form) => {
    setContent((c) => c.map((i) => (i.id === form.id ? form : i)));
    setEditing(null);
  };
  const delContent = (id) => { setContent((c) => c.filter((i) => i.id !== id)); setEditing(null); };

  return (
    <div className="overview-page">
      {/* ── Calendar section ── */}
      <div className="overview-calendar-section">
        <div className="overview-cal-header">
          <div>
            <h1>Content Calendar</h1>
            <p className="view-subtitle">All scheduled posts — click a date to view or create</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="cal-legend" style={{ margin: 0, padding: 0 }}>
              {["instagram", "tiktok", "facebook", "linkedin"].map((p) => {
                const Icon = PLATFORM_ICONS[p];
                return (
                  <span key={p} className="cal-legend-item" style={{ color: PLATFORM_COLORS[p] }}>
                    <Icon /> {PLATFORM_LABELS[p]}
                  </span>
                );
              })}
            </div>
            <div className="calendar-nav">
              <button className="btn btn-ghost" onClick={() => setViewDate(new Date(year, month - 1, 1))}>‹</button>
              <span className="month-label">{monthLabel}</span>
              <button className="btn btn-ghost" onClick={() => setViewDate(new Date(year, month + 1, 1))}>›</button>
            </div>
          </div>
        </div>

        <div className="calendar-grid overview-cal-grid">
          {DAYS.map((d) => <div key={d} className="calendar-day-header">{d}</div>)}
          {cells.map((day, i) => {
            const items = day ? contentOnDay(day) : [];
            const social = day ? socialOnDay(day) : [];
            return (
              <div
                key={i}
                className={`calendar-cell ${day ? "clickable-day" : "empty"} ${isToday(day) ? "today" : ""} ${social.length > 0 ? "has-social" : ""}`}
                onClick={() => day && handleDayClick(day)}
              >
                {day && <span className="cell-day">{day}</span>}
                <div className="cell-items">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      className="cell-item"
                      style={{ borderLeft: `3px solid ${TYPE_COLORS[item.type] || "#6b7280"}` }}
                      onClick={(e) => { e.stopPropagation(); setEditing(item); }}
                    >
                      {item.title}
                    </button>
                  ))}
                  {social.map(({ platform, post }) => {
                    const Icon = PLATFORM_ICONS[platform];
                    const color = PLATFORM_COLORS[platform];
                    return (
                      <div key={`${platform}-${post.id}`} className="cell-social-chip" style={{ borderLeft: `3px solid ${color}`, color }}>
                        <span className="cell-social-icon"><Icon /></span>
                        <span className="cell-social-title">{post.title || "Untitled"}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Platform columns ── */}
      <div className="overview-kanban-section">
        <div className="overview-kanban-header">
          <span className="overview-kanban-title">Content Board</span>
        </div>
        <div className="kanban-columns overview-kanban-columns">
          {["instagram", "tiktok", "facebook", "linkedin"].map((platform) => {
            const Icon = PLATFORM_ICONS[platform];
            const color = PLATFORM_COLORS[platform];
            const label = PLATFORM_LABELS[platform];
            const posts = (socialPosts?.[platform] || []);
            const drafts = posts.filter((p) => p.status === "draft");
            const scheduled = posts.filter((p) => p.status === "scheduled");
            const awaiting = posts.filter((p) => p.status === "awaiting_approval");
            const posted = posts.filter((p) => p.status === "posted");
            return (
              <div key={platform} className="kanban-column platform-column">
                <div className="column-header">
                  <div className="column-title" style={{ color }}>
                    <Icon size={16} />
                    <span style={{ color: "var(--text)" }}>{label}</span>
                  </div>
                  <span className="column-count">{posts.length}</span>
                </div>
                <div className="column-cards">
                  {posts.length === 0 && <div className="column-empty">No posts yet</div>}
                  {[...drafts, ...awaiting, ...scheduled, ...posted].map((post) => {
                    const statusInfo = STATUSES.find((s) => s.value === post.status) || STATUSES[0];
                    return (
                      <div key={post.id} className="platform-post-card">
                        <div className="platform-post-status" style={{ background: statusInfo.color }} />
                        <div className="platform-post-body">
                          <div className="platform-post-title">{post.title || "Untitled"}</div>
                          <div className="platform-post-meta">
                            <span className="platform-post-type" style={{ color, background: `${color}15` }}>{post.type}</span>
                            <span className="platform-post-badge" style={{ color: statusInfo.color, background: `${statusInfo.color}15` }}>
                              {statusInfo.label}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {editing && (
        <ContentModal item={editing} onClose={() => setEditing(null)} onSave={saveContent} onDelete={delContent} />
      )}
      {dayDetail && (
        <DayModal
          dateStr={dayDetail.dateStr}
          socialPostsOnDay={dayDetail.socialPostsOnDay}
          onClose={() => setDayDetail(null)}
          onCreatePost={handleCreatePost}
        />
      )}
    </div>
  );
}
