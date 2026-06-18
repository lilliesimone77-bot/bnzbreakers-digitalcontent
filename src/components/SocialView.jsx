import { useState, useRef, useEffect } from "react";
import { schedule, parseDate } from "../data/schedule";
import teamBanner from "../assets/team-banner.jpg";
import bnzLogo from "../assets/bnz-breakers-logo.png";
import igLogo from "../assets/instagram-logo.png";
import ttLogo from "../assets/tiktok-logo.png";
import fbLogo from "../assets/facebook-logo.png";
import liLogo from "../assets/linkedin-logo.png";

const PLATFORM_LOGOS = { instagram: igLogo, tiktok: ttLogo, facebook: fbLogo, linkedin: liLogo };

/* White-outline SVG icons for the dark banner */
const PLATFORM_ICONS_SVG = {
  instagram: (
    <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" width="44" height="44">
      <rect x="3" y="3" width="38" height="38" rx="10" stroke="white" strokeWidth="2.5"/>
      <circle cx="22" cy="22" r="8.5" stroke="white" strokeWidth="2.5"/>
      <circle cx="32.5" cy="11.5" r="2.2" fill="white"/>
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" width="44" height="44">
      <rect x="2.5" y="2.5" width="39" height="39" rx="8" stroke="white" strokeWidth="2.5"/>
      {/* stem going down to note head circle */}
      <path d="M26 9 L26 28 C26 31.5 23 34 19.5 34 C16 34 13 31.5 13 28.5 C13 25.5 15.5 23 19.5 23 C20.5 23 21.5 23.3 22.5 23.8"
        stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
      {/* flag curving right from top of stem */}
      <path d="M26 9 C26.5 7 29 6 31.5 7 C33.5 7.8 35 9.5 34.5 12 C34 13.5 32.5 14.5 30.5 14.5"
        stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" width="44" height="44">
      <rect x="2.5" y="2.5" width="39" height="39" rx="8" stroke="white" strokeWidth="2.5"/>
      {/* f — vertical stem with top curve */}
      <path d="M22 33 L22 17 C22 12.5 25.5 10 29.5 11"
        stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      {/* f — crossbar */}
      <path d="M17 23.5 L28 23.5"
        stroke="white" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" width="44" height="44">
      {/* rounded square */}
      <rect x="2.5" y="2.5" width="39" height="39" rx="8" stroke="white" strokeWidth="2.5"/>
      {/* i — dot */}
      <circle cx="13.5" cy="13.5" r="2.5" fill="white"/>
      {/* i — stem */}
      <rect x="11" y="18" width="5" height="14" rx="0.5" fill="white"/>
      {/* n — full shape as one closed path */}
      <path d="M20 18 L25 18 L25 20.5 C26 19 27.5 18 29.5 18 C33 18 34 20.5 34 23.5 L34 32 L29 32 L29 24.5 C29 23 28.5 22 27 22 C25.5 22 25 23.2 25 24.5 L25 32 L20 32 Z" fill="white"/>
    </svg>
  ),
};

const TYPE_CHIP_COLORS = {
  "Reel":     "#7c3aed",
  "Static":   "#d97706",
  "Carousel": "#f0904d",
  "Story":    "#10b981",
  "Video":    "#ef4444",
  "Duet":     "#8b5cf6",
  "Stitch":   "#06b6d4",
  "Post":     "#0ea5e9",
  "Article":  "#6366f1",
  "Document": "#64748b",
};

const PLATFORM_CONFIG = {
  instagram: { label: "Instagram", color: "#E1306C", bg: "rgba(225,48,108,0.1)",  handle: "breakersnz",   types: ["Reel", "Static", "Carousel", "Story"] },
  tiktok:    { label: "TikTok",    color: "#fe2c55", bg: "rgba(254,44,85,0.08)",  handle: "breakersnz",   types: ["Video", "Duet", "Stitch"] },
  facebook:  { label: "Facebook",  color: "#1877F2", bg: "rgba(24,119,242,0.1)",  handle: "BNZ Breakers", types: ["Post", "Video", "Story"] },
  linkedin:  { label: "LinkedIn",  color: "#0A66C2", bg: "rgba(10,102,194,0.1)",  handle: "BNZ Breakers", types: ["Post", "Article", "Video", "Document"] },
};

const PLATFORM_PERF = {
  instagram: [{ label: "Reach", value: "1.2M" }, { label: "Engagement", value: "9.1%" }, { label: "Followers", value: "158K" }, { label: "Reels Views", value: "890K" }],
  tiktok:    [{ label: "Reach", value: "3.8M" }, { label: "Engagement", value: "13.2%" }, { label: "Followers", value: "241K" }, { label: "Avg Watch Time", value: "4.2s" }],
  facebook:  [{ label: "Reach", value: "650K" }, { label: "Engagement", value: "4.3%" }, { label: "Followers", value: "182K" }, { label: "Link Clicks", value: "12K" }],
  linkedin:  [{ label: "Reach", value: "88K" },  { label: "Engagement", value: "6.5%" }, { label: "Followers", value: "21K" },  { label: "Post Shares", value: "340" }],
};

