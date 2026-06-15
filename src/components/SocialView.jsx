import { useState, useRef } from "react";
import bnzLogo from "../assets/bnz-breakers-logo.png";
import igLogo from "../assets/instagram-logo.png";
import ttLogo from "../assets/tiktok-logo.png";
import fbLogo from "../assets/facebook-logo.png";
import liLogo from "../assets/linkedin-logo.png";

const PLATFORM_LOGOS = { instagram: igLogo, tiktok: ttLogo, facebook: fbLogo, linkedin: liLogo };

/* ─── Platform icons (minimal) ─── */
const InstagramIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" fill="none" width={size} height={size} stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="6"/>
    <circle cx="12" cy="12" r="4.5"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);
const TikTokIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);
const FacebookIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.883v2.27h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
  </svg>
);
const LinkedInIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

/* ─── Heart / Comment / Send / Bookmark SVG icons (outline) ─── */
const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const CommentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke="currentColor" strokeWidth="1.5">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);
const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke="currentColor" strokeWidth="1.5">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);
const BookmarkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke="currentColor" strokeWidth="1.5">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
  </svg>
);

const PLATFORM_ICONS = { instagram: InstagramIcon, tiktok: TikTokIcon, facebook: FacebookIcon, linkedin: LinkedInIcon };

const PLATFORM_CONFIG = {
  instagram: { label: "Instagram", color: "#E1306C", bg: "rgba(225,48,108,0.1)", handle: "breakersnz",   types: ["Static", "Carousel", "Video"] },
  tiktok:    { label: "TikTok",    color: "#fe2c55", bg: "rgba(254,44,85,0.08)",  handle: "breakersnz",   types: ["Static", "Carousel", "Video"] },
  facebook:  { label: "Facebook",  color: "#1877F2", bg: "rgba(24,119,242,0.1)",  handle: "BNZ Breakers", types: ["Static", "Carousel", "Video"] },
  linkedin:  { label: "LinkedIn",  color: "#0A66C2", bg: "rgba(10,102,194,0.1)",  handle: "BNZ Breakers", types: ["Static", "Carousel", "Video"] },
};

