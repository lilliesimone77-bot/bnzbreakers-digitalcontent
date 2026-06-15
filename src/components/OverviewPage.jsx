import { useState } from "react";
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
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const PLATFORM_ICONS = { instagram: InstagramIcon, tiktok: TikTokIcon, facebook: FacebookIcon, linkedin: LinkedInIcon };

function DayDetailModal({ dateStr, socialPostsOnDay, onClose }) {
  const label = new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal day-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{label}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body" style={{ gap: 16 }}>
          {socialPostsOnDay.length === 0 && (
            <p style={{ color: "var(--text-muted)", textAlign: "center", padding: "24px 0" }}>No scheduled posts.</p>
          )}
          {socialPostsOnDay.map(({ platform, post }) => {
            const Icon = PLATFORM_ICONS[platform];
            const color = PLATFORM_COLORS[platform];
            return (
              <div key={`${platform}-${post.id}`} className="day-post-card" style={{ borderLeft: `3px solid ${color}` }}>
                <div className="day-post-platform" style={{ color }}>
                  <Icon /> {PLATFORM_LABELS[platform]}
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
        </div>
      </div>
    </div>
  );
}

export default function OverviewPage({ content, setContent, socialPosts }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [editing, setEditing] = useState(null);
  const [dayDetail, setDayDetail] = useState(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7; // Mon=0 … Sun=6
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
    const sp = socialOnDay(day);
    if (sp.length > 0) setDayDetail({ dateStr: dateStr(day), socialPostsOnDay: sp });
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
            <h1>Overview</h1>
            <p className="view-subtitle">All scheduled posts — click a date to see details</p>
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
            const clickable = social.length > 0;
            return (
              <div
                key={i}
                className={`calendar-cell ${day ? "" : "empty"} ${isToday(day) ? "today" : ""} ${clickable ? "has-social" : ""}`}
                onClick={() => day && clickable && handleDayClick(day)}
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
                  {drafts.map((post) => (
                    <div key={post.id} className="platform-post-card">
                      <div className="platform-post-status draft-dot" />
                      <div className="platform-post-body">
                        <div className="platform-post-title">{post.title || "Untitled"}</div>
                        <div className="platform-post-meta">
                          <span className="platform-post-type" style={{ color, background: `${color}15` }}>{post.type}</span>
                          <span className="platform-post-badge draft">Draft</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {scheduled.map((post) => (
                    <div key={post.id} className="platform-post-card">
                      <div className="platform-post-status scheduled-dot" style={{ background: color }} />
                      <div className="platform-post-body">
                        <div className="platform-post-title">{post.title || "Untitled"}</div>
                        <div className="platform-post-meta">
                          <span className="platform-post-type" style={{ color, background: `${color}15` }}>{post.type}</span>
                          <span className="platform-post-badge scheduled" style={{ color, background: `${color}15` }}>
                            {post.scheduledDate}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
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
        <DayDetailModal dateStr={dayDetail.dateStr} socialPostsOnDay={dayDetail.socialPostsOnDay} onClose={() => setDayDetail(null)} />
      )}
    </div>
  );
}
