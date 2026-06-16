import { useState } from "react";
import teamBanner from "../assets/team-banner.jpg";
import bnzLogo from "../assets/bnz-breakers-logo.png";
import { VENUE_MAPS, TEAM_LOGOS, schedule, parseDate, GAME_MAP } from "../data/schedule";

const MONTHS = [
  { year: 2026, month: 8,  label: "September 2026" },
  { year: 2026, month: 9,  label: "October 2026"   },
  { year: 2026, month: 10, label: "November 2026"  },
  { year: 2026, month: 11, label: "December 2026"  },
  { year: 2027, month: 0,  label: "January 2027"   },
  { year: 2027, month: 1,  label: "February 2027"  },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function GameCalendar() {
  const [monthIdx, setMonthIdx] = useState(() => {
    const now = new Date();
    const idx = MONTHS.findIndex(
      (m) => m.year === now.getFullYear() && m.month === now.getMonth()
    );
    return idx >= 0 ? idx : 0;
  });
  const [selected, setSelected] = useState(null);

  const { year, month, label } = MONTHS[monthIdx];
  const today = new Date();

  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7; // Mon=0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const getGame = (day) => day ? GAME_MAP[`${year}-${month}-${day}`] : null;

  const isToday = (day) =>
    day &&
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === day;

  const selectedGame = selected ? GAME_MAP[`${year}-${month}-${selected}`] : null;

  return (
    <div className="sched-cal-wrap">
      <div className="sched-cal-nav">
        <button
          className="sched-cal-nav-btn"
          onClick={() => { setMonthIdx((i) => Math.max(0, i - 1)); setSelected(null); }}
          disabled={monthIdx === 0}
        >‹</button>
        <span className="sched-cal-month-label">{label}</span>
        <button
          className="sched-cal-nav-btn"
          onClick={() => { setMonthIdx((i) => Math.min(MONTHS.length - 1, i + 1)); setSelected(null); }}
          disabled={monthIdx === MONTHS.length - 1}
        >›</button>
      </div>

      <div className="sched-cal-grid">
        {DAYS.map((d) => (
          <div key={d} className="sched-cal-day-header">{d}</div>
        ))}
        {cells.map((day, i) => {
          const game = getGame(day);
          const past = day && new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
          return (
            <div
              key={i}
              className={[
                "sched-cal-cell",
                !day ? "sched-cal-empty" : "",
                game ? "sched-cal-has-game" : "",
                isToday(day) ? "sched-cal-today" : "",
                selected === day ? "sched-cal-selected" : "",
                past && !game ? "sched-cal-past" : "",
              ].filter(Boolean).join(" ")}
              onClick={() => game && setSelected(selected === day ? null : day)}
            >
              {day && (
                <>
                  <span className="sched-cal-num">{day}</span>
                  {game && (
                    <div className={`sched-cal-game-chip ${game.home ? "chip-home" : "chip-away"}`}>
                      <span className="chip-ha">{game.home ? "H" : "A"}</span>
                      <span className="chip-opp">{game.opponent.split(" ").pop()}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {selectedGame && (
        <div className="sched-cal-detail">
          <div className="sched-detail-inner">
            {TEAM_LOGOS[selectedGame.opponent] && (
              <img src={TEAM_LOGOS[selectedGame.opponent]} alt={selectedGame.opponent} className="sched-detail-logo" />
            )}
            <div className="sched-detail-info">
              <div className="sched-detail-matchup">
                NZ Breakers <span className="sched-detail-vs">vs</span> {selectedGame.opponent}
              </div>
              <div className="sched-detail-meta">
                <span>{selectedGame.date}</span>
                <span className="meta-dot">·</span>
                <span>{selectedGame.time} NZT</span>
                <span className="meta-dot">·</span>
                {VENUE_MAPS[selectedGame.venue] ? (
                  <a href={VENUE_MAPS[selectedGame.venue]} target="_blank" rel="noopener noreferrer" className="venue-link">
                    {selectedGame.venue}
                  </a>
                ) : <span>{selectedGame.venue}</span>}
                <span className="meta-dot">·</span>
                <span className={`game-badge ${selectedGame.home ? "home-badge" : "away-badge"}`}>
                  {selectedGame.home ? "Home" : "Away"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const games = schedule.map((g) => ({ ...g, dateObj: parseDate(g.date) }));
  const upcoming = games.filter((g) => g.dateObj >= today).sort((a, b) => a.dateObj - b.dateObj);
  const past = games.filter((g) => g.dateObj < today);
  const nextGame = upcoming[0];

  return (
    <div className="home-page">
      {/* Header */}
      <div className="cop-header">
        <img src={teamBanner} alt="BNZ Breakers" className="cop-header-img" />
        <div className="cop-header-fade" />
        <div className="cop-header-content">
          <div>
            <h1 className="cop-header-title">NBL 2027 Schedule</h1>
            <p className="cop-header-sub">BNZ Breakers full season calendar</p>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="cop-section-pad">
        <div className="home-stats-row">
          <div className="home-stat-card">
            <div className="home-stat-num">{upcoming.length}</div>
            <div className="home-stat-label">Games Remaining</div>
          </div>
          <div className="home-stat-card">
            <div className="home-stat-num">{upcoming.filter((g) => g.home).length}</div>
            <div className="home-stat-label"><span className="ha-badge ha-badge-home">H</span> Home Games Left</div>
          </div>
          <div className="home-stat-card">
            <div className="home-stat-num">{upcoming.filter((g) => !g.home).length}</div>
            <div className="home-stat-label"><span className="ha-badge ha-badge-away">A</span> Away Games Left</div>
          </div>
          <div className="home-stat-card">
            <div className="home-stat-num">{past.length}</div>
            <div className="home-stat-label">Games Played</div>
          </div>
        </div>
      </div>

      {/* Next game */}
      {nextGame && (
        <div className="cop-section-pad">
          <div className="next-game-card">
            <div className="next-game-info">
              <div className="next-game-label">Next Game</div>
              <div className="next-game-matchup">
                <span className="next-game-team">NZ Breakers</span>
                <span className="next-game-vs">vs</span>
                <span className="next-game-team">{nextGame.opponent}</span>
              </div>
              <div className="next-game-meta">
                <span>{nextGame.date}</span>
                <span className="meta-dot">·</span>
                <span>{nextGame.time} NZT</span>
                <span className="meta-dot">·</span>
                <span>{nextGame.venue}</span>
                <span className="meta-dot">·</span>
                <span className={`game-badge ${nextGame.home ? "home-badge" : "away-badge"}`}>
                  {nextGame.home ? "Home" : "Away"}
                </span>
              </div>
            </div>
            <div className="next-game-logos">
              <img src={bnzLogo} alt="BNZ Breakers" className="next-game-logo" />
              {TEAM_LOGOS[nextGame.opponent] && (
                <img src={TEAM_LOGOS[nextGame.opponent]} alt={nextGame.opponent} className="next-game-logo" />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Calendar + right column */}
      <div className="cop-two-col cop-cal-row cop-section-pad">
        <div className="schedule-section">
          <div className="section-heading">
            <span className="section-dot" style={{ background: "#2563eb" }} />
            Season Calendar
            <div className="sched-cal-legend">
              <span className="legend-chip chip-home"><span className="chip-ha">H</span> Home</span>
              <span className="legend-chip chip-away"><span className="chip-ha">A</span> Away</span>
            </div>
          </div>
          <GameCalendar />
        </div>

        <div className="cop-right-panel">
          <div className="cop-notes-card">
            <div className="cop-notes-head">
              <span className="cop-upcoming-label">UPCOMING GAMES</span>
              <span className="section-count" style={{ fontSize: 12 }}>{upcoming.length}</span>
            </div>
            <div className="upcoming-games-table">
              <div className="ugt-row ugt-header">
                <span>Date</span><span>H/A</span><span>Opponent</span><span>Time (NZT)</span>
              </div>
              {upcoming.slice(0, 5).map((game, i) => (
                <div key={i} className="ugt-row">
                  <span className="ugt-date">{game.date.replace(/, \d{4}$/, "")}</span>
                  <span className={`ha-badge ${game.home ? "ha-badge-home" : "ha-badge-away"}`}>{game.home ? "H" : "A"}</span>
                  <span className="ugt-opponent">
                    {TEAM_LOGOS[game.opponent] && <img src={TEAM_LOGOS[game.opponent]} alt="" className="ugt-logo" />}
                    {game.opponent}
                  </span>
                  <span>{game.time}</span>
                </div>
              ))}
            </div>
            <a className="cop-link" href="#" style={{ display: "block", marginTop: 12 }}>View Full Schedule ›</a>
          </div>

          <div className="cop-notes-card">
            <span className="cop-upcoming-label">SEASON SUMMARY</span>
            <div className="season-summary-list">
              <div className="ss-row"><span>Home Record</span><strong>0 - 0</strong></div>
              <div className="ss-row"><span>Away Record</span><strong>0 - 0</strong></div>
              <div className="ss-row"><span>Points For</span><strong>0.0</strong></div>
              <div className="ss-row"><span>Points Against</span><strong>0.0</strong></div>
              <div className="ss-row"><span>Streak</span><strong>–</strong></div>
            </div>
            <a className="cop-link cop-view-report" href="#">
              <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="1.5"><path d="M2 14V8M7 14V4M12 14V9"/></svg>
              View Full Stats ›
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
