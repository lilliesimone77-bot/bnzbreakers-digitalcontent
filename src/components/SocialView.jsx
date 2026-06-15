import { useState, useRef } from "react";

const InstagramIcon = ({ size = 28 }) => (
  <svg viewBox="0 0 24 24" fill="none" width={size} height={size}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
  </svg>
);
const TikTokIcon = ({ size = 28 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);
const FacebookIcon = ({ size = 28 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.883v2.27h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
  </svg>
);
const LinkedInIcon = ({ size = 28 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const PLATFORM_ICONS = { instagram: InstagramIcon, tiktok: TikTokIcon, facebook: FacebookIcon, linkedin: LinkedInIcon };

const PLATFORM_CONFIG = {
  instagram: { label: "Instagram", color: "#E1306C", bg: "rgba(225,48,108,0.12)", handle: "@bnzbreakers", types: ["Carousel", "Static", "Video"] },
  tiktok:    { label: "TikTok",    color: "#010101", bg: "rgba(0,0,0,0.06)",       handle: "@bnzbreakers", types: ["Carousel", "Static", "Video"] },
  facebook:  { label: "Facebook",  color: "#1877F2", bg: "rgba(24,119,242,0.12)",  handle: "BNZ Breakers", types: ["Carousel", "Static", "Video"] },
  linkedin:  { label: "LinkedIn",  color: "#0A66C2", bg: "rgba(10,102,194,0.12)",  handle: "BNZ Breakers", types: ["Carousel", "Static", "Video"] },
};

const STATUSES = [
  { value: "draft",             label: "Draft",             color: "#94a3b8" },
  { value: "awaiting_approval", label: "Awaiting Approval", color: "#f59e0b" },
  { value: "scheduled",         label: "Scheduled",         color: "#10b981" },
  { value: "posted",            label: "Posted",            color: "#6366f1" },
];

const CAL_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// ── Image drop zone ──
function ImageDropZone({ images, onImagesChange }) {
  const [draggingOver, setDraggingOver] = useState(false);
  const inputRef = useRef();

  const addFiles = (files) => {
    const newImages = Array.from(files)
      .filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"))
      .map((file) => ({ id: Date.now() + Math.random(), name: file.name, url: URL.createObjectURL(file) }));
    onImagesChange([...images, ...newImages]);
  };

  return (
    <div className="image-drop-section">
      <div
        className={`drop-zone ${draggingOver ? "drag-active" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDraggingOver(true); }}
        onDragLeave={() => setDraggingOver(false)}
        onDrop={(e) => { e.preventDefault(); setDraggingOver(false); addFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current.click()}
      >
        <input ref={inputRef} type="file" accept="image/*,video/*" multiple style={{ display: "none" }}
          onChange={(e) => addFiles(Array.from(e.target.files))} />
        <div className="drop-zone-icon">🖼️</div>
        <div className="drop-zone-text">{draggingOver ? "Drop here" : "Drag & drop or click to browse"}</div>
        <div className="drop-zone-sub">PNG, JPG, GIF, MP4 supported</div>
      </div>
      {images.length > 0 && (
        <div className="image-previews">
          {images.map((img) => (
            <div key={img.id} className="image-preview-thumb">
              <img src={img.url} alt={img.name} />
              <button className="remove-image" onClick={(e) => { e.stopPropagation(); onImagesChange(images.filter((i) => i.id !== img.id)); }}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Feed mockup modal ──
function FeedMockupModal({ post, platform, config, onClose }) {
  const PlatformIcon = PLATFORM_ICONS[platform];
  const isInsta = platform === "instagram";
  const isTikTok = platform === "tiktok";
  const isLinkedIn = platform === "linkedin";
  const isFacebook = platform === "facebook";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="feed-mockup-wrap" onClick={(e) => e.stopPropagation()}>
        <div className="feed-mockup-header">
          <span style={{ color: config.color, display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15 }}>
            <PlatformIcon size={18} /> {config.label} Preview
          </span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="feed-mockup-phone">
          <div className="feed-mockup-screen">
            {/* Post card */}
            <div className="mockup-post-card">
              {/* Header */}
              <div className="mockup-post-head">
                <div className="mockup-avatar">
                  <PlatformIcon size={14} />
                </div>
                <div className="mockup-account-info">
                  <div className="mockup-username">{config.handle}</div>
                  {(isFacebook || isLinkedIn) && <div className="mockup-subtext">Just now · 🌐</div>}
                  {isInsta && <div className="mockup-subtext">Auckland, New Zealand</div>}
                </div>
                {isInsta && <button className="mockup-follow-btn">Follow</button>}
                <div className="mockup-more">•••</div>
              </div>

              {/* Image / media */}
              {post.images && post.images.length > 0 ? (
                <div className="mockup-media">
                  <img src={post.images[0].url} alt="Post media" className="mockup-img" />
                  {post.type === "Carousel" && post.images.length > 1 && (
                    <div className="mockup-carousel-badge">1 / {post.images.length}</div>
                  )}
                </div>
              ) : (
                <div className="mockup-media mockup-media-empty">
                  <span style={{ fontSize: 32 }}>🖼️</span>
                  <span style={{ fontSize: 12, color: "#aaa", marginTop: 6 }}>No media added</span>
                </div>
              )}

              {/* Actions */}
              {(isInsta || isTikTok) && (
                <div className="mockup-actions">
                  <div className="mockup-action-left">
                    <span className="mockup-action-icon">🤍</span>
                    <span className="mockup-action-icon">💬</span>
                    <span className="mockup-action-icon">✈️</span>
                  </div>
                  <span className="mockup-action-icon">🔖</span>
                </div>
              )}
              {(isFacebook || isLinkedIn) && (
                <div className="mockup-fb-actions">
                  <span>👍 Like</span>
                  <span>💬 Comment</span>
                  <span>↗ Share</span>
                </div>
              )}

              {/* Caption */}
              <div className="mockup-caption-wrap">
                {isInsta && <span className="mockup-likes">0 likes</span>}
                <div className="mockup-caption">
                  <span className="mockup-caption-user">{config.handle} </span>
                  {post.caption || <span style={{ color: "#aaa", fontStyle: "italic" }}>No caption yet</span>}
                </div>
                {post.type && (
                  <div className="mockup-type-tag">#{post.type.toLowerCase()}</div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="feed-mockup-meta">
          <strong>{post.title || "Untitled"}</strong>
          {post.scheduledDate && <span>Scheduled for {new Date(post.scheduledDate + "T12:00:00").toLocaleDateString("en-NZ", { day: "numeric", month: "long" })} {post.scheduledTime && `at ${post.scheduledTime}`}</span>}
        </div>
      </div>
    </div>
  );
}

// ── Inline new post form inside drafts section ──
function NewPostForm({ config, onSave, onCancel }) {
  const [type, setType]       = useState(config.types[0]);
  const [title, setTitle]     = useState("");
  const [caption, setCaption] = useState("");
  const [images, setImages]   = useState([]);
  const [status, setStatus]   = useState("draft");
  const [date, setDate]       = useState("");
  const [time, setTime]       = useState("");

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({ id: Date.now(), type, title: title.trim(), caption: caption.trim(), images, status, scheduledDate: date, scheduledTime: time });
  };

  return (
    <div className="new-post-form">
      {/* Post type */}
      <div className="npf-type-row">
        {config.types.map((t) => (
          <button
            key={t}
            className={`npf-type-btn ${type === t ? "active" : ""}`}
            style={type === t ? { borderColor: config.color, color: config.color, background: `${config.color}12` } : {}}
            onClick={() => setType(t)}
          >
            {t === "Carousel" && "🗂 "}
            {t === "Static" && "🖼 "}
            {t === "Video" && "🎬 "}
            {t}
          </button>
        ))}
      </div>

      <div className="npf-field">
        <label className="field-label">Title</label>
        <input
          className="field-input"
          placeholder="Post title…"
          value={title}
          autoFocus
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="npf-field">
        <label className="field-label">Caption</label>
        <textarea
          className="field-textarea"
          rows={3}
          placeholder="Write your caption…"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
      </div>

      <div className="npf-field">
        <label className="field-label">Media</label>
        <ImageDropZone images={images} onImagesChange={setImages} />
      </div>

      <div className="npf-schedule-row">
        <div className="npf-field" style={{ flex: 1 }}>
          <label className="field-label">Status</label>
          <select className="field-input" value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div className="npf-field" style={{ flex: 1 }}>
          <label className="field-label">Schedule Date</label>
          <input className="field-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="npf-field" style={{ flex: 1 }}>
          <label className="field-label">Time</label>
          <input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
      </div>

      <div className="npf-actions">
        <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button className="btn btn-primary" disabled={!title.trim()} onClick={handleSave}>Save Post</button>
      </div>
    </div>
  );
}

// ── Post card (drafts list) ──
function PostCard({ post, config, onUpdate, onDelete, onSchedule, onPreview }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={`post-card ${expanded ? "expanded" : ""}`}>
      <div className="post-card-header" onClick={() => setExpanded(!expanded)}>
        <div className="post-card-left">
          <div className="post-type-chip" style={{ background: config.bg, color: config.color }}>{post.type}</div>
          <span className="post-card-title">{post.title || "Untitled post"}</span>
        </div>
        <div className="post-card-actions" onClick={(e) => e.stopPropagation()}>
          <button className="btn btn-sm" style={{ background: "rgba(99,102,241,0.12)", color: "#6366f1" }} onClick={() => onPreview(post)}>Preview</button>
          {post.status === "draft" && (
            <button className="btn btn-sm" style={{ background: "rgba(139,92,246,0.15)", color: "#8b5cf6" }} onClick={() => onSchedule(post)}>
              Schedule →
            </button>
          )}
          <button className="btn btn-sm btn-ghost" onClick={() => onDelete(post.id)}>✕</button>
          <span className="expand-arrow">{expanded ? "▲" : "▼"}</span>
        </div>
      </div>
      {expanded && (
        <div className="post-card-body">
          <label className="field-label">Post Title</label>
          <input className="field-input" value={post.title} onChange={(e) => onUpdate(post.id, "title", e.target.value)} placeholder="Post title..." />
          <label className="field-label" style={{ marginTop: 12 }}>Caption / Copy</label>
          <textarea className="field-textarea" rows={3} value={post.caption} onChange={(e) => onUpdate(post.id, "caption", e.target.value)} placeholder="Write your caption here..." />
          <label className="field-label" style={{ marginTop: 12 }}>Media</label>
          <ImageDropZone images={post.images} onImagesChange={(imgs) => onUpdate(post.id, "images", imgs)} />
        </div>
      )}
    </div>
  );
}

// ── Schedule modal ──
function ScheduleModal({ post, config, onConfirm, onClose }) {
  const [date, setDate] = useState(post.scheduledDate || "");
  const [time, setTime] = useState(post.scheduledTime || "09:00");
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: 380 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Schedule Post</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="schedule-preview-title">{post.title}</div>
          <label className="field-label">Date</label>
          <input className="field-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <label className="field-label" style={{ marginTop: 12 }}>Time</label>
          <input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <div className="modal-footer">
          <div />
          <div className="modal-footer-right">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={!date} onClick={() => onConfirm(post.id, date, time)}>Confirm Schedule</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Platform calendar ──
function PlatformCalendar({ posts, config, platform, onCreatePost, onPreviewPost }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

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

  const postsOnDay = (day) =>
    posts.filter((p) => p.status === "scheduled" && p.scheduledDate === dateStr(day));

  const [createDate, setCreateDate] = useState(null);

  return (
    <div className="sv-cal-wrap">
      <div className="sv-cal-nav">
        <button className="btn btn-ghost btn-sm" onClick={() => setViewDate(new Date(year, month - 1, 1))}>‹</button>
        <span className="month-label">{monthLabel}</span>
        <button className="btn btn-ghost btn-sm" onClick={() => setViewDate(new Date(year, month + 1, 1))}>›</button>
      </div>
      <div className="sv-cal-grid">
        {CAL_DAYS.map((d) => <div key={d} className="sv-cal-day-header">{d}</div>)}
        {cells.map((day, i) => {
          const dayPosts = day ? postsOnDay(day) : [];
          return (
            <div
              key={i}
              className={`sv-cal-cell ${day ? "sv-cal-clickable" : "sv-cal-empty"} ${isToday(day) ? "sv-cal-today" : ""}`}
              onClick={() => day && !dayPosts.length && setCreateDate(dateStr(day))}
            >
              {day && <span className="sv-cal-num">{day}</span>}
              <div className="sv-cal-chips">
                {dayPosts.map((p) => (
                  <div
                    key={p.id}
                    className="sv-cal-chip sv-cal-chip-clickable"
                    style={{ background: `${config.color}18`, color: config.color }}
                    onClick={(e) => { e.stopPropagation(); onPreviewPost(p); }}
                  >
                    {p.title || "Untitled"}
                  </div>
                ))}
                {day && !dayPosts.length && (
                  <div className="sv-cal-add-hint">+</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {createDate && (
        <CalendarCreateModal
          dateStr={createDate}
          config={config}
          platform={platform}
          onClose={() => setCreateDate(null)}
          onSave={(post) => { onCreatePost(post); setCreateDate(null); }}
        />
      )}
    </div>
  );
}

// ── Calendar date create modal ──
function CalendarCreateModal({ dateStr, config, platform, onClose, onSave }) {
  const label = new Date(dateStr + "T12:00:00").toLocaleDateString("en-NZ", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
  const PlatformIcon = PLATFORM_ICONS[platform];

  const [type, setType]       = useState(config.types[0]);
  const [title, setTitle]     = useState("");
  const [caption, setCaption] = useState("");
  const [images, setImages]   = useState([]);
  const [status, setStatus]   = useState("scheduled");
  const [time, setTime]       = useState("09:00");

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({ id: Date.now(), type, title: title.trim(), caption: caption.trim(), images, status, scheduledDate: dateStr, scheduledTime: time });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: 500 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: config.color, display: "flex" }}><PlatformIcon size={18} /></span>
            <h2>{label}</h2>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="npf-type-row">
            {config.types.map((t) => (
              <button
                key={t}
                className={`npf-type-btn ${type === t ? "active" : ""}`}
                style={type === t ? { borderColor: config.color, color: config.color, background: `${config.color}12` } : {}}
                onClick={() => setType(t)}
              >
                {t === "Carousel" && "🗂 "}{t === "Static" && "🖼 "}{t === "Video" && "🎬 "}{t}
              </button>
            ))}
          </div>
          <label className="field-label" style={{ marginTop: 12 }}>Title</label>
          <input className="field-input" placeholder="Post title…" value={title} autoFocus onChange={(e) => setTitle(e.target.value)} />
          <label className="field-label" style={{ marginTop: 12 }}>Caption</label>
          <textarea className="field-textarea" rows={3} placeholder="Write your caption…" value={caption} onChange={(e) => setCaption(e.target.value)} />
          <label className="field-label" style={{ marginTop: 12 }}>Media</label>
          <ImageDropZone images={images} onImagesChange={setImages} />
          <label className="field-label" style={{ marginTop: 12 }}>Time</label>
          <input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <div className="modal-footer">
          <div />
          <div className="modal-footer-right">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={!title.trim()} onClick={handleSave}>Save Post</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main view ──
export default function SocialView({ platform, posts, setPosts }) {
  const config = PLATFORM_CONFIG[platform];
  const [scheduling, setScheduling] = useState(null);
  const [preview, setPreview] = useState(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [brainDump, setBrainDump] = useState("");
  const PlatformIcon = PLATFORM_ICONS[platform];

  const drafts = posts.filter((p) => p.status === "draft");
  const scheduled = posts.filter((p) => p.status === "scheduled").sort((a, b) => (a.scheduledDate || "").localeCompare(b.scheduledDate || ""));

  const saveNewPost = (post) => {
    setPosts((p) => [...p, post]);
    setShowNewForm(false);
  };

  const updatePost = (id, field, value) =>
    setPosts((p) => p.map((post) => post.id === id ? { ...post, [field]: value } : post));

  const deletePost = (id) => setPosts((p) => p.filter((post) => post.id !== id));

  const confirmSchedule = (id, date, time) => {
    setPosts((p) => p.map((post) => post.id === id ? { ...post, status: "scheduled", scheduledDate: date, scheduledTime: time } : post));
    setScheduling(null);
  };

  return (
    <div className="social-view">
      <div className="view-header">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div className="social-platform-icon" style={{ background: config.bg, color: config.color, border: `1.5px solid ${config.color}33` }}>
            <PlatformIcon />
          </div>
          <div>
            <h1>{config.label}</h1>
            <p className="view-subtitle">{drafts.length} drafts · {scheduled.length} scheduled</p>
          </div>
        </div>
      </div>

      <div className="brain-dump-section">
        <div className="brain-dump-label">Brain Dump</div>
        <textarea
          className="brain-dump-area"
          placeholder={`Jot down raw ideas for ${config.label} — no filter, just think out loud...`}
          value={brainDump}
          onChange={(e) => setBrainDump(e.target.value)}
        />
      </div>

      <div className="social-sections">
        {/* ── Drafts ── */}
        <section className="social-section">
          <div className="section-heading">
            <span className="section-dot" style={{ background: "#f59e0b" }} />
            Drafts
            <span className="section-count">{drafts.length}</span>
          </div>

          {/* Inline new post form / button */}
          {showNewForm ? (
            <NewPostForm config={config} onSave={saveNewPost} onCancel={() => setShowNewForm(false)} />
          ) : (
            <button
              className="new-post-inline-btn"
              style={{ borderColor: config.color, color: config.color }}
              onClick={() => setShowNewForm(true)}
            >
              <span className="npib-plus">+</span> New {config.label} Post
            </button>
          )}

          <div className="post-list" style={{ marginTop: 12 }}>
            {drafts.length === 0 && !showNewForm && (
              <div className="empty-state" style={{ padding: "16px 0" }}>
                <span style={{ fontSize: 24 }}>✏️</span>
                <p>No drafts yet — click the button above to start.</p>
              </div>
            )}
            {drafts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                config={config}
                onUpdate={updatePost}
                onDelete={deletePost}
                onSchedule={setScheduling}
                onPreview={setPreview}
              />
            ))}
          </div>
        </section>

        {/* ── Calendar ── */}
        <section className="social-section">
          <div className="section-heading">
            <span className="section-dot" style={{ background: "#8b5cf6" }} />
            Scheduled
            <span className="section-count">{scheduled.length}</span>
          </div>
          <PlatformCalendar
            posts={posts}
            config={config}
            platform={platform}
            onCreatePost={(post) => setPosts((p) => [...p, post])}
            onPreviewPost={setPreview}
          />
        </section>

        {/* ── Analytics ── */}
        <section className="social-section">
          <div className="section-heading">
            <span className="section-dot" style={{ background: "#10b981" }} />
            Analytics
          </div>
          <div className="analytics-grid">
            {["Impressions", "Reach", "Engagement Rate", "Link Clicks", "Followers Gained", "Top Post"].map((metric) => (
              <div className="analytics-card" key={metric}>
                <div className="analytics-label">{metric}</div>
                <div className="analytics-empty">—</div>
                <div className="analytics-sub">No data yet</div>
              </div>
            ))}
          </div>
          <div className="analytics-chart-placeholder">
            <div className="analytics-chart-label">Performance over time</div>
            <div className="analytics-chart-empty">
              <span>📊</span>
              <p>Connect your {config.label} account to see analytics</p>
            </div>
          </div>
        </section>
      </div>

      {scheduling && (
        <ScheduleModal post={scheduling} config={config} onConfirm={confirmSchedule} onClose={() => setScheduling(null)} />
      )}
      {preview && (
        <FeedMockupModal post={preview} platform={platform} config={config} onClose={() => setPreview(null)} />
      )}
    </div>
  );
}
