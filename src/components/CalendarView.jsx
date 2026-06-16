import { useState, useEffect, useRef } from "react";
import { GAME_MAP } from "../data/schedule";
import igLogo from "../assets/instagram-logo.png";
import ttLogo from "../assets/tiktok-logo.png";
import fbLogo from "../assets/facebook-logo.png";
import liLogo from "../assets/linkedin-logo.png";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* All months Jun 2026 → Feb 2027 */
const MONTHS = (() => {
  const out = [];
  let cur = new Date(2026, 5, 1);
  while (cur <= new Date(2027, 1, 28)) {
    out.push(new Date(cur));
    cur = new Date(cur.getFullYear(), cur.getMonth() + 1, 1);
  }
  return out;
})();

const EVENT_COLORS = {
  game:              "#33B3D1",
  instagram:         "#E1306C",
  tiktok:            "#fe2c55",
  facebook:          "#1877F2",
  linkedin:          "#0A66C2",
  deadline:          "#ef4444",
  launch:            "#10b981",
  meeting_internal:  "#8b5cf6",
  meeting_external:  "#f59e0b",
};

const PLATFORM_LOGOS   = { instagram: igLogo, tiktok: ttLogo, facebook: fbLogo, linkedin: liLogo };
const PLATFORM_LABELS  = { instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", linkedin: "LinkedIn" };

const DEFAULT_LAUNCH_DATES = [
  { id: 1, title: "Season Opener Campaign",   date: "2026-09-15" },
  { id: 2, title: "New Jersey Reveal",          date: "2026-10-20" },
  { id: 3, title: "Fan Appreciation Campaign",  date: "2026-12-01" },
  { id: 4, title: "Playoffs Awareness Push",    date: "2027-01-15" },
];

const DEFAULT_MEETINGS = [
  { id: 1, title: "Sponsor Review",           date: "2026-07-10", type: "internal" },
  { id: 2, title: "Brand Partner Briefing",   date: "2026-08-05", type: "external" },
  { id: 3, title: "Content Strategy Session", date: "2026-09-08", type: "internal" },
  { id: 4, title: "Media Partnership Call",   date: "2026-10-15", type: "external" },
  { id: 5, title: "Season Debrief",           date: "2027-02-20", type: "internal" },
];

export default function CalendarView({ content, socialPosts }) {
  const today = new Date();

  const [launchDates] = useState(() => {
    try { const s = localStorage.getItem("breakers-launch-dates"); if (s) return JSON.parse(s); } catch {}
    return DEFAULT_LAUNCH_DATES;
  });
  const [meetings] = useState(() => {
    try { const s = localStorage.getItem("breakers-meetings"); if (s) return JSON.parse(s); } catch {}
    return DEFAULT_MEETINGS;
  });

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [hoverSub, setHoverSub]       = useState(null); // "social" | "meetings"
  const filterRef = useRef();

  const [filters, setFilters] = useState({
    gameDays:    true,
    social:      { instagram: true, tiktok: true, facebook: true, linkedin: true },
    deadlines:   true,
    launchDates: true,
    meetings:    { internal: true, external: true },
  });

  /* Close filter dropdown on outside click */
  useEffect(() => {
    const handler = (e) => { if (filterRef.current && !filterRef.current.contains(e.target)) setFiltersOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleFilter    = (k)  => setFilters(f => ({ ...f, [k]: !f[k] }));
  const toggleSocial    = (p)  => setFilters(f => ({ ...f, social:   { ...f.social,   [p]: !f.social[p] } }));
  const toggleMeeting   = (t)  => setFilters(f => ({ ...f, meetings: { ...f.meetings, [t]: !f.meetings[t] } }));
  const allSocialOn     = Object.values(filters.social).every(Boolean);
  const allMeetingsOn   = Object.values(filters.meetings).every(Boolean);
  const toggleAllSocial   = () => { const v = !allSocialOn;   setFilters(f => ({ ...f, social:   Object.fromEntries(Object.keys(f.social).map(k   => [k, v])) })); };
  const toggleAllMeetings = () => { const v = !allMeetingsOn; setFilters(f => ({ ...f, meetings: Object.fromEntries(Object.keys(f.meetings).map(k => [k, v])) })); };

  const getEvents = (dateStr) => {
    const ev = [];

    /* Game Days */
    if (filters.gameDays) {
      const d = new Date(dateStr + "T12:00");
      const game = GAME_MAP[`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`];
      if (game) ev.push({ type: "game", color: EVENT_COLORS.game, label: `${game.home ? "HOME" : "AWAY"} · ${game.opponent.split(" ").slice(-1)[0]}` });
    }

    /* Social Posts */
    for (const platform of ["instagram", "tiktok", "facebook", "linkedin"]) {
      if (!filters.social[platform]) continue;
      (socialPosts?.[platform] || [])
        .filter(p => p.status === "scheduled" && p.scheduledDate === dateStr)
        .forEach(post => ev.push({ type: "social", platform, color: EVENT_COLORS[platform], label: post.title || "Untitled" }));
    }

    /* Deadlines */
    if (filters.deadlines) {
      (content || []).filter(item => item.dueDate === dateStr)
        .forEach(item => ev.push({ type: "deadline", color: EVENT_COLORS.deadline, label: item.title || "Deadline" }));
    }

    /* Launch Dates */
    if (filters.launchDates) {
      launchDates.filter(l => l.date === dateStr)
        .forEach(l => ev.push({ type: "launch", color: EVENT_COLORS.launch, label: l.title }));
    }

    /* Meetings */
    meetings.filter(m => m.date === dateStr).forEach(m => {
      if (m.type === "internal" && !filters.meetings.internal) return;
      if (m.type === "external" && !filters.meetings.external) return;
      const color = m.type === "internal" ? EVENT_COLORS.meeting_internal : EVENT_COLORS.meeting_external;
      ev.push({ type: "meeting", meetingType: m.type, color, label: m.title });
    });

    return ev;
  };

  /* Icon per event type */
  const EventIcon = ({ ev }) => {
    if (ev.type === "social" && ev.platform)
      return <img src={PLATFORM_LOGOS[ev.platform]} alt="" width="10" height="10" style={{ borderRadius:2, flexShrink:0 }}/>;
    if (ev.type === "game")
      return <span className="mc-ev-dot" style={{ background: ev.color }}/>;
    if (ev.type === "deadline")
      return <span className="mc-ev-icon" style={{ color: ev.color }}>!</span>;
    if (ev.type === "launch")
      return <span className="mc-ev-icon">🚀</span>;
    if (ev.type === "meeting")
      return <span className="mc-ev-icon" style={{ color: ev.color }}>●</span>;
    return null;
  };

  return (
    <div className="mc-page">

      {/* ── Header ── */}
      <div className="mc-header">
        <div>
          <h1 className="mc-title">MASTER CALENDAR</h1>
          <p className="mc-sub">Full business overview · June 2026 – February 2027</p>
        </div>

        {/* ── Filters ── */}
        <div className="mc-filter-wrap" ref={filterRef}>
          <button className="mc-filter-btn" onClick={() => setFiltersOpen(o => !o)}>
            <svg viewBox="0 0 20 20" fill="none" width="13" height="13" stroke="currentColor" strokeWidth="1.8"><path d="M3 5h14M6 10h8M9 15h2"/></svg>
            Filters
            <svg viewBox="0 0 10 6" fill="currentColor" width="9" height="9"><path d={filtersOpen ? "M9 5L5 1 1 5" : "M1 1l4 4 4-4"}/></svg>
          </button>

          {filtersOpen && (
            <div className="mc-filter-dropdown">
              <div className="mc-filter-heading">Filter By</div>

              {/* Game Days */}
              <div className="mc-filter-row">
                <label className="mc-filter-label">
                  <input type="checkbox" className="mc-cb" checked={filters.gameDays} onChange={() => toggleFilter("gameDays")}/>
                  <span className="mc-dot" style={{ background: EVENT_COLORS.game }}/>
                  Game Days
                </label>
              </div>

              {/* Social Posts */}
              <div className="mc-filter-row mc-filter-has-sub"
                onMouseEnter={() => setHoverSub("social")}
                onMouseLeave={() => setHoverSub(null)}>
                <label className="mc-filter-label">
                  <input type="checkbox" className="mc-cb" checked={allSocialOn} onChange={toggleAllSocial}/>
                  <span className="mc-dot" style={{ background: EVENT_COLORS.instagram }}/>
                  Social Posts
                  <span className="mc-arrow">›</span>
                </label>
                {hoverSub === "social" && (
                  <div className="mc-sub-panel">
                    <div className="mc-sub-heading">Platform</div>
                    {["instagram","tiktok","facebook","linkedin"].map(p => (
                      <label key={p} className="mc-filter-label mc-sub-item">
                        <input type="checkbox" className="mc-cb" checked={filters.social[p]} onChange={() => toggleSocial(p)}/>
                        <img src={PLATFORM_LOGOS[p]} alt={p} width="14" height="14" style={{ borderRadius:3, flexShrink:0 }}/>
                        {PLATFORM_LABELS[p]}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Deadlines */}
              <div className="mc-filter-row">
                <label className="mc-filter-label">
                  <input type="checkbox" className="mc-cb" checked={filters.deadlines} onChange={() => toggleFilter("deadlines")}/>
                  <span className="mc-dot" style={{ background: EVENT_COLORS.deadline }}/>
                  Deadlines
                </label>
              </div>

              {/* Launch Dates */}
              <div className="mc-filter-row">
                <label className="mc-filter-label">
                  <input type="checkbox" className="mc-cb" checked={filters.launchDates} onChange={() => toggleFilter("launchDates")}/>
                  <span className="mc-dot" style={{ background: EVENT_COLORS.launch }}/>
                  Launch Dates
                </label>
              </div>

              {/* Meetings */}
              <div className="mc-filter-row mc-filter-has-sub"
                onMouseEnter={() => setHoverSub("meetings")}
                onMouseLeave={() => setHoverSub(null)}>
                <label className="mc-filter-label">
                  <input type="checkbox" className="mc-cb" checked={allMeetingsOn} onChange={toggleAllMeetings}/>
                  <span className="mc-dot" style={{ background: EVENT_COLORS.meeting_internal }}/>
                  Meetings
                  <span className="mc-arrow">›</span>
                </label>
                {hoverSub === "meetings" && (
                  <div className="mc-sub-panel">
                    <div className="mc-sub-heading">Type</div>
                    <label className="mc-filter-label mc-sub-item">
                      <input type="checkbox" className="mc-cb" checked={filters.meetings.internal} onChange={() => toggleMeeting("internal")}/>
                      <span className="mc-dot" style={{ background: EVENT_COLORS.meeting_internal }}/>
                      Internal
                    </label>
                    <label className="mc-filter-label mc-sub-item">
                      <input type="checkbox" className="mc-cb" checked={filters.meetings.external} onChange={() => toggleMeeting("external")}/>
                      <span className="mc-dot" style={{ background: EVENT_COLORS.meeting_external }}/>
                      External
                    </label>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Legend ── */}
      <div className="mc-legend">
        {[
          { label: "Game Day",          color: EVENT_COLORS.game },
          { label: "Social Post",       color: EVENT_COLORS.instagram },
          { label: "Deadline",          color: EVENT_COLORS.deadline },
          { label: "Launch Date",       color: EVENT_COLORS.launch },
          { label: "Internal Meeting",  color: EVENT_COLORS.meeting_internal },
          { label: "External Meeting",  color: EVENT_COLORS.meeting_external },
        ].map(l => (
          <span key={l.label} className="mc-legend-item">
            <span className="mc-dot" style={{ background: l.color }}/>
            {l.label}
          </span>
        ))}
      </div>

      {/* ── Months (scrollable) ── */}
      <div className="mc-months">
        {MONTHS.map(monthDate => {
          const yr  = monthDate.getFullYear();
          const mo  = monthDate.getMonth();
          const lbl = monthDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
          const firstDow = (new Date(yr, mo, 1).getDay() + 6) % 7;
          const dim = new Date(yr, mo + 1, 0).getDate();
          const cells = [];
          for (let i = 0; i < firstDow; i++) cells.push(null);
          for (let d = 1; d <= dim; d++) cells.push(d);
          const ds      = d => `${yr}-${String(mo+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
          const isTdy   = d => d === today.getDate() && mo === today.getMonth() && yr === today.getFullYear();

          return (
            <div key={`${yr}-${mo}`} className="mc-month-block">
              <div className="mc-month-label">{lbl}</div>
              <div className="mc-grid">
                {DAYS.map(d => <div key={d} className="mc-day-hdr">{d}</div>)}
                {cells.map((day, i) => {
                  const events = day ? getEvents(ds(day)) : [];
                  return (
                    <div key={i} className={`mc-cell ${!day ? "mc-cell-empty" : ""} ${isTdy(day) ? "mc-cell-today" : ""}`}>
                      {day && <span className="mc-cell-num">{day}</span>}
                      <div className="mc-cell-events">
                        {events.map((ev, ei) => (
                          <div key={ei} className="mc-event"
                            style={{ background:`${ev.color}15`, color:ev.color, borderLeft:`3px solid ${ev.color}` }}>
                            <EventIcon ev={ev}/>
                            <span className="mc-event-label">{ev.label}</span>
                          </div>
                        ))}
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
  );
}