const DEFAULT_IDEAS = {
  instagram: [
    { id: 1, type: "Reel",     title: "Mic'd Up Training",  description: "Behind the scenes of training sessions with player audio." },
    { id: 2, type: "Story",    title: "Player Room Tour",   description: "Show the personality behind the player in their space." },
    { id: 3, type: "Carousel", title: "Game Day Fits",      description: "Highlight the best fits from the team's game day arrivals." },
  ],
  tiktok:   [
    { id: 1, type: "Video", title: "Training Highlights", description: "Fast-cut training drills set to trending audio." },
    { id: 2, type: "Duet",  title: "Fan Duet Challenge",  description: "Invite fans to duet with player training clips." },
  ],
  facebook: [
    { id: 1, type: "Post",  title: "Game Day Preview",   description: "Preview post with starting lineup and key matchups." },
    { id: 2, type: "Video", title: "Highlights Package", description: "Full game highlight reel for Facebook Watch." },
  ],
  linkedin: [
    { id: 1, type: "Article", title: "Season Preview",   description: "In-depth look at the team's goals for the upcoming season." },
    { id: 2, type: "Post",    title: "Community Impact", description: "Showcase the team's community programs and initiatives." },
  ],
};

const DEFAULT_NOTES = {
  instagram: [
    { id: 1, text: "Capture practice content Tuesday", done: false },
    { id: 2, text: "Edit Mic'd Up reel", done: false },
    { id: 3, text: "Schedule game-day carousel", done: false },
    { id: 4, text: "Approve sponsor collaboration post", done: false },
  ],
  tiktok:   [{ id: 1, text: "Film training Duet this week", done: false }, { id: 2, text: "Upload game-day hype video", done: false }],
  facebook: [{ id: 1, text: "Post game preview by Thursday", done: false }, { id: 2, text: "Share highlights album", done: false }],
  linkedin: [{ id: 1, text: "Publish season preview article", done: false }, { id: 2, text: "Share community impact story", done: false }],
};

const CAL_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ─── SVG Icons ─── */
const InstagramIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" fill="none" width={size} height={size} stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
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
const HeartIcon     = () => <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const CommentIcon   = () => <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const SendIcon      = () => <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const BookmarkIcon  = () => <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="currentColor" strokeWidth="1.5"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>;
const PLATFORM_ICONS = { instagram: InstagramIcon, tiktok: TikTokIcon, facebook: FacebookIcon, linkedin: LinkedInIcon };

