import { useState, useRef } from "react";
import ContentModal from "./ContentModal";
import bnzLogo from "../assets/bnz-breakers-logo.png";
import teamBanner from "../assets/content-ops-banner.jpg";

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

/* ─── Feed mockup (same style as SocialView) ─── */
const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const CommentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);
const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);
const BookmarkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
  </svg>
);

const PLATFORM_HANDLES = { instagram: "breakersnz", tiktok: "breakersnz", facebook: "BNZ Breakers", linkedin: "BNZ Breakers" };

function FeedMockupModal({ post, platform, onClose }) {
  const config = { color: PLATFORM_COLORS[platform], bg: `${PLATFORM_COLORS[platform]}15`, handle: PLATFORM_HANDLES[platform] };
  const Icon = PLATFORM_ICONS[platform];
  const isInsta = platform === "instagram" || platform === "tiktok";
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const dateLabel = post.scheduledDate
    ? (() => { const d = new Date(post.scheduledDate + "T12:00"); return `${d.getDate()} ${months[d.getMonth()]}`; })()
    : new Date().getDate() + " " + months[new Date().getMonth()];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="mockup-outer" onClick={(e) => e.stopPropagation()}>
        <div className="mockup-topbar">
          <span style={{ display:"flex", alignItems:"center", gap:7, fontWeight:700, fontSize:14, color: config.color }}>
            <Icon size={16} /> {PLATFORM_LABELS[platform]} Preview
          </span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="mockup-phone-bg">
          <div className="mockup-card">
            <div className="mockup-head">
              <div className="mockup-avatar-wrap">
                <img src={bnzLogo} alt="BNZ Breakers" className="mockup-avatar-img" />
              </div>
              <div className="mockup-head-info">
                <div className="mockup-handle-row">
                  <span className="mockup-handle">{config.handle}</span>
                  {isInsta && (
                    <svg viewBox="0 0 22 22" width="13" height="13" style={{ marginLeft:3 }}>
                      <circle cx="11" cy="11" r="11" fill="#0095f6"/>
                      <path d="M7 11l3 3 5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    </svg>
                  )}
                </div>
                {post.scheduledDate && <span className="mockup-subline">{dateLabel}</span>}
              </div>
              <div className="mockup-dots">•••</div>
            </div>
            <div className="mockup-img-wrap">
              {post.images && post.images.length > 0 ? (
                <>
                  <img src={post.images[0].url} alt="Post" className="mockup-post-img" />
                  {post.type === "Carousel" && post.images.length > 1 && (
                    <div className="mockup-carousel-pill">1/{post.images.length}</div>
                  )}
                </>
              ) : (
                <div className="mockup-img-empty">
                  <svg viewBox="0 0 24 24" fill="none" width="36" height="36" stroke="#ccc" strokeWidth="1.2">
                    <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5" fill="#ccc"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                  <span>No media added</span>
                </div>
              )}
            </div>
            {isInsta && (
              <div className="mockup-actions-row">
                <div className="mockup-actions-left"><HeartIcon /><CommentIcon /><SendIcon /></div>
                <BookmarkIcon />
              </div>
            )}
            {!isInsta && (
              <div className="mockup-fb-bar">
                <span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span>
              </div>
            )}
            <div className="mockup-caption-area">
              {isInsta && <div className="mockup-likes">Liked by <strong>bnz_fan</strong> and others</div>}
              <div className="mockup-caption-text">
                <strong>{config.handle}</strong>{" "}
                {post.caption || <span style={{ color:"#aaa", fontStyle:"italic", fontWeight:400 }}>No caption yet</span>}
              </div>
              {isInsta && <div className="mockup-date-label">{dateLabel}</div>}
            </div>
          </div>
        </div>
        <div className="mockup-post-title-bar">
          <strong>{post.title || "Untitled"}</strong>
          <span className="mockup-type-pill" style={{ background: config.bg, color: config.color }}>{post.type}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Awaiting Approval board ─── */
function AwaitingApprovalBoard({ socialPosts, updatePlatformPosts }) {
  const [preview, setPreview] = useState(null); // { post, platform }
  const [scheduling, setScheduling] = useState(null); // { post, platform }
  const [schedDate, setSchedDate] = useState("");
  const [schedTime, setSchedTime] = useState("09:00");

  // collect all drafts + awaiting_approval from every platform
  const allDrafts = [];
  for (const platform of ["instagram", "tiktok", "facebook", "linkedin"]) {
    (socialPosts?.[platform] || [])
      .filter((p) => p.status === "draft" || p.status === "awaiting_approval")
      .forEach((post) => allDrafts.push({ post, platform }));
  }

  const markAwaiting = (platform, id) =>
    updatePlatformPosts(platform, (prev) =>
      prev.map((p) => p.id === id ? { ...p, status: p.status === "awaiting_approval" ? "draft" : "awaiting_approval" } : p)
    );

  const approve = () => {
    if (!schedDate || !scheduling) return;
    const { platform, post } = scheduling;
    updatePlatformPosts(platform, (prev) =>
      prev.map((p) => p.id === post.id ? { ...p, status: "scheduled", scheduledDate: schedDate, scheduledTime: schedTime } : p)
    );
    setScheduling(null);
    setSchedDate("");
  };

  return (
    <div className="overview-kanban-section">
      <div className="overview-kanban-header">
        <span className="overview-kanban-title">Awaiting Approval</span>
        <span className="section-count" style={{ fontSize:12 }}>{allDrafts.length} post{allDrafts.length !== 1 ? "s" : ""}</span>
      </div>

      {allDrafts.length === 0 ? (
        <div className="approval-empty">
          <svg viewBox="0 0 24 24" fill="none" width="32" height="32" stroke="currentColor" strokeWidth="1.2" opacity="0.25">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
          <p>No drafts waiting — all clear!</p>
        </div>
      ) : (
        <div className="approval-grid">
          {allDrafts.map(({ post, platform }) => {
            const Icon = PLATFORM_ICONS[platform];
            const color = PLATFORM_COLORS[platform];
            const isAwaiting = post.status === "awaiting_approval";
            return (
              <div key={`${platform}-${post.id}`} className={`approval-card ${isAwaiting ? "approval-card-pending" : ""}`}>
                <div className="approval-card-top">
                  <div className="approval-platform-row">
                    <span style={{ color, display:"flex", alignItems:"center" }}><Icon size={13} /></span>
                    <span className="approval-platform-label" style={{ color }}>{PLATFORM_LABELS[platform]}</span>
                    <span className="approval-type-pill" style={{ background:`${color}15`, color }}>{post.type}</span>
                  </div>
                  {isAwaiting && <span className="approval-pending-badge">Pending</span>}
                </div>

                <div className="approval-title">{post.title || "Untitled"}</div>
                {post.caption && <div className="approval-caption">{post.caption}</div>}

                {post.images && post.images.length > 0 && (
                  <div className="approval-thumb-wrap">
                    <img src={post.images[0].url} alt="" className="approval-thumb" />
                    {post.images.length > 1 && <span className="approval-thumb-count">+{post.images.length - 1}</span>}
                  </div>
                )}

                <div className="approval-actions">
                  <button className="sv-icon-btn" title="Preview" onClick={() => setPreview({ post, platform })}>
                    <svg viewBox="0 0 20 20" fill="none" width="14" height="14" stroke="currentColor" strokeWidth="1.6">
                      <path d="M1 10s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/>
                      <circle cx="10" cy="10" r="2.5"/>
                    </svg>
                    Preview
                  </button>
                  <button
                    className={`sv-action-btn ${isAwaiting ? "sv-action-amber" : ""}`}
                    onClick={() => markAwaiting(platform, post.id)}
                  >
                    {isAwaiting ? "✓ Pending" : "Send for Approval"}
                  </button>
                  {isAwaiting && (
                    <button className="sv-action-btn sv-action-green" onClick={() => { setScheduling({ post, platform }); setSchedDate(""); }}>
                      Approve →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Preview mockup */}
      {preview && (
        <FeedMockupModal post={preview.post} platform={preview.platform} onClose={() => setPreview(null)} />
      )}

      {/* Schedule/approve modal */}
      {scheduling && (
        <div className="modal-overlay" onClick={() => setScheduling(null)}>
          <div className="modal" style={{ width:360 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Approve & Schedule</h2>
              <button className="modal-close" onClick={() => setScheduling(null)}>✕</button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize:13, color:"var(--text-muted)", marginBottom:12 }}>
                "{scheduling.post.title}" will move to the {PLATFORM_LABELS[scheduling.platform]} calendar.
              </p>
              <label className="field-label">Date</label>
              <input className="field-input" type="date" value={schedDate} onChange={(e) => setSchedDate(e.target.value)} />
              <label className="field-label" style={{ marginTop:12 }}>Time</label>
              <input className="field-input" type="time" value={schedTime} onChange={(e) => setSchedTime(e.target.value)} />
            </div>
            <div className="modal-footer">
              <div/>
              <div className="modal-footer-right">
                <button className="btn btn-ghost" onClick={() => setScheduling(null)}>Cancel</button>
                <button className="btn btn-primary" disabled={!schedDate} onClick={approve}>Confirm & Schedule</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Calendar post action modal ─── */
function CalPostActionModal({ post, platform, onClose, onPreview, onMoveToDraft, onDelete }) {
  const Icon = PLATFORM_ICONS[platform];
  const color = PLATFORM_COLORS[platform];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateLabel = post.scheduledDate
    ? (() => { const d = new Date(post.scheduledDate + "T12:00"); return `${d.getDate()} ${months[d.getMonth()]}`; })()
    : "";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cal-action-modal" onClick={(e) => e.stopPropagation()}>
        {/* Post summary header */}
        <div className="cal-action-head">
          <div className="cal-action-platform" style={{ color }}>
            <Icon size={14} />
            <span>{PLATFORM_LABELS[platform]}</span>
            <span className="cal-action-type" style={{ background: `${color}15`, color }}>{post.type}</span>
          </div>
          <button className="modal-close" style={{ fontSize: 12 }} onClick={onClose}>✕</button>
        </div>

        <div className="cal-action-title">{post.title || "Untitled"}</div>
        {post.caption && <div className="cal-action-caption">{post.caption}</div>}
        {dateLabel && (
          <div className="cal-action-date">
            <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="2" width="14" height="13" rx="2"/>
              <path d="M1 6h14M5 1v2M11 1v2"/>
            </svg>
            {dateLabel}{post.scheduledTime && ` · ${post.scheduledTime}`}
          </div>
        )}

        {/* Actions */}
        <div className="cal-action-btns">
          <button className="cal-action-btn" onClick={onPreview}>
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 10s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/>
              <circle cx="10" cy="10" r="2.5"/>
            </svg>
            Preview post
          </button>
          <button className="cal-action-btn" onClick={onMoveToDraft}>
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 10h14M9 4l-6 6 6 6"/>
            </svg>
            Move back to drafts
          </button>
          <button className="cal-action-btn cal-action-btn-danger" onClick={onDelete}>
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 5h14M7 5V3h6v2M6 5l.7 12h6.6L14 5"/>
            </svg>
            Delete post
          </button>
        </div>
      </div>
    </div>
  );
}

function StatsRow({ socialPosts }) {
  const allPosts = ["instagram","tiktok","facebook","linkedin"].flatMap(p => socialPosts?.[p] || []);
  const now = new Date();
  const weekStart = new Date(now); weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  weekStart.setHours(0,0,0,0);
  const weekEnd = new Date(weekStart); weekEnd.setDate(weekStart.getDate() + 6);

  const scheduledThisWeek = allPosts.filter(p => {
    if (p.status !== "scheduled" || !p.scheduledDate) return false;
    const d = new Date(p.scheduledDate + "T12:00");
    return d >= weekStart && d <= weekEnd;
  }).length;
  const contentReady = allPosts.filter(p => p.status === "awaiting_approval").length;
  const awaitingApproval = allPosts.filter(p => p.status === "awaiting_approval").length;
  const postedThisWeek = allPosts.filter(p => {
    if (p.status !== "posted" || !p.scheduledDate) return false;
    const d = new Date(p.scheduledDate + "T12:00");
    return d >= weekStart && d <= weekEnd;
  }).length;

  const stats = [
    {
      value: scheduledThisWeek,
      label: "SCHEDULED\nTHIS WEEK",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
          <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" strokeLinecap="round" strokeWidth="2.2"/>
        </svg>
      ),
    },
    {
      value: contentReady,
      label: "CONTENT\nREADY",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      value: awaitingApproval,
      label: "AWAITING\nAPPROVAL",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      value: postedThisWeek,
      label: "POSTED\nTHIS WEEK",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.8">
          <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="cop-stats-row">
      {stats.map((s, i) => (
        <div key={i} className="cop-stat-card">
          <div className="cop-stat-icon">{s.icon}</div>
          <div className="cop-stat-value">{s.value}</div>
          <div className="cop-stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function UpcomingPosts({ socialPosts }) {
  const today = new Date().toISOString().split("T")[0];
  const upcoming = ["instagram","tiktok","facebook","linkedin"].flatMap(p =>
    (socialPosts?.[p] || [])
      .filter(post => post.status === "scheduled" && post.scheduledDate >= today)
      .map(post => ({ ...post, _platform: p }))
  ).sort((a, b) =>
    (a.scheduledDate + (a.scheduledTime||"00:00")).localeCompare(b.scheduledDate + (b.scheduledTime||"00:00"))
  ).slice(0, 3);

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const fmtDate = (ds) => {
    const d = new Date(ds + "T12:00");
    return `${d.toLocaleDateString("en-NZ",{weekday:"short"})}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };
  const platformLabel = { instagram:"Instagram", tiktok:"TikTok", facebook:"Facebook", linkedin:"LinkedIn" };
  const platformColor = { instagram:"#E1306C", tiktok:"#fe2c55", facebook:"#1877F2", linkedin:"#0A66C2" };
  const platformLogos = { instagram: "instagram-logo.png", tiktok: "tiktok-logo.png", facebook: "facebook-logo.png", linkedin: "linkedin-logo.png" };

  return (
    <div className="cop-upcoming-row">
      <div className="cop-upcoming-label">UPCOMING POSTS</div>
      <div className="cop-upcoming-cards">
        {upcoming.length === 0 && (
          <div className="cop-upcoming-empty">No upcoming scheduled posts</div>
        )}
        {upcoming.map((post, i) => (
          <div key={`${post._platform}-${post.id}`} className="cop-upcoming-card">
            <div className="cop-upcoming-card-top">
              {post.images && post.images.length > 0 ? (
                <img src={post.images[0].url} alt="" className="cop-upcoming-thumb" />
              ) : (
                <div className="cop-upcoming-thumb cop-upcoming-thumb-empty">
                  <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="#d1d5db" strokeWidth="1.2">
                    <rect x="3" y="3" width="18" height="18" rx="3"/>
                    <circle cx="8.5" cy="8.5" r="1.5" fill="#d1d5db"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                </div>
              )}
              <div className="cop-upcoming-info">
                <div className="cop-upcoming-platform" style={{ color: platformColor[post._platform] }}>
                  {platformLabel[post._platform]} · {post.type}
                </div>
                <div className="cop-upcoming-title">{post.title || "Untitled"}</div>
                {post.scheduledDate && (
                  <div className="cop-upcoming-date">
                    <svg viewBox="0 0 14 14" fill="none" width="11" height="11" stroke="#9ca3af" strokeWidth="1.3">
                      <rect x="1" y="2" width="12" height="11" rx="2"/><path d="M1 5.5h12M4 1v2M10 1v2"/>
                    </svg>
                    {fmtDate(post.scheduledDate)}
                    {post.scheduledTime && <span> · {post.scheduledTime}</span>}
                  </div>
                )}
              </div>
            </div>
            {post.caption && <div className="cop-upcoming-caption">{post.caption}</div>}
            <div className="cop-upcoming-badge">
              <svg viewBox="0 0 14 14" fill="none" width="11" height="11">
                <circle cx="7" cy="7" r="6" fill="#10b981"/>
                <path d="M4.5 7l2 2 3.5-3.5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Scheduled
            </div>
          </div>
        ))}
        {/* empty placeholders so row always has 3 slots */}
        {Array.from({ length: Math.max(0, 3 - upcoming.length) }).map((_, i) => (
          <div key={`empty-${i}`} className="cop-upcoming-card cop-upcoming-card-empty">
            <div className="cop-upcoming-empty-inner">No post scheduled</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContentPipeline({ socialPosts }) {
  const allPosts = ["instagram","tiktok","facebook","linkedin"].flatMap(p => socialPosts?.[p] || []);
  const stages = [
    { label: "IDEAS", icon: <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.6"><path d="M9 21h6M10 17h4"/><path d="M12 3a7 7 0 0 1 4 12.7V17H8v-1.3A7 7 0 0 1 12 3z"/></svg>, count: allPosts.filter(p => p.status === "draft").length },
    { label: "APPROVAL", icon: <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3" strokeLinecap="round"/></svg>, count: allPosts.filter(p => p.status === "awaiting_approval").length },
    { label: "SCHEDULED", icon: <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>, count: allPosts.filter(p => p.status === "scheduled").length },
    { label: "PUBLISHED", icon: <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.6"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>, count: allPosts.filter(p => p.status === "posted").length },
  ];
  const activeIdx = stages.findIndex(s => s.count > 0);
  return (
    <div className="cop-pipeline">
      <div className="cop-pipeline-title">CONTENT PIPELINE</div>
      <div className="cop-pipeline-stages">
        {stages.map((s, i) => (
          <div key={s.label} className="cop-pipeline-stage-wrap">
            <div className={`cop-pipeline-stage ${i === activeIdx ? "cop-pipeline-active" : ""}`}>
              <div className="cop-pipeline-icon">{s.icon}</div>
              <div className="cop-pipeline-label">{s.label}</div>
              <div className="cop-pipeline-count">{s.count}</div>
            </div>
            {i < stages.length - 1 && (
              <div className="cop-pipeline-arrow">
                <svg viewBox="0 0 24 6" width="32" height="10" fill="none"><path d="M0 3h20M16 0l4 3-4 3" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialSnapshot({ socialPosts }) {
  const platforms = [
    { key: "instagram", label: "Instagram", color: "#E1306C" },
    { key: "tiktok",    label: "TikTok",    color: "#fe2c55" },
    { key: "facebook",  label: "Facebook",  color: "#1877F2" },
    { key: "linkedin",  label: "LinkedIn",  color: "#0A66C2" },
  ];
  return (
    <div className="cop-snapshot">
      <div className="cop-snapshot-head">
        <span className="cop-pipeline-title">SOCIAL PERFORMANCE SNAPSHOT</span>
        <span className="cop-snapshot-period">Last 30 days</span>
      </div>
      <div className="cop-snapshot-table">
        <div className="cop-snapshot-row cop-snapshot-header">
          <span>Platform</span><span>Scheduled</span><span>Drafts</span><span>Total Posts</span>
        </div>
        {platforms.map(({ key, label, color }) => {
          const posts = socialPosts?.[key] || [];
          const Icon = PLATFORM_ICONS[key];
          return (
            <div key={key} className="cop-snapshot-row">
              <span className="cop-snapshot-platform" style={{ color }}>
                <Icon size={13} /> {label}
              </span>
              <span>{posts.filter(p => p.status === "scheduled").length}</span>
              <span>{posts.filter(p => p.status === "draft" || p.status === "awaiting_approval").length}</span>
              <span>{posts.length}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function NextPostCard({ socialPosts }) {
  const today = new Date().toISOString().split("T")[0];
  const upcoming = ["instagram","tiktok","facebook","linkedin"].flatMap(p =>
    (socialPosts?.[p] || [])
      .filter(post => post.status === "scheduled" && post.scheduledDate >= today)
      .map(post => ({ ...post, _platform: p }))
  ).sort((a, b) => (a.scheduledDate + (a.scheduledTime||"00:00")).localeCompare(b.scheduledDate + (b.scheduledTime||"00:00")));

  const next = upcoming[0] || null;

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const fmtDate = (ds) => {
    const d = new Date(ds + "T12:00");
    return `${d.toLocaleDateString("en-NZ",{weekday:"short"})}, ${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  };

  const platformLabel = { instagram:"Instagram", tiktok:"TikTok", facebook:"Facebook", linkedin:"LinkedIn" };
  const platformColor = { instagram:"#E1306C", tiktok:"#fe2c55", facebook:"#1877F2", linkedin:"#0A66C2" };

  return (
    <div className="cop-next-post">
      <div className="cop-section-label">NEXT POST</div>
      {!next ? (
        <div className="cop-next-empty">No upcoming scheduled posts</div>
      ) : (
        <div className="cop-next-inner">
          {next.images && next.images.length > 0 ? (
            <img src={next.images[0].url} alt="" className="cop-next-thumb" />
          ) : (
            <div className="cop-next-thumb cop-next-thumb-empty">
              <svg viewBox="0 0 24 24" fill="none" width="28" height="28" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2">
                <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5" fill="rgba(255,255,255,0.3)"/><polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
          )}
          <div className="cop-next-info">
            <div className="cop-next-platform" style={{ color: platformColor[next._platform] }}>
              {platformLabel[next._platform].toUpperCase()} · {next.type?.toUpperCase()}
            </div>
            <div className="cop-next-title">{next.title || "Untitled"}</div>
            {next.scheduledDate && (
              <div className="cop-next-meta">
                <span>
                  <svg viewBox="0 0 16 16" fill="none" width="11" height="11" stroke="currentColor" strokeWidth="1.4">
                    <rect x="1" y="2" width="14" height="13" rx="2"/><path d="M1 6h14M4.5 1v2M11.5 1v2"/>
                  </svg>
                  {fmtDate(next.scheduledDate)}
                </span>
                {next.scheduledTime && (
                  <span>
                    <svg viewBox="0 0 16 16" fill="none" width="11" height="11" stroke="currentColor" strokeWidth="1.4">
                      <circle cx="8" cy="8" r="6.5"/><path d="M8 4.5V8l2.5 2" strokeLinecap="round"/>
                    </svg>
                    {next.scheduledTime} NZT
                  </span>
                )}
              </div>
            )}
            <div className="cop-next-ready">
              <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                <circle cx="8" cy="8" r="7" fill="#10b981"/><path d="M5 8l2.5 2.5 4-4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              READY TO PUBLISH
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ContentHeatMap({ socialPosts }) {
  const dayNames = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
  const counts = [0,0,0,0,0,0,0];
  ["instagram","tiktok","facebook","linkedin"].forEach(p => {
    (socialPosts?.[p] || []).filter(post => post.status === "scheduled" && post.scheduledDate).forEach(post => {
      const d = new Date(post.scheduledDate + "T12:00");
      const day = (d.getDay() + 6) % 7;
      counts[day]++;
    });
  });
  const max = Math.max(...counts, 1);

  return (
    <div className="cop-heatmap">
      <div className="cop-section-label">CONTENT HEAT MAP</div>
      <div className="cop-heatmap-bars">
        {counts.map((count, i) => (
          <div key={i} className="cop-heatmap-col">
            {count > 0 && <div className="cop-heatmap-count">{count}</div>}
            <div className="cop-heatmap-bar-wrap">
              <div
                className="cop-heatmap-bar"
                style={{ height: `${Math.max((count / max) * 80, count > 0 ? 12 : 4)}px` }}
              />
            </div>
            <div className="cop-heatmap-day">{dayNames[i]}</div>
          </div>
        ))}
      </div>
      <div className="cop-heatmap-sub">Posts Scheduled</div>
    </div>
  );
}

export default function OverviewPage({ content, setContent, socialPosts, updatePlatformPosts }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [editing, setEditing] = useState(null);
  const [dayDetail, setDayDetail] = useState(null);
  const [calPostAction, setCalPostAction] = useState(null); // { post, platform }
  const [calPreview, setCalPreview] = useState(null); // { post, platform }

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
    <div className="overview-page cop-dark">
      {/* ── Banner fading into dark bg ── */}
      <div className="cop-banner">
        <img src={teamBanner} alt="BNZ Breakers" className="cop-banner-img" />
        <div className="cop-banner-overlay">
          <div className="cop-banner-text">
            <div className="cop-banner-title">CONTENT OPERATIONS</div>
            <div className="cop-banner-sub">NBL27 Digital Publishing Schedule</div>
          </div>
        </div>
        <div className="cop-banner-fade" />
      </div>

      {/* ── 4 stat boxes full-width row ── */}
      <div className="cop-stats-full">
        <StatsRow socialPosts={socialPosts} />
      </div>

      {/* ── Upcoming posts ── */}
      <UpcomingPosts socialPosts={socialPosts} />

      {/* ── Pipeline + Next Post ── */}
      <div className="cop-two-col">
        <ContentPipeline socialPosts={socialPosts} />
        <NextPostCard socialPosts={socialPosts} />
      </div>

      {/* ── Calendar + right panel ── */}
      <div className="cop-two-col cop-cal-row">
        {/* Calendar */}
        <div className="cop-cal-panel">
          <div className="cop-panel-head">
            <div>
              <div className="cop-pipeline-title">SEASON CONTENT CALENDAR</div>
              <div className="cop-cal-legend">
                {["instagram","tiktok","facebook","linkedin"].map(p => {
                  const Icon = PLATFORM_ICONS[p];
                  return (
                    <span key={p} style={{ color: PLATFORM_COLORS[p], display:"flex", alignItems:"center", gap:3, fontSize:11 }}>
                      <Icon size={11}/> {PLATFORM_LABELS[p]}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="calendar-nav">
              <button className="cop-nav-btn" onClick={() => setViewDate(new Date(year, month - 1, 1))}>‹</button>
              <span className="cop-month-label">{monthLabel}</span>
              <button className="cop-nav-btn" onClick={() => setViewDate(new Date(year, month + 1, 1))}>›</button>
            </div>
          </div>
          <div className="calendar-grid cop-cal-grid">
            {DAYS.map((d) => <div key={d} className="cop-day-header">{d}</div>)}
            {cells.map((day, i) => {
              const items = day ? contentOnDay(day) : [];
              const social = day ? socialOnDay(day) : [];
              return (
                <div
                  key={i}
                  className={`cop-cell ${day ? "cop-cell-active" : "cop-cell-empty"} ${isToday(day) ? "cop-cell-today" : ""}`}
                  onClick={() => day && handleDayClick(day)}
                >
                  {day && <span className="cop-cell-day">{day}</span>}
                  <div className="cell-items">
                    {items.map((item) => (
                      <button key={item.id} className="cell-item" style={{ borderLeft: `3px solid ${TYPE_COLORS[item.type] || "#6b7280"}` }}
                        onClick={(e) => { e.stopPropagation(); setEditing(item); }}>
                        {item.title}
                      </button>
                    ))}
                    {social.map(({ platform, post }) => {
                      const Icon = PLATFORM_ICONS[platform];
                      const color = PLATFORM_COLORS[platform];
                      return (
                        <div key={`${platform}-${post.id}`} className="cop-social-chip"
                          style={{ borderLeft: `3px solid ${color}`, color }}
                          onClick={(e) => { e.stopPropagation(); setCalPostAction({ post, platform }); }}>
                          <span style={{ flexShrink:0 }}><Icon size={10}/></span>
                          <span className="cop-chip-title">{post.title || "Untitled"}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: snapshot */}
        <div className="cop-right-panel">
          <SocialSnapshot socialPosts={socialPosts} />
        </div>
      </div>

      {/* ── Awaiting Approval board ── */}
      <AwaitingApprovalBoard socialPosts={socialPosts} updatePlatformPosts={updatePlatformPosts} />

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
      {calPostAction && (
        <CalPostActionModal
          post={calPostAction.post}
          platform={calPostAction.platform}
          onClose={() => setCalPostAction(null)}
          onPreview={() => { setCalPostAction(null); setCalPreview(calPostAction); }}
          onMoveToDraft={() => {
            updatePlatformPosts(calPostAction.platform, (prev) =>
              prev.map((p) => p.id === calPostAction.post.id ? { ...p, status: "draft", scheduledDate: "", scheduledTime: "" } : p)
            );
            setCalPostAction(null);
          }}
          onDelete={() => {
            updatePlatformPosts(calPostAction.platform, (prev) =>
              prev.filter((p) => p.id !== calPostAction.post.id)
            );
            setCalPostAction(null);
          }}
        />
      )}
      {calPreview && (
        <FeedMockupModal
          post={calPreview.post}
          platform={calPreview.platform}
          onClose={() => setCalPreview(null)}
        />
      )}
    </div>
  );
}