const CAL_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ─── Image drop zone ─── */
function ImageDropZone({ images, onImagesChange }) {
  const [over, setOver] = useState(false);
  const ref = useRef();
  const add = (files) => {
    const items = Array.from(files)
      .filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"))
      .map((f) => ({ id: Date.now() + Math.random(), name: f.name, url: URL.createObjectURL(f) }));
    onImagesChange([...images, ...items]);
  };
  return (
    <div className="dz-wrap">
      <div
        className={`dz-zone ${over ? "dz-over" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}
        onClick={() => ref.current.click()}
      >
        <input ref={ref} type="file" accept="image/*,video/*" multiple style={{ display: "none" }} onChange={(e) => add(e.target.files)} />
        <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="1.5" style={{ opacity: 0.4 }}>
          <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
          <polyline points="21 15 16 10 5 21"/>
        </svg>
        <span className="dz-text">{over ? "Drop here" : "Add media"}</span>
      </div>
      {images.length > 0 && (
        <div className="dz-previews">
          {images.map((img) => (
            <div key={img.id} className="dz-thumb">
              <img src={img.url} alt="" />
              <button onClick={(e) => { e.stopPropagation(); onImagesChange(images.filter((i) => i.id !== img.id)); }}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Feed mockup (Instagram-style) ─── */
function FeedMockup({ post, platform, config, onClose }) {
  const PlatformIcon = PLATFORM_ICONS[platform];
  const isInsta = platform === "instagram" || platform === "tiktok";
  const today = new Date();
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const dateLabel = post.scheduledDate
    ? (() => { const d = new Date(post.scheduledDate + "T12:00"); return `${d.getDate()} ${months[d.getMonth()]}`; })()
    : `${today.getDate()} ${months[today.getMonth()]}`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="mockup-outer" onClick={(e) => e.stopPropagation()}>
        <div className="mockup-topbar">
          <span style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 700, fontSize: 14, color: config.color }}>
            <PlatformIcon size={16} /> {config.label} Preview
          </span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Phone frame */}
        <div className="mockup-phone-bg">
          <div className="mockup-card">
            {/* Header */}
            <div className="mockup-head">
              <div className="mockup-avatar-wrap">
                <img src={bnzLogo} alt="BNZ Breakers" className="mockup-avatar-img" />
              </div>
              <div className="mockup-head-info">
                <div className="mockup-handle-row">
                  <span className="mockup-handle">{config.handle}</span>
                  {(platform === "instagram" || platform === "tiktok") && (
                    <svg viewBox="0 0 22 22" width="14" height="14" style={{ marginLeft: 3, flexShrink: 0 }}>
                      <circle cx="11" cy="11" r="11" fill="#0095f6"/>
                      <path d="M7 11l3 3 5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    </svg>
                  )}
                </div>
                {post.scheduledDate && <span className="mockup-subline">{dateLabel}</span>}
              </div>
              <div className="mockup-dots">•••</div>
            </div>

            {/* Image */}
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

            {/* Actions */}
            {isInsta && (
              <div className="mockup-actions-row">
                <div className="mockup-actions-left">
                  <HeartIcon /><CommentIcon /><SendIcon />
                </div>
                <BookmarkIcon />
              </div>
            )}
            {(platform === "facebook" || platform === "linkedin") && (
              <div className="mockup-fb-bar">
                <span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span>
              </div>
            )}

            {/* Caption */}
            <div className="mockup-caption-area">
              {isInsta && <div className="mockup-likes">Liked by <strong>bnz_fan</strong> and others</div>}
              <div className="mockup-caption-text">
                <strong>{config.handle}</strong>{" "}
                {post.caption || <span style={{ color: "#aaa", fontStyle: "italic", fontWeight: 400 }}>No caption yet</span>}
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

/* ─── New post form (inline) ─── */
function NewPostForm({ config, onSave, onCancel }) {
  const [type, setType]     = useState(config.types[0]);
  const [title, setTitle]   = useState("");
  const [caption, setCaption] = useState("");
  const [images, setImages] = useState([]);
  const [date, setDate]     = useState("");
  const [time, setTime]     = useState("");

  return (
    <div className="npf">
      <div className="npf-types">
        {config.types.map((t) => (
          <button key={t} className={`npf-type ${type === t ? "npf-type-on" : ""}`}
            style={type === t ? { borderColor: config.color, color: config.color } : {}}
            onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>
      <input className="npf-input" placeholder="Title" value={title} autoFocus onChange={(e) => setTitle(e.target.value)} />
      <textarea className="npf-textarea" placeholder="Caption…" rows={3} value={caption} onChange={(e) => setCaption(e.target.value)} />
      <ImageDropZone images={images} onImagesChange={setImages} />
      <div className="npf-row">
        <input className="npf-mini" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input className="npf-mini" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </div>
      <div className="npf-btns">
        <button className="sv-btn-ghost" onClick={onCancel}>Cancel</button>
        <button className="sv-btn-primary" disabled={!title.trim()} onClick={() =>
          onSave({ id: Date.now(), type, title: title.trim(), caption: caption.trim(), images, status: "draft", scheduledDate: date, scheduledTime: time })
        }>Save Draft</button>
      </div>
    </div>
  );
}

/* ─── Draft post card ─── */
function DraftCard({ post, config, onUpdate, onDelete, onPreview, onApprove }) {
  const [open, setOpen] = useState(false);
  const isAwaiting = post.status === "awaiting_approval";

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateLabel = post.scheduledDate
    ? (() => { const d = new Date(post.scheduledDate + "T12:00"); return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`; })()
    : null;

  return (
    <div className={`draft-card ${isAwaiting ? "draft-awaiting" : ""}`}>
      <div className="draft-card-top" onClick={() => setOpen((o) => !o)}>
        <div className="draft-card-left">
          <span className="draft-type-pill" style={{ background: config.bg, color: config.color }}>{post.type}</span>
          <div className="draft-title-col">
            <span className="draft-title">{post.title || "Untitled"}</span>
            {dateLabel && (
              <span className="draft-date-tag">
                <svg viewBox="0 0 14 14" fill="none" width="10" height="10" stroke="currentColor" strokeWidth="1.4">
                  <rect x="1" y="2" width="12" height="11" rx="2"/><path d="M1 5.5h12M4.5 1v2M9.5 1v2"/>
                </svg>
                {dateLabel}{post.scheduledTime && ` · ${post.scheduledTime}`}
              </span>
            )}
            {!dateLabel && (
              <span className="draft-date-tag draft-date-none">No date set</span>
            )}
          </div>
        </div>
        <div className="draft-card-actions" onClick={(e) => e.stopPropagation()}>
          <button
            className={`sv-action-btn ${isAwaiting ? "sv-action-amber" : ""}`}
            onClick={() => onUpdate(post.id, "status", isAwaiting ? "draft" : "awaiting_approval")}
          >
            <svg viewBox="0 0 20 20" fill="none" width="14" height="14" stroke="currentColor" strokeWidth="1.6">
              <circle cx="10" cy="10" r="8.5"/><path d="M6.5 10l2.5 2.5 4.5-4.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {isAwaiting ? "Pending" : "Approval"}
          </button>
          {isAwaiting && (
            <button className="sv-action-btn sv-action-green" onClick={() => onApprove(post)}>✓ Approve</button>
          )}
          <button className="sv-icon-btn" title="Preview" onClick={() => onPreview(post)}>
            <svg viewBox="0 0 20 20" fill="none" width="14" height="14" stroke="currentColor" strokeWidth="1.6">
              <path d="M1 10s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/><circle cx="10" cy="10" r="2.5"/>
            </svg>
          </button>
          <button className="sv-icon-btn sv-icon-del" title="Delete" onClick={() => onDelete(post.id)}>
            <svg viewBox="0 0 20 20" fill="none" width="14" height="14" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 5h14M8 5V3h4v2M6 5l.8 12h6.4L14 5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="draft-chevron">{open ? "▲" : "▼"}</span>
        </div>
      </div>

      {open && (
        <div className="draft-card-body">
          <input className="npf-input" value={post.title} placeholder="Title"
            onChange={(e) => onUpdate(post.id, "title", e.target.value)} />
          <textarea className="npf-textarea" rows={3} value={post.caption} placeholder="Caption…"
            onChange={(e) => onUpdate(post.id, "caption", e.target.value)} />
          <ImageDropZone images={post.images || []} onImagesChange={(imgs) => onUpdate(post.id, "images", imgs)} />
          <div className="draft-date-row">
            <div className="draft-date-field">
              <label className="draft-date-label">Requested post date</label>
              <input className="npf-mini" type="date" value={post.scheduledDate || ""}
                onChange={(e) => onUpdate(post.id, "scheduledDate", e.target.value)} />
            </div>
            <div className="draft-date-field">
              <label className="draft-date-label">Time</label>
              <input className="npf-mini" type="time" value={post.scheduledTime || ""}
                onChange={(e) => onUpdate(post.id, "scheduledTime", e.target.value)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Schedule modal ─── */
function ScheduleModal({ post, config, onConfirm, onClose }) {
  const [date, setDate] = useState(post.scheduledDate || "");
  const [time, setTime] = useState(post.scheduledTime || "09:00");
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: 360 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Approve & Schedule</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>"{post.title}" will move to the calendar once scheduled.</p>
          <label className="field-label">Date</label>
          <input className="field-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <label className="field-label" style={{ marginTop: 12 }}>Time</label>
          <input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <div className="modal-footer">
          <div/>
          <div className="modal-footer-right">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={!date} onClick={() => onConfirm(post.id, date, time)}>
              Confirm & Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Calendar post action modal (shared) ─── */
function CalPostActionModal({ post, config, onClose, onPreview, onMoveToDraft, onDelete }) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateLabel = post.scheduledDate
    ? (() => { const d = new Date(post.scheduledDate + "T12:00"); return `${d.getDate()} ${months[d.getMonth()]}`; })()
    : "";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cal-action-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cal-action-head">
          <div className="cal-action-platform" style={{ color: config.color }}>
            <span className="cal-action-type" style={{ background: `${config.color}15`, color: config.color }}>{post.type}</span>
            {config.label}
          </div>
          <button className="modal-close" style={{ fontSize: 12 }} onClick={onClose}>✕</button>
        </div>
        <div className="cal-action-title">{post.title || "Untitled"}</div>
        {post.caption && <div className="cal-action-caption">{post.caption}</div>}
        {dateLabel && (
          <div className="cal-action-date">
            <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="2" width="14" height="13" rx="2"/><path d="M1 6h14M5 1v2M11 1v2"/>
            </svg>
            {dateLabel}{post.scheduledTime && ` · ${post.scheduledTime}`}
          </div>
        )}
        <div className="cal-action-btns">
          <button className="cal-action-btn" onClick={onPreview}>
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 10s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/><circle cx="10" cy="10" r="2.5"/>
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

/* ─── Platform calendar ─── */
function PlatformCalendar({ posts, config, platform, onCreatePost, onActionPost }) {
  const today = new Date();
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [createDate, setCreateDate] = useState(null);

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const dim = new Date(year, month + 1, 0).getDate();
  const monthLabel = view.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= dim; d++) cells.push(d);

  const ds = (d) => `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  const dayPosts = (d) => posts.filter((p) => p.status === "scheduled" && p.scheduledDate === ds(d));

  return (
    <div className="sv-cal-wrap">
      <div className="sv-cal-nav">
        <button className="btn btn-ghost btn-sm" onClick={() => setView(new Date(year, month - 1, 1))}>‹</button>
        <span className="month-label">{monthLabel}</span>
        <button className="btn btn-ghost btn-sm" onClick={() => setView(new Date(year, month + 1, 1))}>›</button>
      </div>
      <div className="sv-cal-grid">
        {CAL_DAYS.map((d) => <div key={d} className="sv-cal-day-header">{d}</div>)}
        {cells.map((day, i) => {
          const dp = day ? dayPosts(day) : [];
          return (
            <div key={i}
              className={`sv-cal-cell ${day ? "sv-cal-clickable" : "sv-cal-empty"} ${isToday(day) ? "sv-cal-today" : ""}`}
              onClick={() => day && dp.length === 0 && setCreateDate(ds(day))}
            >
              {day && <span className="sv-cal-num">{day}</span>}
              <div className="sv-cal-chips">
                {dp.map((p) => (
                  <div key={p.id} className="sv-cal-chip sv-cal-chip-clickable"
                    style={{ background: `${config.color}18`, color: config.color }}
                    onClick={(e) => { e.stopPropagation(); onActionPost(p); }}>
                    {p.title || "Untitled"}
                  </div>
                ))}
                {day && dp.length === 0 && <div className="sv-cal-add-hint">+</div>}
              </div>
            </div>
          );
        })}
      </div>

      {createDate && (
        <CalCreateModal dateStr={createDate} config={config} platform={platform}
          onClose={() => setCreateDate(null)}
          onSave={(p) => { onCreatePost(p); setCreateDate(null); }} />
      )}
    </div>
  );
}

/* ─── Calendar create modal ─── */
function CalCreateModal({ dateStr, config, platform, onClose, onSave }) {
  const label = new Date(dateStr + "T12:00").toLocaleDateString("en-NZ", { weekday: "long", month: "long", day: "numeric" });
  const PlatformIcon = PLATFORM_ICONS[platform];
  const [type, setType]     = useState(config.types[0]);
  const [title, setTitle]   = useState("");
  const [caption, setCaption] = useState("");
  const [images, setImages] = useState([]);
  const [time, setTime]     = useState("09:00");

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: 480 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ color: config.color }}><PlatformIcon size={17} /></span>
            <h2>{label}</h2>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="npf-types" style={{ marginBottom: 12 }}>
            {config.types.map((t) => (
              <button key={t} className={`npf-type ${type === t ? "npf-type-on" : ""}`}
                style={type === t ? { borderColor: config.color, color: config.color } : {}}
                onClick={() => setType(t)}>{t}</button>
            ))}
          </div>
          <label className="field-label">Title</label>
          <input className="field-input" placeholder="Post title…" value={title} autoFocus onChange={(e) => setTitle(e.target.value)} />
          <label className="field-label" style={{ marginTop: 10 }}>Caption</label>
          <textarea className="field-textarea" rows={3} placeholder="Caption…" value={caption} onChange={(e) => setCaption(e.target.value)} />
          <label className="field-label" style={{ marginTop: 10 }}>Media</label>
          <ImageDropZone images={images} onImagesChange={setImages} />
          <label className="field-label" style={{ marginTop: 10 }}>Time</label>
          <input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <div className="modal-footer">
          <div/>
          <div className="modal-footer-right">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={!title.trim()}
              onClick={() => onSave({ id: Date.now(), type, title: title.trim(), caption: caption.trim(), images, status: "scheduled", scheduledDate: dateStr, scheduledTime: time })}>
              Save Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main SocialView ─── */
export default function SocialView({ platform, posts, setPosts }) {
  const config = PLATFORM_CONFIG[platform];
  const PlatformIcon = PLATFORM_ICONS[platform];
  const [preview, setPreview]         = useState(null);
  const [calAction, setCalAction]     = useState(null); // post clicked on calendar
  const [approving, setApproving]     = useState(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [ideas, setIdeas]             = useState("");

  const drafts    = posts.filter((p) => p.status === "draft" || p.status === "awaiting_approval");
  const scheduled = posts.filter((p) => p.status === "scheduled").sort((a, b) => (a.scheduledDate || "").localeCompare(b.scheduledDate || ""));

  const saveNew = (post) => { setPosts((p) => [...p, post]); setShowNewForm(false); };
  const updatePost = (id, field, value) => setPosts((p) => p.map((x) => x.id === id ? { ...x, [field]: value } : x));
  const deletePost = (id) => setPosts((p) => p.filter((x) => x.id !== id));

  const moveToDraft = (id) => setPosts((p) => p.map((x) => x.id === id ? { ...x, status: "draft", scheduledDate: "", scheduledTime: "" } : x));

  const confirmApprove = (id, date, time) => {
    setPosts((p) => p.map((x) => x.id === id ? { ...x, status: "scheduled", scheduledDate: date, scheduledTime: time } : x));
    setApproving(null);
  };

  return (
    <div className="social-view">
      {/* Page header */}
      <div className="view-header" style={{ paddingBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="social-platform-icon">
            <img src={PLATFORM_LOGOS[platform]} alt={config.label} width="40" height="40" style={{ borderRadius: 10, display: "block" }} />
          </div>
          <div>
            <h1>{config.label}</h1>
            <p className="view-subtitle">{drafts.length} drafts · {scheduled.length} scheduled</p>
          </div>
        </div>
      </div>

      {/* Two-column top section */}
      <div className="sv-top-split">
        {/* Left: Ideas */}
        <div className="sv-ideas-pane">
          <div className="sv-pane-label">Ideas</div>
          <textarea
            className="sv-ideas-area"
            placeholder={`Dump your raw ideas for ${config.label} here — no filter, just think out loud…`}
            value={ideas}
            onChange={(e) => setIdeas(e.target.value)}
          />
        </div>

        {/* Right: Drafts */}
        <div className="sv-drafts-pane">
          <div className="sv-pane-label" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span>Drafts <span className="sv-count">{drafts.length}</span></span>
            {!showNewForm && (
              <button className="sv-new-btn" style={{ borderColor: config.color, color: config.color }} onClick={() => setShowNewForm(true)}>
                + New Post
              </button>
            )}
          </div>

          <div className="sv-drafts-scroll">
            {showNewForm && (
              <NewPostForm config={config} onSave={saveNew} onCancel={() => setShowNewForm(false)} />
            )}
            {drafts.length === 0 && !showNewForm && (
              <div className="sv-empty">
                <svg viewBox="0 0 24 24" fill="none" width="28" height="28" stroke="currentColor" strokeWidth="1.2" opacity="0.3">
                  <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                <p>No drafts yet</p>
              </div>
            )}
            {drafts.map((post) => (
              <DraftCard key={post.id} post={post} config={config}
                onUpdate={updatePost} onDelete={deletePost}
                onPreview={setPreview} onApprove={setApproving} />
            ))}
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="social-sections">
        <section className="social-section">
          <div className="section-heading">
            <span className="section-dot" style={{ background: config.color }} />
            Scheduled
            <span className="section-count">{scheduled.length}</span>
          </div>
          <PlatformCalendar posts={posts} config={config} platform={platform}
            onCreatePost={(p) => setPosts((prev) => [...prev, p])}
            onActionPost={setCalAction} />
        </section>

        <section className="social-section">
          <div className="section-heading">
            <span className="section-dot" style={{ background: "#10b981" }} />
            Analytics
          </div>
          <div className="analytics-grid">
            {["Impressions","Reach","Engagement Rate","Link Clicks","Followers Gained","Top Post"].map((m) => (
              <div className="analytics-card" key={m}>
                <div className="analytics-label">{m}</div>
                <div className="analytics-empty">—</div>
                <div className="analytics-sub">No data yet</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {preview && <FeedMockup post={preview} platform={platform} config={config} onClose={() => setPreview(null)} />}
      {approving && <ScheduleModal post={approving} config={config} onConfirm={confirmApprove} onClose={() => setApproving(null)} />}
      {calAction && (
        <CalPostActionModal
          post={calAction}
          config={config}
          onClose={() => setCalAction(null)}
          onPreview={() => { setPreview(calAction); setCalAction(null); }}
          onMoveToDraft={() => { moveToDraft(calAction.id); setCalAction(null); }}
          onDelete={() => { deletePost(calAction.id); setCalAction(null); }}
        />
      )}
    </div>
  );
}