/* ─── Image drop zone ─── */
function compressImage(file, maxPx = 800, quality = 0.6) {
  return new Promise((resolve) => {
    if (!file.type.startsWith("image/")) {
      resolve({ id: Date.now() + Math.random(), name: file.name, url: URL.createObjectURL(file) });
      return;
    }
    const img = new Image();
    const src = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(src);
      let { width, height } = img;
      if (width > maxPx || height > maxPx) {
        if (width > height) { height = Math.round(height * maxPx / width); width = maxPx; }
        else { width = Math.round(width * maxPx / height); height = maxPx; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      resolve({ id: Date.now() + Math.random(), name: file.name, url: canvas.toDataURL("image/jpeg", quality) });
    };
    img.src = src;
  });
}

function ImageDropZone({ images, onImagesChange }) {
  const [over, setOver] = useState(false);
  const ref = useRef();
  const add = async (files) => {
    const items = await Promise.all(
      Array.from(files)
        .filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"))
        .map((f) => compressImage(f))
    );
    onImagesChange([...images, ...items]);
  };
  return (
    <div className="dz-wrap">
      <div className={`dz-zone ${over ? "dz-over" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}
        onClick={() => ref.current.click()}
      >
        <input ref={ref} type="file" accept="image/*,video/*" multiple style={{ display: "none" }} onChange={(e) => add(e.target.files)} />
        <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke="currentColor" strokeWidth="1.5" style={{ opacity: 0.4 }}>
          <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/><polyline points="21 15 16 10 5 21"/>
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

/* ─── Feed mockup ─── */
function FeedMockup({ post, platform, config, onClose }) {
  const [imgIdx, setImgIdx] = useState(0);
  const images = post.images || [];
  const totalImgs = images.length;
  const prevImg = (e) => { e.stopPropagation(); setImgIdx(i => (i - 1 + totalImgs) % totalImgs); };
  const nextImg = (e) => { e.stopPropagation(); setImgIdx(i => (i + 1) % totalImgs); };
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
          <span style={{ display:"flex", alignItems:"center", gap:7, fontWeight:700, fontSize:14, color:config.color }}>
            <PlatformIcon size={16}/> {config.label} Preview
          </span>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="mockup-phone-bg">
          <div className="mockup-card">
            <div className="mockup-head">
              <div className="mockup-avatar-wrap"><img src={bnzLogo} alt="" className="mockup-avatar-img"/></div>
              <div className="mockup-head-info">
                <div className="mockup-handle-row">
                  <span className="mockup-handle">{config.handle}</span>
                  {isInsta && <svg viewBox="0 0 22 22" width="13" height="13" style={{ marginLeft:3 }}><circle cx="11" cy="11" r="11" fill="#0095f6"/><path d="M7 11l3 3 5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>}
                </div>
                {post.scheduledDate && <span className="mockup-subline">{dateLabel}</span>}
              </div>
              <div className="mockup-dots">•••</div>
            </div>
            <div className="mockup-img-wrap" style={{ position:"relative" }}>
              {totalImgs > 0 ? (
                <>
                  <img src={images[imgIdx].url} alt="Post" className="mockup-post-img"/>
                  {totalImgs > 1 && (
                    <>
                      <button className="mockup-nav-btn mockup-nav-prev" onClick={prevImg}>‹</button>
                      <button className="mockup-nav-btn mockup-nav-next" onClick={nextImg}>›</button>
                      <div className="mockup-carousel-pill">{imgIdx + 1}/{totalImgs}</div>
                    </>
                  )}
                </>
              ) : (
                <div className="mockup-img-empty">
                  <svg viewBox="0 0 24 24" fill="none" width="36" height="36" stroke="#ccc" strokeWidth="1.2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5" fill="#ccc"/><polyline points="21 15 16 10 5 21"/></svg>
                  <span>No media added</span>
                </div>
              )}
            </div>
            {isInsta && <div className="mockup-actions-row"><div className="mockup-actions-left"><HeartIcon/><CommentIcon/><SendIcon/></div><BookmarkIcon/></div>}
            {!isInsta && <div className="mockup-fb-bar"><span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span></div>}
            <div className="mockup-caption-area">
              {isInsta && <div className="mockup-likes">Liked by <strong>bnz_fan</strong> and others</div>}
              <div className="mockup-caption-text"><strong>{config.handle}</strong>{" "}{post.caption || <span style={{ color:"#aaa", fontStyle:"italic", fontWeight:400 }}>No caption yet</span>}</div>
              {isInsta && <div className="mockup-date-label">{dateLabel}</div>}
            </div>
          </div>
        </div>
        <div className="mockup-post-title-bar">
          <strong>{post.title || "Untitled"}</strong>
          <span className="mockup-type-pill" style={{ background:config.bg, color:config.color }}>{post.type}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── New post modal ─── */
function NewPostModal({ config, platform, onSave, onClose, initialPost }) {
  const PlatformIcon = PLATFORM_ICONS[platform];
  const isEdit = !!initialPost;
  const [type, setType]     = useState(initialPost?.type || config.types[0]);
  const [status, setStatus] = useState(initialPost?.status || "draft");
  const [title, setTitle]   = useState(initialPost?.title || "");
  const [caption, setCaption] = useState(initialPost?.caption || "");
  const [images, setImages] = useState(initialPost?.images || []);
  const [date, setDate]     = useState(initialPost?.scheduledDate || "");
  const [time, setTime]     = useState(initialPost?.scheduledTime || "");
  const statuses = [
    { value: "draft",             label: "Draft",             color: "#94a3b8" },
    { value: "awaiting_approval", label: "Awaiting Approval", color: "#f59e0b" },
    { value: "scheduled",         label: "Scheduled",         color: "#10b981" },
  ];
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: 520 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
            <span style={{ color:config.color }}><PlatformIcon size={17}/></span>
            <h2>{isEdit ? "Edit Post" : "New Post"}</h2>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <label className="field-label">Type</label>
          <div className="npf-types" style={{ marginBottom:12 }}>
            {config.types.map((t) => {
              const tc = TYPE_CHIP_COLORS[t] || config.color;
              return (
                <button key={t} className={`npf-type ${type === t ? "npf-type-on" : ""}`}
                  style={type === t ? { borderColor:tc, color:tc, background:`${tc}12` } : {}}
                  onClick={() => setType(t)}>{t}</button>
              );
            })}
          </div>
          <label className="field-label">Status</label>
          <div className="npf-types" style={{ marginBottom:12 }}>
            {statuses.map((s) => (
              <button key={s.value} className={`npf-type ${status === s.value ? "npf-type-on" : ""}`}
                style={status === s.value ? { borderColor:s.color, color:s.color, background:`${s.color}12` } : {}}
                onClick={() => setStatus(s.value)}>{s.label}</button>
            ))}
          </div>
          <label className="field-label">Title</label>
          <input className="field-input" placeholder="Post title…" value={title} autoFocus onChange={(e) => setTitle(e.target.value)} />
          <label className="field-label" style={{ marginTop:10 }}>Caption</label>
          <textarea className="field-textarea" rows={3} placeholder="Caption…" value={caption} onChange={(e) => setCaption(e.target.value)} />
          <label className="field-label" style={{ marginTop:10 }}>Media</label>
          <ImageDropZone images={images} onImagesChange={setImages} />
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:10 }}>
            <div><label className="field-label">Date</label><input className="field-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
            <div><label className="field-label">Time</label><input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></div>
          </div>
        </div>
        <div className="modal-footer">
          <div/>
          <div className="modal-footer-right">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={!title.trim()}
              onClick={() => onSave({ id: isEdit ? initialPost.id : Date.now(), type, title:title.trim(), caption:caption.trim(), images, status, scheduledDate:date, scheduledTime:time })}>
              {isEdit ? "Save Changes" : "Save Post"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Schedule modal ─── */
function ScheduleModal({ post, config, onConfirm, onClose }) {
  const [date, setDate] = useState(post.scheduledDate || "");
  const [time, setTime] = useState(post.scheduledTime || "09:00");
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width:360 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Approve & Schedule</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <p style={{ fontSize:13, color:"var(--text-muted)", marginBottom:12 }}>"{post.title}" will move to the calendar once scheduled.</p>
          <label className="field-label">Date</label>
          <input className="field-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <label className="field-label" style={{ marginTop:12 }}>Time</label>
          <input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <div className="modal-footer">
          <div/>
          <div className="modal-footer-right">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={!date} onClick={() => onConfirm(post.id, date, time)}>Confirm & Schedule</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Calendar post action modal ─── */
function CalPostActionModal({ post, config, onClose, onPreview, onEdit, onMoveToDraft, onDelete }) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateLabel = post.scheduledDate
    ? (() => { const d = new Date(post.scheduledDate + "T12:00"); return `${d.getDate()} ${months[d.getMonth()]}`; })()
    : "";
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cal-action-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cal-action-head">
          <div className="cal-action-platform" style={{ color:config.color }}>
            <span className="cal-action-type" style={{ background:`${config.color}15`, color:config.color }}>{post.type}</span>
            {config.label}
          </div>
          <button className="modal-close" style={{ fontSize:12 }} onClick={onClose}>✕</button>
        </div>
        <div className="cal-action-title">{post.title || "Untitled"}</div>
        {post.caption && <div className="cal-action-caption">{post.caption}</div>}
        {dateLabel && (
          <div className="cal-action-date">
            <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="2" width="14" height="13" rx="2"/><path d="M1 6h14M5 1v2M11 1v2"/></svg>
            {dateLabel}{post.scheduledTime && ` · ${post.scheduledTime}`}
          </div>
        )}
        <div className="cal-action-btns">
          <button className="cal-action-btn" onClick={onPreview}>
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" stroke="currentColor" strokeWidth="1.5"><path d="M1 10s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/><circle cx="10" cy="10" r="2.5"/></svg>
            Preview post
          </button>
          <button className="cal-action-btn" onClick={onEdit}>
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" stroke="currentColor" strokeWidth="1.5"><path d="M13.5 2.5l4 4-10 10H3.5v-4l10-10z"/><path d="M11 5l4 4"/></svg>
            Edit post
          </button>
          <button className="cal-action-btn" onClick={onMoveToDraft}>
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" stroke="currentColor" strokeWidth="1.5"><path d="M3 10h14M9 4l-6 6 6 6"/></svg>
            Move back to drafts
          </button>
          <button className="cal-action-btn cal-action-btn-danger" onClick={onDelete}>
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15" stroke="currentColor" strokeWidth="1.5"><path d="M3 5h14M7 5V3h6v2M6 5l.7 12h6.6L14 5"/></svg>
            Delete post
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Calendar create modal ─── */
function CalCreateModal({ dateStr, config, platform, onClose, onSave }) {
  const label = new Date(dateStr + "T12:00").toLocaleDateString("en-NZ", { weekday:"long", month:"long", day:"numeric" });
  const PlatformIcon = PLATFORM_ICONS[platform];
  const [type, setType]       = useState(config.types[0]);
  const [title, setTitle]     = useState("");
  const [caption, setCaption] = useState("");
  const [images, setImages]   = useState([]);
  const [time, setTime]       = useState("09:00");
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width:480 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
            <span style={{ color:config.color }}><PlatformIcon size={17}/></span>
            <h2>{label}</h2>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="npf-types" style={{ marginBottom:12 }}>
            {config.types.map((t) => {
              const tc = TYPE_CHIP_COLORS[t] || config.color;
              return (
                <button key={t} className={`npf-type ${type === t ? "npf-type-on" : ""}`}
                  style={type === t ? { borderColor:tc, color:tc, background:`${tc}12` } : {}}
                  onClick={() => setType(t)}>{t}</button>
              );
            })}
          </div>
          <label className="field-label">Title</label>
          <input className="field-input" placeholder="Post title…" value={title} autoFocus onChange={(e) => setTitle(e.target.value)} />
          <label className="field-label" style={{ marginTop:10 }}>Caption</label>
          <textarea className="field-textarea" rows={3} placeholder="Caption…" value={caption} onChange={(e) => setCaption(e.target.value)} />
          <label className="field-label" style={{ marginTop:10 }}>Media</label>
          <ImageDropZone images={images} onImagesChange={setImages} />
          <label className="field-label" style={{ marginTop:10 }}>Time</label>
          <input className="field-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <div className="modal-footer">
          <div/>
          <div className="modal-footer-right">
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={!title.trim()}
              onClick={() => onSave({ id:Date.now(), type, title:title.trim(), caption:caption.trim(), images, status:"scheduled", scheduledDate:dateStr, scheduledTime:time })}>
              Save Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Upcoming post card ─── */
function UpcomingCard({ post, config, platform, onPreview, onUpdate, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isScheduled = post.status === "scheduled";
  const isAwaiting  = post.status === "awaiting_approval";
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateLabel = post.scheduledDate
    ? (() => { const d = new Date(post.scheduledDate + "T12:00"); return `${d.toLocaleDateString("en-NZ", { weekday:"short", day:"numeric", month:"short" })}${post.scheduledTime ? " at " + post.scheduledTime + " NZT" : ""}`; })()
    : null;

  const games = schedule.map(g => ({ ...g, dateObj: parseDate(g.date) }));
  const todayDate = new Date(); todayDate.setHours(0,0,0,0);
  const nextGame = games.filter(g => g.dateObj >= todayDate).sort((a,b) => a.dateObj - b.dateObj)[0];
  const fmtDate = (ds) => { const d = new Date(ds + "T12:00"); return d.toLocaleDateString("en-NZ", { weekday:"short", day:"numeric", month:"short" }); };

  return (
    <div className="cop-upost-card">
      <div className="cop-upost-img-wrap">
        {post.images && post.images.length > 0
          ? <img src={post.images[0].url} alt="" className="cop-upost-img"/>
          : <div className="cop-upost-img-empty"><svg viewBox="0 0 24 24" fill="none" width="26" height="26" stroke="#d1d5db" strokeWidth="1.2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5" fill="#d1d5db"/><polyline points="21 15 16 10 5 21"/></svg></div>
        }
      </div>
      <div className="cop-upost-body">
        <div className="cop-upost-top-row">
          <div className="cop-upost-top-left">
            <span className={`cop-upost-status ${isScheduled ? "cop-status-ready" : "cop-status-pending"}`}>
              {isScheduled ? "READY TO PUBLISH" : "AWAITING APPROVAL"}
            </span>
            {post.type && (
              <span className="cop-upost-type-badge">{config.label} {post.type}</span>
            )}
          </div>
          <div className="sv-ucard-menu-wrap">
            <button className="cop-upost-menu" onClick={() => setMenuOpen(o => !o)}>⋮</button>
            {menuOpen && (
              <div className="sv-ucard-dropdown" onMouseLeave={() => setMenuOpen(false)}>
                <button onClick={() => { onPreview(post); setMenuOpen(false); }}>Preview</button>
                <button onClick={() => { onUpdate(post.id, "status", isAwaiting ? "draft" : "awaiting_approval"); setMenuOpen(false); }}>
                  {isAwaiting ? "Move to Draft" : "Send for Approval"}
                </button>
                <button className="sv-dropdown-danger" onClick={() => { onDelete(post.id); setMenuOpen(false); }}>Delete</button>
              </div>
            )}
          </div>
        </div>
        <div className="cop-upost-title">{post.title || "Untitled"}</div>
        {post.scheduledDate && (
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
        )}
      </div>
    </div>
  );
}

/* ─── Platform calendar with type-colored chips ─── */
function PlatformCalendar({ posts, config, platform, onCreatePost, onActionPost, onMovePost }) {
  const today = new Date();
  const [view, setView]             = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [createDate, setCreateDate] = useState(null);
  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const dim = new Date(year, month + 1, 0).getDate();
  const monthLabel = view.toLocaleDateString("en-US", { month:"long", year:"numeric" });
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= dim; d++) cells.push(d);
  const ds       = (d) => `${year}-${String(month + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  const isToday  = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  const dayPosts = (d) => posts.filter((p) => p.status === "scheduled" && p.scheduledDate === ds(d));

  // Drag-and-drop (pointer events — no React state during drag)
  const dragRef    = useRef(null);
  const ghostRef   = useRef(null);
  const dragOverEl = useRef(null);

  const clearDragOver = () => {
    if (dragOverEl.current) { dragOverEl.current.classList.remove("sv-cal-drag-over"); dragOverEl.current = null; }
  };

  const startChipDrag = (e, postId, title, chipColor) => {
    e.preventDefault();
    dragRef.current = postId;
    const ghost = document.createElement("div");
    ghost.textContent = title || "Post";
    ghost.style.cssText = `position:fixed;pointer-events:none;z-index:9999;background:${chipColor};color:#fff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:6px;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,0.3);`;
    document.body.appendChild(ghost);
    ghostRef.current = ghost;

    const onMove = (ev) => {
      ghost.style.left = (ev.clientX + 12) + "px";
      ghost.style.top  = (ev.clientY - 10) + "px";
      ghost.style.display = "none";
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      ghost.style.display = "";
      const cell = el && el.closest(".sv-cal-clickable");
      if (dragOverEl.current !== cell) {
        clearDragOver();
        if (cell) { cell.classList.add("sv-cal-drag-over"); dragOverEl.current = cell; }
      }
    };

    const onUp = (ev) => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      if (ghostRef.current) { document.body.removeChild(ghostRef.current); ghostRef.current = null; }
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      const cell = el && el.closest(".sv-cal-clickable");
      const newDate = cell && cell.dataset.date;
      clearDragOver();
      if (newDate && dragRef.current && onMovePost) {
        onMovePost(dragRef.current, newDate);
      }
      dragRef.current = null;
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  };

  return (
    <div className="sv-cal-wrap">
      <div className="sv-cal-header-row">
        <span className="cop-month-title">{monthLabel}</span>
        <div className="calendar-nav">
          <button className="cop-nav-btn" onClick={() => setView(new Date(year, month - 1, 1))}>‹</button>
          <button className="cop-nav-btn" onClick={() => setView(new Date(year, month + 1, 1))}>›</button>
        </div>
      </div>
      <div className="sv-cal-grid">
        {CAL_DAYS.map((d) => <div key={d} className="sv-cal-day-header">{d}</div>)}
        {cells.map((day, i) => {
          const dp = day ? dayPosts(day) : [];
          return (
            <div key={i}
              className={`sv-cal-cell ${day ? "sv-cal-clickable" : "sv-cal-empty"} ${isToday(day) ? "sv-cal-today" : ""}`}
              data-date={day ? ds(day) : undefined}
              onClick={() => day && setCreateDate(ds(day))}
            >
              {day && <span className="sv-cal-num">{day}</span>}
              <div className="sv-cal-chips">
                {dp.map((p) => {
                  const tc = TYPE_CHIP_COLORS[p.type] || config.color;
                  return (
                    <div key={p.id} className="sv-type-chip"
                      style={{ background:`${tc}15`, color:tc, borderLeft:`3px solid ${tc}` }}
                      onPointerDown={(e) => startChipDrag(e, p.id, p.title, tc)}
                      onClick={(e) => { e.stopPropagation(); onActionPost(p); }}>
                      <span className="sv-type-chip-label">{(p.type || "POST").toUpperCase()}</span>
                      <span className="sv-type-chip-title">{p.title || "Untitled"}</span>
                    </div>
                  );
                })}
                {day && <div className="sv-cal-add-hint">+</div>}
              </div>
            </div>
          );
        })}
      </div>
      <div className="cop-cal-footer">
        <a className="cop-link" href="#">View Full Calendar ›</a>
        <span className="cop-footer-note">
          <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="1.3"><circle cx="8" cy="8" r="6.5"/><path d="M1.5 8h13M8 1.5a9 9 0 0 1 0 13M8 1.5a9 9 0 0 0 0 13"/></svg>
          All times in NZT
        </span>
      </div>
      {createDate && (
        <CalCreateModal dateStr={createDate} config={config} platform={platform}
          onClose={() => setCreateDate(null)}
          onSave={(p) => { onCreatePost(p); setCreateDate(null); }} />
      )}
    </div>
  );
}

/* ─── Content Pipeline ─── */
function ContentPipeline({ posts, ideasCount }) {
  const drafting  = posts.filter((p) => p.status === "draft").length;
  const awaiting  = posts.filter((p) => p.status === "awaiting_approval").length;
  const scheduled = posts.filter((p) => p.status === "scheduled").length;
  const stages = [
    { label: "Ideas",             count: ideasCount, color: "#6366f1" },
    { label: "Drafting",          count: drafting,   color: "#f59e0b" },
    { label: "Awaiting Approval", count: awaiting,   color: "#f0904d" },
    { label: "Scheduled",         count: scheduled,  color: "#10b981" },
  ];
  return (
    <div className="cop-notes-card">
      <div className="cop-notes-head">
        <span className="cop-upcoming-label">CONTENT PIPELINE</span>
      </div>
      <div className="sv-pipeline-list">
        {stages.map((s) => (
          <div key={s.label} className="sv-pipeline-row">
            <span className="sv-pipeline-dot" style={{ background:s.color }}/>
            <span className="sv-pipeline-label">{s.label}</span>
            <span className="sv-pipeline-count">{s.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Platform week notes ─── */
function PlatformWeekNotes({ platform }) {
  const storageKey = `breakers-sv-notes-${platform}`;
  const [notes, setNotes]   = useState(() => {
    try { const s = localStorage.getItem(storageKey); if (s) return JSON.parse(s); } catch {}
    return DEFAULT_NOTES[platform] || [];
  });
  const [adding, setAdding] = useState(false);
  const [draft, setDraft]   = useState("");

  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(notes)); }, [notes]);

  const toggle  = (id) => setNotes((n) => n.map((note) => note.id === id ? { ...note, done: !note.done } : note));
  const addNote = () => {
    if (!draft.trim()) return;
    setNotes((n) => [...n, { id:Date.now(), text:draft.trim(), done:false }]);
    setDraft(""); setAdding(false);
  };

  return (
    <div className="cop-notes-card">
      <div className="cop-notes-head">
        <span className="cop-upcoming-label">WEEK AHEAD NOTES</span>
        <button className="cop-edit-btn" onClick={() => setAdding((a) => !a)}>
          <svg viewBox="0 0 16 16" fill="none" width="13" height="13" stroke="currentColor" strokeWidth="1.4"><path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z"/></svg>
        </button>
      </div>
      <div className="cop-notes-list">
        {notes.map((note) => (
          <div key={note.id} className="cop-note-row">
            <button className={`cop-note-check ${note.done ? "checked" : ""}`} onClick={() => toggle(note.id)}>
              {note.done && <svg viewBox="0 0 12 10" fill="none" width="10" height="8"><path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            </button>
            <div className={`cop-note-text ${note.done ? "cop-note-done" : ""}`}>{note.text}</div>
          </div>
        ))}
      </div>
      {adding ? (
        <div className="cop-note-add-form">
          <input className="cop-note-input" placeholder="Note…" value={draft} onChange={(e) => setDraft(e.target.value)} autoFocus/>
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

/* ─── Platform performance ─── */
function PlatformPerformance({ platform }) {
  const metrics = PLATFORM_PERF[platform] || [];
  return (
    <div className="cop-snapshot">
      <div className="cop-snapshot-head">
        <span className="cop-upcoming-label">PERFORMANCE SNAPSHOT</span>
        <span className="cop-snapshot-period">Last 30 days</span>
      </div>
      <div className="sv-perf-list">
        {metrics.map((m) => (
          <div key={m.label} className="sv-perf-row">
            <span className="sv-perf-label">{m.label}</span>
            <span className="sv-perf-value">{m.value}</span>
          </div>
        ))}
      </div>
      <a className="cop-link cop-view-report" href="#">
        <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="1.5"><path d="M2 14V8M7 14V4M12 14V9"/></svg>
        View Full Analytics ›
      </a>
    </div>
  );
}

/* ─── Content Ideas Bank ─── */
function ContentIdeasBank({ platform, config, ideas, setIdeas }) {
  const [adding, setAdding]     = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType]   = useState(config.types[0]);
  const [newDesc, setNewDesc]   = useState("");

  const addIdea = () => {
    if (!newTitle.trim()) return;
    setIdeas((prev) => [...prev, { id:Date.now(), type:newType, title:newTitle.trim(), description:newDesc.trim() }]);
    setNewTitle(""); setNewDesc(""); setNewType(config.types[0]); setAdding(false);
  };
  const deleteIdea = (id) => setIdeas((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="sv-ideas-bank">
      <div className="sv-ideas-bank-head">
        <span className="cop-upcoming-label">CONTENT IDEAS BANK</span>
        <a className="cop-link" href="#">View All Ideas ›</a>
      </div>
      <div className="sv-ideas-grid">
        {ideas.map((idea) => {
          const tc = TYPE_CHIP_COLORS[idea.type] || config.color;
          return (
            <div key={idea.id} className="sv-idea-card">
              <div className="sv-idea-top">
                <div className="sv-idea-icon" style={{ background:`${tc}18` }}>
                  <svg viewBox="0 0 24 24" fill="none" width="20" height="20" stroke={tc} strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 12h6M12 9v6"/>
                  </svg>
                </div>
                <button className="sv-idea-menu-btn" onClick={() => deleteIdea(idea.id)} title="Remove">✕</button>
              </div>
              <span className="sv-idea-type" style={{ color:tc }}>{idea.type}</span>
              <div className="sv-idea-title">{idea.title}</div>
              <div className="sv-idea-desc">{idea.description}</div>
            </div>
          );
        })}
        {adding ? (
          <div className="sv-idea-card sv-idea-form">
            <div className="npf-types" style={{ flexWrap:"wrap", marginBottom:8 }}>
              {config.types.map((t) => {
                const tc = TYPE_CHIP_COLORS[t] || config.color;
                return (
                  <button key={t} className={`npf-type ${newType === t ? "npf-type-on" : ""}`}
                    style={newType === t ? { borderColor:tc, color:tc, background:`${tc}12` } : {}}
                    onClick={() => setNewType(t)}>{t}</button>
                );
              })}
            </div>
            <input className="cop-note-input" placeholder="Idea title…" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} autoFocus/>
            <textarea className="cop-note-input" placeholder="Description…" rows={2} value={newDesc} onChange={(e) => setNewDesc(e.target.value)} style={{ resize:"none", marginTop:6 }}/>
            <div className="cop-note-add-btns" style={{ marginTop:8 }}>
              <button className="btn btn-primary btn-sm" onClick={addIdea} disabled={!newTitle.trim()}>Add</button>
              <button className="btn btn-ghost btn-sm" onClick={() => setAdding(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <div className="sv-idea-card sv-idea-new" onClick={() => setAdding(true)}>
            <div className="sv-idea-new-icon">
              <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke={config.color} strokeWidth="1.5">
                <circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>
              </svg>
            </div>
            <div className="sv-idea-new-label">New Idea</div>
            <div className="sv-idea-desc">Add a new content idea to the bank.</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Main SocialView ─── */
export default function SocialView({ platform, posts, setPosts }) {
  const config      = PLATFORM_CONFIG[platform];
  const allPosts    = posts || [];

  const [preview, setPreview]         = useState(null);
  const [calAction, setCalAction]     = useState(null);
  const [approving, setApproving]     = useState(null);
  const [showNewPost, setShowNewPost] = useState(false);
  const [editPost, setEditPost]       = useState(null);

  const [ideas, setIdeas] = useState(() => {
    try { const s = localStorage.getItem(`breakers-ideas-${platform}`); if (s) return JSON.parse(s); } catch {}
    return DEFAULT_IDEAS[platform] || [];
  });

  useEffect(() => {
    localStorage.setItem(`breakers-ideas-${platform}`, JSON.stringify(ideas));
  }, [ideas, platform]);

  const todayStr = new Date().toISOString().split("T")[0];
  const upcomingPosts = [...allPosts]
    .filter((p) => (p.status === "awaiting_approval" || p.status === "scheduled") && p.scheduledDate >= todayStr)
    .sort((a, b) => (a.scheduledDate + (a.scheduledTime||"00:00")).localeCompare(b.scheduledDate + (b.scheduledTime||"00:00")))
    .slice(0, 3);

  const now = new Date();
  const weekStart = new Date(now); weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7)); weekStart.setHours(0,0,0,0);
  const weekEnd = new Date(weekStart); weekEnd.setDate(weekStart.getDate() + 6);
  const awaitingCount  = allPosts.filter((p) => p.status === "awaiting_approval").length;
  const scheduledWeek  = allPosts.filter((p) => {
    if (p.status !== "scheduled" || !p.scheduledDate) return false;
    const d = new Date(p.scheduledDate + "T12:00"); return d >= weekStart && d <= weekEnd;
  }).length;
  const publishedWeek  = allPosts.filter((p) => {
    if (p.status !== "posted" || !p.scheduledDate) return false;
    const d = new Date(p.scheduledDate + "T12:00"); return d >= weekStart && d <= weekEnd;
  }).length;

  const savePost    = (post) => { setPosts((p) => [...(p || []), post]); setShowNewPost(false); };
  const saveEditPost = (post) => { setPosts((p) => p.map((x) => x.id === post.id ? post : x)); setEditPost(null); };
  const updatePost  = (id, field, value) => setPosts((p) => p.map((x) => x.id === id ? { ...x, [field]:value } : x));
  const deletePost  = (id) => setPosts((p) => p.filter((x) => x.id !== id));
  const moveToDraft = (id) => setPosts((p) => p.map((x) => x.id === id ? { ...x, status:"draft", scheduledDate:"", scheduledTime:"" } : x));
  const confirmApprove = (id, date, time) => {
    setPosts((p) => p.map((x) => x.id === id ? { ...x, status:"scheduled", scheduledDate:date, scheduledTime:time } : x));
    setApproving(null);
  };

  const statBoxes = [
    { label:"AWAITING APPROVAL",   value:awaitingCount, unit:"Posts",      icon:<svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3" strokeLinecap="round"/></svg> },
    { label:"SCHEDULED THIS WEEK", value:scheduledWeek, unit:"Posts",      icon:<svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> },
    { label:"PUBLISHED THIS WEEK", value:publishedWeek, unit:"Posts",      icon:<svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> },
    { label:"AVG ENGAGEMENT",      value:"8.3%",        unit:"This Month", icon:<svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg> },
  ];

  return (
    <div className="social-view">

      {/* ── Header banner ── */}
      <div className="sv-banner">
        <img src={teamBanner} alt="" className="sv-banner-bg"/>
        <div className="sv-banner-overlay"/>
        <div className="sv-banner-content">
          <div className="sv-banner-left">
            <div className="sv-banner-accent-bar"/>
            <div className="sv-banner-icon">{PLATFORM_ICONS_SVG[platform]}</div>
            <div className="sv-banner-text">
              <h1 className="sv-banner-title">{config.label.toUpperCase()}</h1>
              <p className="sv-banner-sub">PLATFORM OVERVIEW</p>
            </div>
          </div>
          <div className="sv-banner-actions">
            <button className="sv-banner-btn-primary" onClick={() => setShowNewPost(true)}>+ NEW POST</button>
            <button className="sv-banner-btn-ghost">
              <svg viewBox="0 0 20 20" fill="none" width="13" height="13" stroke="currentColor" strokeWidth="1.6" style={{ marginRight:6, verticalAlign:"middle", flexShrink:0 }}><rect x="1" y="3" width="18" height="16" rx="2"/><path d="M1 8h18M6 1v4M14 1v4"/></svg>
              CONTENT CALENDAR
            </button>
          </div>
        </div>
      </div>

      {/* ── Upcoming Posts ── */}
      <div className="cop-section-pad">
        <div className="sv-section-head">
          <span className="cop-upcoming-label">UPCOMING POSTS</span>
          <a className="cop-link" href="#">View All Posts ›</a>
        </div>
        <div className="sv-ucard-row">
          {upcomingPosts.map((post) => (
            <UpcomingCard key={post.id} post={post} config={config} platform={platform}
              onPreview={setPreview} onUpdate={updatePost} onDelete={deletePost}/>
          ))}
          {Array.from({ length: Math.max(0, 3 - upcomingPosts.length) }).map((_, i) => (
            <div key={`empty-${i}`} className="sv-ucard sv-ucard-empty">
              <div className="sv-ucard-empty-icon">
                <svg viewBox="0 0 24 24" fill="none" width="28" height="28" stroke="#d1d5db" strokeWidth="1.3">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v2M15 3v2"/>
                </svg>
              </div>
              <div className="sv-ucard-empty-text">No post scheduled</div>
              <div className="sv-ucard-empty-sub">Schedule your next post to keep the momentum going.</div>
              <button className="sv-ucard-new-btn" onClick={() => setShowNewPost(true)}>+ NEW POST</button>
            </div>
          ))}
        </div>
      </div>

      {/* ── Content Status (4 boxes) ── */}
      <div className="cop-section-pad">
        <span className="cop-upcoming-label" style={{ display:"block", marginBottom:12 }}>CONTENT STATUS</span>
        <div className="sv-status-row">
          {statBoxes.map((s, i) => (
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
      </div>

      {/* ── Calendar full width ── */}
      <div className="cop-section-pad">
        <PlatformCalendar posts={allPosts} config={config} platform={platform}
          onCreatePost={(p) => setPosts((prev) => [...(prev || []), p])}
          onActionPost={setCalAction}
          onMovePost={(postId, newDate) =>
            setPosts((prev) => prev.map((p) => p.id === postId ? { ...p, scheduledDate: newDate } : p))
          }/>
      </div>

      {/* ── Content Ideas Bank ── */}
      <div className="cop-section-pad" style={{ paddingBottom:32 }}>
        <ContentIdeasBank platform={platform} config={config} ideas={ideas} setIdeas={setIdeas}/>
      </div>

      {/* ── Modals ── */}
      {showNewPost && <NewPostModal config={config} platform={platform} onSave={savePost} onClose={() => setShowNewPost(false)}/>}
      {editPost    && <NewPostModal config={config} platform={platform} initialPost={editPost} onSave={saveEditPost} onClose={() => setEditPost(null)}/>}
      {preview     && <FeedMockup post={preview} platform={platform} config={config} onClose={() => setPreview(null)}/>}
      {approving   && <ScheduleModal post={approving} config={config} onConfirm={confirmApprove} onClose={() => setApproving(null)}/>}
      {calAction   && (
        <CalPostActionModal post={calAction} config={config}
          onClose={() => setCalAction(null)}
          onPreview={() => { setPreview(calAction); setCalAction(null); }}
          onEdit={() => { setEditPost(calAction); setCalAction(null); }}
          onMoveToDraft={() => { moveToDraft(calAction.id); setCalAction(null); }}
          onDelete={() => { deletePost(calAction.id); setCalAction(null); }}/>
      )}
    </div>
  );
}
