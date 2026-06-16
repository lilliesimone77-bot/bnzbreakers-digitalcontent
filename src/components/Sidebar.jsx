import bnzLogo from "../assets/bnz-breakers-logo.png";
import igLogo from "../assets/instagram-logo.png";
import ttLogo from "../assets/tiktok-logo.png";
import fbLogo from "../assets/facebook-logo.png";
import liLogo from "../assets/linkedin-logo.png";

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V10.5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

const BasketballIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 2C12 2 8 7 8 12s4 10 4 10" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M12 2c0 0 4 5 4 10s-4 10-4 10" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M2 12h20" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3.5 7h17M3.5 17h17" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const IdeationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <path d="M9 21h6M10 17h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 3a7 7 0 0 1 4 12.7V17H8v-1.3A7 7 0 0 1 12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

const TodoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <rect x="3" y="5" width="3" height="3" rx="1" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 6.5h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <rect x="3" y="11" width="3" height="3" rx="1" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 12.5h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <rect x="3" y="17" width="3" height="3" rx="1" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 18.5h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const InsightsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <path d="M3 17l4-5 4 3 4-6 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 21h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const PlayersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <circle cx="12" cy="7" r="3" stroke="currentColor" strokeWidth="2"/>
    <path d="M5 20c0-3.31 3.13-6 7-6s7 2.69 7 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M9 10l-1 2M15 10l1 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const MessagesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

const SponsorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

const CampaignsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const ContentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M7 8h10M7 12h10M7 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const TeamIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <circle cx="9" cy="7" r="3" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="2"/>
    <path d="M2 20c0-3.31 3.13-6 7-6s7 2.69 7 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M19 14c1.93.5 3 1.93 3 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const InstagramIcon = () => <img src={igLogo} alt="Instagram" width="22" height="22" style={{ borderRadius: 6, display: "block" }} />;
const TikTokIcon   = () => <img src={ttLogo} alt="TikTok"    width="22" height="22" style={{ borderRadius: 6, display: "block" }} />;
const FacebookIcon = () => <img src={fbLogo} alt="Facebook"  width="22" height="22" style={{ borderRadius: 6, display: "block" }} />;
const LinkedInIcon = () => <img src={liLogo} alt="LinkedIn"  width="22" height="22" style={{ borderRadius: 6, display: "block" }} />;

export default function Sidebar({ view, setView }) {
  const navBtn = (id, label, Icon, color) => (
    <button
      key={id}
      className={`nav-item ${view === id ? "active" : ""}`}
      onClick={() => setView(id)}
    >
      <span className="nav-icon" style={color && view === id ? { color } : {}}>
        <Icon />
      </span>
      <span>{label}</span>
    </button>
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src={bnzLogo} alt="BNZ Breakers" className="sidebar-logo-img" />
      </div>

      <nav className="sidebar-nav">
        {navBtn("home",    "Home",             HomeIcon)}
        {navBtn("players", "Players",          PlayersIcon)}
        {navBtn("kanban",    "Content Overview",  BasketballIcon)}
        {navBtn("master-calendar", "Master Calendar", CalendarIcon)}

        <div className="nav-section-label">Social Channels</div>
        {navBtn("instagram", "Instagram", InstagramIcon, "#E1306C")}
        {navBtn("tiktok",    "TikTok",    TikTokIcon,    "#ffffff")}
        {navBtn("facebook",  "Facebook",  FacebookIcon,  "#1877F2")}
        {navBtn("linkedin",  "LinkedIn",  LinkedInIcon,  "#0A66C2")}

        <div className="nav-section-label">Sponsors</div>
        {navBtn("sponsor-campaigns", "Campaigns", CampaignsIcon)}
        {navBtn("sponsor-content",   "Content",   ContentIcon)}
        {navBtn("sponsor-calendar",  "Timeline",  CalendarIcon)}

        <div className="nav-section-label">Processes</div>
        {navBtn("ideation",  "Ideation", IdeationIcon)}
        {navBtn("todo",      "To Do",    TodoIcon)}
        {navBtn("messages",  "Messages", MessagesIcon)}
        {navBtn("insights",  "Insights", InsightsIcon)}
      </nav>

      <div className="sidebar-footer">
        <button
          className={`nav-item ${view === "team" ? "active" : ""}`}
          style={{ width: "100%", marginBottom: 8 }}
          onClick={() => setView("team")}
        >
          <span className="nav-icon"><TeamIcon /></span>
          <span>Team</span>
        </button>
        <div className="user-badge">
          <div className="user-avatar">LM</div>
          <div className="user-info">
            <div className="user-name">Lily Stewart</div>
            <div className="user-role">Content Manager</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
