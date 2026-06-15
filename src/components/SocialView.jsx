import { useState, useRef } from "react";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.883v2.27h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const PLATFORM_ICONS = { instagram: InstagramIcon, tiktok: TikTokIcon, facebook: FacebookIcon, linkedin: LinkedInIcon };

const PLATFORM_CONFIG = {
  instagram: { label: "Instagram", color: "#E1306C", bg: "rgba(225,48,108,0.12)", types: ["Reel", "Carousel", "Story", "Post"] },
  tiktok:    { label: "TikTok",    color: "#010101", bg: "rgba(0,0,0,0.06)",       types: ["Video", "Duet", "Stitch"] },
  facebook:  { label: "Facebook",  color: "#1877F2", bg: "rgba(24,119,242,0.12)",  types: ["Post", "Reel", "Story", "Event"] },
  linkedin:  { label: "LinkedIn",  color: "#0A66C2", bg: "rgba(10,102,194,0.12)",  types: ["Post", "Article", "Poll"] },
};


function getWeekDays() {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

function ImageDropZone({ images, onImagesChange }) {
  const [draggingOver, setDraggingOver] = useState(false);
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    setDraggingOver(false);
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
    addFiles(files);
  };

  const addFiles = (files) => {
    const newImages = files.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    onImagesChange([...images, ...newImages]);
  };

  return (
    <div className="image-drop-section">
      <div
        className={`drop-zone ${draggingOver ? "drag-active" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDraggingOver(true); }}
        onDragLeave={() => setDraggingOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: "none" }}
          onChange={(e) => addFiles(Array.from(e.target.files))}
        />
        <div className="drop-zone-icon">🖼️</div>
        <div className="drop-zone-text">
          {draggingOver ? "Drop images here" : "Drag & drop images, or click to browse"}
        </div>
        <div className="drop-zone-sub">PNG, JPG, GIF, MP4 supported</div>
      </div>
      {images.length > 0 && (
        <div className="image-previews">
          {images.map((img) => (
            <div key={img.id} className="image-preview-thumb">
              <img src={img.url} alt={img.name} />
              <button
                className="remove-image"
                onClick={(e) => { e.stopPropagation(); onImagesChange(images.filter((i) => i.id !== img.id)); }}
              >✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PostCard({ post, config, onUpdate, onDelete, onSchedule }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`post-card ${expanded ? "expanded" : ""}`}>
      <div className="post-card-header" onClick={() => setExpanded(!expanded)}>
        <div className="post-card-left">
          <div className="post-type-chip" style={{ background: config.bg, color: config.color }}>{post.type}</div>
          <span className="post-card-title">{post.title || "Untitled post"}</span>
        </div>
        <div className="post-card-actions" onClick={(e) => e.stopPropagation()}>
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
          <input
            className="field-input"
            value={post.title}
            onChange={(e) => onUpdate(post.id, "title", e.target.value)}
            placeholder="Post title..."
          />
          <label className="field-label" style={{ marginTop: 12 }}>Caption / Copy</label>
          <textarea
            className="field-textarea"
            rows={3}
            value={post.caption}
            onChange={(e) => onUpdate(post.id, "caption", e.target.value)}
            placeholder="Write your caption here..."
          />
          <label className="field-label" style={{ marginTop: 12 }}>Media</label>
          <ImageDropZone
            images={post.images}
            onImagesChange={(imgs) => onUpdate(post.id, "images", imgs)}
          />
        </div>
      )}
    </div>
  );
}

function ScheduleModal({ post, config, onConfirm, onClose }) {
  const [date, setDate] = useState(post.scheduledDate || "");
  const [time, setTime] = useState("09:00");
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
            <button
              className="btn btn-primary"
              disabled={!date}
              onClick={() => onConfirm(post.id, date, time)}
            >
              Confirm Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SocialView({ platform, posts, setPosts }) {
  const config = PLATFORM_CONFIG[platform];
  const [scheduling, setScheduling] = useState(null);
  const [brainDump, setBrainDump] = useState("");
  const PlatformIcon = PLATFORM_ICONS[platform];

  const drafts = posts.filter((p) => p.status === "draft");
  const scheduled = posts.filter((p) => p.status === "scheduled").sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));
  const weekDays = getWeekDays();

  const addDraft = () => {
    setPosts((p) => [...p, {
      id: Date.now(), title: "", caption: "", type: config.types[0],
      status: "draft", scheduledDate: "", images: [],
    }]);
  };

  const updatePost = (id, field, value) =>
    setPosts((p) => p.map((post) => post.id === id ? { ...post, [field]: value } : post));

  const deletePost = (id) => setPosts((p) => p.filter((post) => post.id !== id));

  const confirmSchedule = (id, date, time) => {
    setPosts((p) => p.map((post) => post.id === id ? { ...post, status: "scheduled", scheduledDate: date, scheduledTime: time } : post));
    setScheduling(null);
  };

  const unschedule = (id) =>
    setPosts((p) => p.map((post) => post.id === id ? { ...post, status: "draft", scheduledDate: "" } : post));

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
        <button className="btn btn-primary" onClick={addDraft}>+ New Post</button>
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
          <div className="post-list">
            {drafts.length === 0 && (
              <div className="empty-state" style={{ padding: "24px 0" }}>
                <span style={{ fontSize: 28 }}>✏️</span>
                <p>No drafts yet. Hit "+ New Post" to start.</p>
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
              />
            ))}
          </div>
        </section>

        {/* ── Week Schedule ── */}
        <section className="social-section">
          <div className="section-heading">
            <span className="section-dot" style={{ background: "#8b5cf6" }} />
            Scheduled — Next 7 Days
            <span className="section-count">{scheduled.length}</span>
          </div>
          <div className="week-grid">
            {weekDays.map((day) => {
              const dateStr = day.toISOString().split("T")[0];
              const dayPosts = scheduled.filter((p) => p.scheduledDate === dateStr);
              const isToday = dateStr === new Date().toISOString().split("T")[0];
              return (
                <div key={dateStr} className={`week-day-col ${isToday ? "today" : ""}`}>
                  <div className="week-day-header">
                    <div className="week-day-name">{day.toLocaleDateString("en-US", { weekday: "short" })}</div>
                    <div className={`week-day-num ${isToday ? "today-num" : ""}`}>{day.getDate()}</div>
                  </div>
                  <div className="week-day-posts">
                    {dayPosts.map((post) => (
                      <div key={post.id} className="week-post-chip" style={{ borderLeft: `3px solid ${config.color}` }}>
                        <div className="week-post-title">{post.title || "Untitled"}</div>
                        <div className="week-post-meta">
                          <span style={{ color: config.color, fontSize: 10 }}>{post.type}</span>
                          {post.scheduledTime && <span> · {post.scheduledTime}</span>}
                        </div>
                        <button className="week-post-unschedule" onClick={() => unschedule(post.id)} title="Move back to drafts">↩</button>
                      </div>
                    ))}
                    {dayPosts.length === 0 && <div className="week-day-empty" />}
                  </div>
                </div>
              );
            })}
          </div>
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
        <ScheduleModal
          post={scheduling}
          config={config}
          onConfirm={confirmSchedule}
          onClose={() => setScheduling(null)}
        />
      )}
    </div>
  );
}
