import { useState, useRef, useEffect } from "react";
import ContentModal from "./ContentModal";
import bnzLogo from "../assets/bnz-breakers-logo.png";
import teamBanner from "../assets/team-banner.jpg";
import igLogo from "../assets/instagram-logo.png";
import ttLogo from "../assets/tiktok-logo.png";
import fbLogo from "../assets/facebook-logo.png";
import liLogo from "../assets/linkedin-logo.png";
import { schedule, parseDate, GAME_MAP } from "../data/schedule";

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

const PLATFORM_LOGOS = { instagram: igLogo, tiktok: ttLogo, facebook: fbLogo, linkedin: liLogo };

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

/* ─── 3 stat boxes: Awaiting Approval / Scheduled This Week / Posted This Week ─── */
function StatsRow({ socialPosts }) {
  const allPosts = ["instagram","tiktok","facebook","linkedin"].flatMap(p => socialPosts?.[p] || []);
  const now = new Date();
  const weekStart = new Date(now); weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  weekStart.setHours(0,0,0,0);
  const weekEnd = new Date(weekStart); weekEnd.setDate(weekStart.getDate() + 6);

  const awaitingApproval = allPosts.filter(p => p.status === "awaiting_approval").length;
  const scheduledThisWeek = allPosts.filter(p => {
    if (p.status !== "scheduled" || !p.scheduledDate) return false;
    const d = new Date(p.scheduledDate + "T12:00");
    return d >= weekStart && d <= weekEnd;
  }).length;
  const postedThisWeek = allPosts.filter(p => {
    if (p.status !== "posted" || !p.scheduledDate) return false;
    const d = new Date(p.scheduledDate + "T12:00");
    return d >= weekStart && d <= weekEnd;
  }).length;

  const stats = [
    {
      value: awaitingApproval, label: "AWAITING APPROVAL", unit: "Posts",
      icon: <svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3" strokeLinecap="round"/></svg>,
    },
    {
      value: scheduledThisWeek, label: "SCHEDULED THIS WEEK", unit: "Posts",
      icon: <svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
    },
    {
      value: postedThisWeek, label: "POSTED THIS WEEK", unit: "Posts",
      icon: <svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    },
  ];

  return (
    <div className="cop-stats-row">
      {stats.map((s, i) => (
        <div key={i} className="cop-stat-card">
          <div className="cop-stat-icon">{s.icon}</div>
          <div className="cop-stat-text">
            <div className="cop-stat-label">{s.label}</div>
            <div className="cop-stat-value">{s.value}</div>
            <div className="cop-stat-unit">{s.unit}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Upcoming Posts row: 3 cards with platform badge, status, menu, vs opponent ─── */
function UpcomingPosts({ socialPosts }) {
  const today = new Date().toISOString().split("T")[0];
  const upcoming = ["instagram","tiktok","facebook","linkedin"].flatMap(p =>
    (socialPosts?.[p] || [])
      .filter(post => (post.status === "scheduled" || post.status === "awaiting_approval") && post.scheduledDate >= today)
      .map(post => ({ ...post, _platform: p }))
  ).sort((a, b) =>
    (a.scheduledDate + (a.scheduledTime||"00:00")).localeCompare(b.scheduledDate + (b.scheduledTime||"00:00"))
  ).slice(0, 3);

  const games = schedule.map(g => ({ ...g, dateObj: parseDate(g.date) }));
  const todayDate = new Date(); todayDate.setHours(0,0,0,0);
  const nextGame = games.filter(g => g.dateObj >= todayDate).sort((a,b) => a.dateObj - b.dateObj)[0];

  const fmtDate = (ds) => {
    const d = new Date(ds + "T12:00");
    return d.toLocaleDateString("en-NZ", { weekday: "short", month: "short", day: "numeric" });
  };

  return (
    <div className="cop-upcoming-section">
      <div className="cop-upcoming-head">
        <span className="cop-upcoming-label">UPCOMING POSTS</span>
        <a className="cop-link" href="#">View All Posts ›</a>
      </div>
      <div className="cop-upcoming-cards">
        {upcoming.map((post) => {
          const isReady = post.status === "scheduled";
          return (
            <div key={`${post._platform}-${post.id}`} className="cop-upost-card">
              <div className="cop-upost-img-wrap">
                {post.images && post.images.length > 0 ? (
                  <img src={post.images[0].url} alt="" className="cop-upost-img" />
                ) : (
                  <div className="cop-upost-img-empty">
                    <svg viewBox="0 0 24 24" fill="none" width="26" height="26" stroke="#d1d5db" strokeWidth="1.2">
                      <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5" fill="#d1d5db"/><polyline points="21 15 16 10 5 21"/>
                    </svg>
                  </div>
                )}
              </div>
              <div className="cop-upost-body">
                <div className="cop-upost-top-row">
                  <div className="cop-upost-top-left">
                    <span className={`cop-upost-status ${isReady ? "cop-status-ready" : "cop-status-pending"}`}>
                      {isReady ? "READY TO PUBLISH" : "AWAITING APPROVAL"}
                    </span>
                    {post.type && (
                      <span className="cop-upost-type-badge">{PLATFORM_LABELS[post._platform]} {post.type}</span>
                    )}
                  </div>
                  <button className="cop-upost-menu">⋮</button>
                </div>
                <div className="cop-upost-title">{post.title || "Untitled"}</div>
                <div className="cop-upost-meta">
                  <span>
                    <svg viewBox="0 0 14 14" fill="none" width="11" height="11" stroke="#9ca3af" strokeWidth="1.3"><rect x="1" y="2" width="12" height="11" rx="2"/><path d="M1 5.5h12M4 1v2M10 1v2"/></svg>
                    {fmtDate(post.scheduledDate)}
                  </span>
                  {post.scheduledTime && (
                    <span>
                      <svg viewBox="0 0 14 14" fill="none" width="11" height="11" stroke="#9ca3af" strokeWidth="1.3"><circle cx="7" cy="7" r="6"/><path d="M7 4v3l2 1.5"/></svg>
                      {post.scheduledTime} NZT
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {Array.from({ length: Math.max(0, 3 - upcoming.length) }).map((_, i) => (
          <div key={`empty-${i}`} className="cop-upost-card cop-upost-card-empty">
            <span>No post scheduled</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Week Ahead Notes (localStorage-backed checklist) ─── */
const DEFAULT_NOTES = [
  { id: 1, text: "Double header this weekend – prioritise behind the scenes content and player recovery.", assignee: "Lily Stewart", done: false },
  { id: 2, text: "Launch new jersey reveal campaign on Monday.", assignee: "Jake Mills", done: false },
  { id: 3, text: "Coordinate with design team for game day graphics pack.", assignee: "Brad Chappell", done: false },
  { id: 4, text: "Reminder: Fan Appreciation Night content on Saturday.", assignee: "Lily Stewart", done: false },
];

function loadNotes() {
  try {
    const saved = localStorage.getItem("breakers-week-notes");
    if (saved) return JSON.parse(saved);
  } catch {}
  return DEFAULT_NOTES;
}

function WeekAheadNotes() {
  const [notes, setNotes] = useState(loadNotes);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");
  const [assignee, setAssignee] = useState("");

  useEffect(() => {
    localStorage.setItem("breakers-week-notes", JSON.stringify(notes));
  }, [notes]);

  const toggle = (id) => setNotes(n => n.map(note => note.id === id ? { ...note, done: !note.done } : note));

  const addNote = () => {
    if (!draft.trim()) return;
    setNotes(n => [...n, { id: Date.now(), text: draft.trim(), assignee: assignee.trim() || "Unassigned", done: false }]);
    setDraft(""); setAssignee(""); setAdding(false);
  };

  return (
    <div className="cop-notes-card">
      <div className="cop-notes-head">
        <span className="cop-upcoming-label">WEEK AHEAD NOTES</span>
        <button className="cop-edit-btn" title="Edit" onClick={() => setAdding(a => !a)}>
          <svg viewBox="0 0 16 16" fill="none" width="13" height="13" stroke="currentColor" strokeWidth="1.4"><path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z"/></svg>
        </button>
      </div>
      <div className="cop-notes-list">
        {notes.map(note => (
          <div key={note.id} className="cop-note-row">
            <button className={`cop-note-check ${note.done ? "checked" : ""}`} onClick={() => toggle(note.id)}>
              {note.done && <svg viewBox="0 0 12 10" fill="none" width="10" height="8"><path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            </button>
            <div>
              <div className={`cop-note-text ${note.done ? "cop-note-done" : ""}`}>{note.text}</div>
              <span className="cop-note-assignee">{note.assignee}</span>
            </div>
          </div>
        ))}
      </div>
      {adding ? (
        <div className="cop-note-add-form">
          <input className="cop-note-input" placeholder="Note…" value={draft} onChange={e => setDraft(e.target.value)} autoFocus />
          <input className="cop-note-input" placeholder="Assignee" value={assignee} onChange={e => setAssignee(e.target.value)} />
          <div className="cop-note-add-btns">
            <button className="btn btn-primary btn-sm" onClick={addNote}>Add</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setAdding(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <button className="cop-add-note-link" onClick={() => setAdding(true)}>+ Add Note</button>
      )}
    </div>
  );
}

/* ─── Performance Snapshot ─── */
function PerformanceSnapshot() {
  const platforms = [
    { key: "instagram", label: "Instagram", reach: "1.2M", engagement: "9.1%", followers: "158K" },
    { key: "tiktok",    label: "TikTok",    reach: "3.8M", engagement: "13.2%", followers: "241K" },
    { key: "facebook",  label: "Facebook",  reach: "650K", engagement: "4.3%", followers: "182K" },
    { key: "linkedin",  label: "LinkedIn",  reach: "88K",  engagement: "6.5%", followers: "21K"  },
  ];
  return (
    <div className="cop-snapshot">
      <div className="cop-snapshot-head">
        <span className="cop-upcoming-label">PERFORMANCE SNAPSHOT</span>
        <span className="cop-snapshot-period">Last 30 days</span>
      </div>
      <div className="cop-snapshot-table">
        <div className="cop-snapshot-row cop-snapshot-header">
          <span>Platform</span><span>Reach</span><span>Engagement</span><span>Followers</span>
        </div>
        {platforms.map(({ key, label, reach, engagement, followers }) => (
          <div key={key} className="cop-snapshot-row">
            <span className="cop-snapshot-platform">
              <img src={PLATFORM_LOGOS[key]} alt={label} width="16" height="16" style={{ borderRadius: 4 }} /> {label}
            </span>
            <span>{reach}</span>
            <span>{engagement}</span>
            <span>{followers}</span>
          </div>
        ))}
      </div>
      <a className="cop-link cop-view-report" href="#">
        <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="1.5"><path d="M2 14V8M7 14V4M12 14V9"/></svg>
        View Full Report ›
      </a>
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

  const gameOnDay = (day) => day ? GAME_MAP[`${year}-${month}-${day}`] : null;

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

  // ── Drag-and-drop for social chips (pointer events, no React state during drag) ──
  const dragRef    = useRef(null);
  const ghostRef   = useRef(null);
  const dragOverEl = useRef(null);

  const clearDragOver = () => {
    if (dragOverEl.current) { dragOverEl.current.classList.remove("cop-cell-drag-over"); dragOverEl.current = null; }
  };

  const startChipDrag = (e, platform, postId, title) => {
    e.preventDefault();
    dragRef.current = { platform, postId };

    const ghost = document.createElement("div");
    ghost.textContent = title || "Post";
    ghost.style.cssText = "position:fixed;pointer-events:none;z-index:9999;background:#6366f1;color:#fff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:6px;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,0.3);";
    document.body.appendChild(ghost);
    ghostRef.current = ghost;

    const onMove = (ev) => {
      ghost.style.left = (ev.clientX + 12) + "px";
      ghost.style.top  = (ev.clientY - 10) + "px";
      ghost.style.display = "none";
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      ghost.style.display = "";
      const cell = el && el.closest(".cop-cell-active");
      if (dragOverEl.current !== cell) {
        clearDragOver();
        if (cell) { cell.classList.add("cop-cell-drag-over"); dragOverEl.current = cell; }
      }
    };

    const onUp = (ev) => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      if (ghostRef.current) { document.body.removeChild(ghostRef.current); ghostRef.current = null; }
      ghost.style.display = "none";
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      const cell = el && el.closest(".cop-cell-active");
      const newDate = cell && cell.dataset.date;
      clearDragOver();
      if (newDate && dragRef.current) {
        const { platform: pl, postId } = dragRef.current;
        updatePlatformPosts(pl, (posts) =>
          posts.map((p) => p.id === postId ? { ...p, scheduledDate: newDate } : p)
        );
      }
      dragRef.current = null;
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  };

  return (
    <div className="overview-page cop-light">
      {/* ── Header with banner fading from white ── */}
      <div className="cop-header">
        <img src={teamBanner} alt="BNZ Breakers" className="cop-header-img" />
        <div className="cop-header-fade" />
        <div className="cop-header-content">
          <div>
            <h1 className="cop-header-title">Digital Content Schedule</h1>
            <p className="cop-header-sub">Content overview</p>
          </div>
        </div>
        <div className="cop-header-actions">
          <button className="cop-btn-primary" onClick={() => setDayDetail({ dateStr: dateStr(today.getDate()), socialPostsOnDay: socialOnDay(today.getDate()) })}>+ New Post</button>
          <button className="cop-btn-secondary">+ Campaign</button>
        </div>
      </div>

      {/* ── Upcoming posts ── */}
      <div className="cop-section-pad">
        <UpcomingPosts socialPosts={socialPosts} />
      </div>

      {/* ── Stats row ── */}
      <div className="cop-section-pad" style={{ paddingBottom: 0 }}>
        <span className="cop-upcoming-label">POST STATUS</span>
        <StatsRow socialPosts={socialPosts} />
      </div>

      {/* ── Full-width calendar ── */}
      <div className="cop-section-pad">
        <div className="cop-cal-panel cop-cal-full">
          <div className="cop-panel-head">
            <span className="cop-month-title">{monthLabel}</span>
            <div className="calendar-nav">
              <button className="cop-nav-btn" onClick={() => setViewDate(new Date(year, month - 1, 1))}>‹</button>
              <button className="cop-nav-btn" onClick={() => setViewDate(new Date(year, month + 1, 1))}>›</button>
            </div>
          </div>
          <div className="calendar-grid cop-cal-grid cop-cal-grid-full">
            {DAYS.map((d) => <div key={d} className="cop-day-header">{d}</div>)}
            {cells.map((day, i) => {
              const items = day ? contentOnDay(day) : [];
              const social = day ? socialOnDay(day) : [];
              const game = gameOnDay(day);
              return (
                <div
                  key={i}
                  className={`cop-cell cop-cell-tall ${day ? "cop-cell-active" : "cop-cell-empty"} ${isToday(day) ? "cop-cell-today" : ""}`}
                  data-date={day ? dateStr(day) : undefined}
                  onClick={() => day && handleDayClick(day)}
                >
                  {day && (
                    <div className="cop-cell-top">
                      <span className="cop-cell-day">{day}</span>
                      {game && (
                        <span className={`cop-game-badge ${game.home ? "cop-game-home" : "cop-game-away"}`}>
                          {game.home ? "HOME GAME" : "AWAY GAME"}
                        </span>
                      )}
                    </div>
                  )}
                  <div className="cell-items">
                    {items.slice(0, 2).map((item) => (
                      <button key={item.id} className="cell-item" style={{ borderLeft: `3px solid ${TYPE_COLORS[item.type] || "#6b7280"}` }}
                        onClick={(e) => { e.stopPropagation(); setEditing(item); }}>
                        {item.title}
                      </button>
                    ))}
                    {social.slice(0, Math.max(0, 2 - items.length)).map(({ platform, post }) => {
                      const Icon = PLATFORM_ICONS[platform];
                      const color = PLATFORM_COLORS[platform];
                      return (
                        <div key={`${platform}-${post.id}`} className="cop-social-chip"
                          onPointerDown={(e) => startChipDrag(e, platform, post.id, post.title)}
                          onClick={(e) => { e.stopPropagation(); setCalPostAction({ post, platform }); }}>
                          <span style={{ color, flexShrink:0 }}><Icon size={10}/></span>
                          <span className="cop-chip-title">{post.title || "Untitled"}</span>
                        </div>
                      );
                    })}
                    {(items.length + social.length) > 2 && (
                      <div className="cop-cell-more" onClick={(e) => { e.stopPropagation(); handleDayClick(day); }}>
                        +{items.length + social.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="cop-cal-footer">
            <a className="cop-link" href="#">View Full Calendar ›</a>
            <span className="cop-footer-note">
              <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="1.3"><circle cx="8" cy="8" r="6.5"/><path d="M1.5 8h13M8 1.5a9 9 0 0 1 0 13M8 1.5a9 9 0 0 0 0 13" /></svg>
              All times in NZT
            </span>
          </div>
        </div>
      </div>

      {/* ── Notes + Performance below calendar ── */}
      <div className="cop-mid-row cop-section-pad">
        <div className="cop-mid-left">
          <WeekAheadNotes />
        </div>
        <div className="cop-mid-right">
          <PerformanceSnapshot />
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
