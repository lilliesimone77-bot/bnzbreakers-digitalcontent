import { useState } from "react";
import teamBanner from "../assets/team-banner.jpg";

const VENUE_MAPS = {
  "Spark Arena":                   "https://maps.google.com/?q=Spark+Arena,+Mahuhu+Crescent,+Auckland",
  "Pat Rafter Arena":              "https://maps.google.com/?q=Pat+Rafter+Arena,+Brisbane",
  "RAC Arena":                     "https://maps.google.com/?q=RAC+Arena,+Perth",
  "Adelaide Entertainment Centre": "https://maps.google.com/?q=Adelaide+Entertainment+Centre,+Adelaide",
  "AIS Arena":                     "https://maps.google.com/?q=AIS+Arena,+Canberra",
  "MyState Bank Arena":            "https://maps.google.com/?q=MyState+Bank+Arena,+Hobart",
  "Cairns Convention Centre":      "https://maps.google.com/?q=Cairns+Convention+Centre,+Cairns",
  "John Cain Arena":               "https://maps.google.com/?q=John+Cain+Arena,+Melbourne",
  "Silverdome":                    "https://maps.google.com/?q=Silverdome,+Launceston",
  "Qudos Bank Arena":              "https://maps.google.com/?q=Qudos+Bank+Arena,+Sydney",
  "WIN Entertainment Centre":      "https://maps.google.com/?q=WIN+Entertainment+Centre,+Wollongong",
  "State Basketball Centre":       "https://maps.google.com/?q=State+Basketball+Centre,+Melbourne",
};

const TEAM_LOGOS = {
  "Illawarra Hawks":              "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/66963031319e79df0e0aabfa_illawarra-hawks.svg",
  "Brisbane Bullets":             "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/682d365dad86edd44a233e1a_64a8b4ac0460ecc653ba08eb_Brisbane%20Bullets_POS.svg",
  "Perth Wildcats":               "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/6848cbb1cde2a05c18b0859a_per-light.png",
  "Cairns Taipans":               "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/682d36da6fe3087d991bcbad_67e36c0432231a34b1f2f528_cairns%20logo.svg",
  "Adelaide 36ers":               "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/64a8f60b23106e4e32c76e30_Adelaide%2036ers.svg",
  "Sydney Kings":                 "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/682d3603e573f4555a04eb02_64a8b55b0fdcdb0cb239d415_Sydney%20Kings_POS.svg",
  "Tasmania Jackjumpers":         "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/669630319dc780bacfe1d13b_tas-jackjumpers.svg",
  "Melbourne United":             "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/672047ef83103ddc45158ca4_mlb.webp",
  "South East Melbourne Phoenix": "https://cdn.prod.website-files.com/64a4f0de3648103ab3295afa/682d36033d7287710d738266_67ad4852c47dc318983fd9b3_64a8b5420fdcdb0cb239c5e9_South%20East%20Melbourne%20Phoenix_POS.svg",
};

const schedule = [
  { date: "Sun, September 20, 2026", home: true,  opponent: "Illawarra Hawks",              venue: "Spark Arena",                    time: "5:00pm"  },
  { date: "Tue, September 22, 2026", home: false, opponent: "Brisbane Bullets",              venue: "Pat Rafter Arena",               time: "9:30pm"  },
  { date: "Sat, September 26, 2026", home: false, opponent: "Perth Wildcats",                venue: "RAC Arena",                      time: "11:30pm" },
  { date: "Wed, September 30, 2026", home: true,  opponent: "Cairns Taipans",               venue: "Spark Arena",                    time: "8:30pm"  },
  { date: "Sun, October 04, 2026",   home: false, opponent: "Adelaide 36ers",               venue: "Adelaide Entertainment Centre",  time: "5:00pm"  },
  { date: "Sat, October 10, 2026",   home: false, opponent: "Perth Wildcats",               venue: "RAC Arena",                      time: "11:30pm" },
  { date: "Wed, October 14, 2026",   home: false, opponent: "Sydney Kings",                 venue: "AIS Arena",                      time: "9:30pm"  },
  { date: "Sun, October 18, 2026",   home: false, opponent: "Tasmania Jackjumpers",         venue: "MyState Bank Arena",             time: "5:00pm"  },
  { date: "Sun, October 25, 2026",   home: false, opponent: "Cairns Taipans",               venue: "Cairns Convention Centre",       time: "5:00pm"  },
  { date: "Fri, October 30, 2026",   home: true,  opponent: "Adelaide 36ers",               venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Mon, November 02, 2026",  home: false, opponent: "Melbourne United",             venue: "John Cain Arena",                time: "9:30pm"  },
  { date: "Fri, November 06, 2026",  home: false, opponent: "Tasmania Jackjumpers",         venue: "Silverdome",                     time: "9:30pm"  },
  { date: "Fri, November 13, 2026",  home: true,  opponent: "Brisbane Bullets",             venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Sun, November 15, 2026",  home: false, opponent: "Sydney Kings",                 venue: "Qudos Bank Arena",               time: "5:00pm"  },
  { date: "Wed, November 18, 2026",  home: true,  opponent: "South East Melbourne Phoenix", venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Sat, November 21, 2026",  home: false, opponent: "Melbourne United",             venue: "John Cain Arena",                time: "7:30pm"  },
  { date: "Fri, December 04, 2026",  home: true,  opponent: "Melbourne United",             venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Fri, December 11, 2026",  home: true,  opponent: "Sydney Kings",                 venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Fri, December 18, 2026",  home: true,  opponent: "Tasmania Jackjumpers",         venue: "TBC (Regional)",                 time: "7:30pm"  },
  { date: "Tue, December 22, 2026",  home: true,  opponent: "Brisbane Bullets",             venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Sun, December 27, 2026",  home: false, opponent: "Illawarra Hawks",              venue: "WIN Entertainment Centre",       time: "5:00pm"  },
  { date: "Thu, December 31, 2026",  home: false, opponent: "Cairns Taipans",               venue: "Cairns Convention Centre",       time: "9:30pm"  },
  { date: "Sun, January 03, 2027",   home: true,  opponent: "Perth Wildcats",               venue: "Spark Arena",                    time: "5:00pm"  },
  { date: "Fri, January 08, 2027",   home: true,  opponent: "Illawarra Hawks",              venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Sun, January 10, 2027",   home: false, opponent: "South East Melbourne Phoenix", venue: "State Basketball Centre",        time: "5:00pm"  },
  { date: "Fri, January 15, 2027",   home: false, opponent: "Perth Wildcats",               venue: "RAC Arena",                      time: "11:30pm" },
  { date: "Wed, January 20, 2027",   home: false, opponent: "Illawarra Hawks",              venue: "WIN Entertainment Centre",       time: "9:30pm"  },
  { date: "Sun, January 24, 2027",   home: true,  opponent: "Cairns Taipans",               venue: "Spark Arena",                    time: "5:00pm"  },
  { date: "Fri, January 29, 2027",   home: true,  opponent: "Melbourne United",             venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Thu, February 04, 2027",  home: true,  opponent: "South East Melbourne Phoenix", venue: "TBC (Regional)",                 time: "7:30pm"  },
  { date: "Sun, February 07, 2027",  home: true,  opponent: "Tasmania Jackjumpers",         venue: "Spark Arena",                    time: "5:00pm"  },
  { date: "Thu, February 11, 2027",  home: true,  opponent: "Sydney Kings",                 venue: "Spark Arena",                    time: "7:30pm"  },
  { date: "Sun, February 14, 2027",  home: false, opponent: "Adelaide 36ers",               venue: "Adelaide Entertainment Centre",  time: "5:00pm"  },
];

function parseDate(str) {
  return new Date(str.replace(/^[A-Za-z]+, /, ""));
}

const MONTHS = [
  { year: 2026, month: 8,  label: "September 2026" },
  { year: 2026, month: 9,  label: "October 2026"   },
  { year: 2026, month: 10, label: "November 2026"  },
  { year: 2026, month: 11, label: "December 2026"  },
  { year: 2027, month: 0,  label: "January 2027"   },
  { year: 2027, month: 1,  label: "February 2027"  },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function buildGameMap() {
  const map = {};
  schedule.forEach((g) => {
    const d = parseDate(g.date);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    map[key] = g;
  });
  return map;
}

const GAME_MAP = buildGameMap();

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
      <div className="home-banner">
        <img src={teamBanner} alt="BNZ Breakers" className="home-banner-img" />
        <div className="home-banner-overlay">
          <div className="home-banner-title">BNZ Breakers</div>
          <div className="home-banner-sub">NBL27 Season</div>
        </div>
      </div>

      <div className="view-header">
        <div>
          <h1>NBL 2027 Schedule</h1>
          <p className="view-subtitle">BNZ Breakers full season calendar</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="home-stats-row">
        <div className="home-stat-card">
          <div className="home-stat-num">{upcoming.length}</div>
          <div className="home-stat-label">Games Remaining</div>
        </div>
        <div className="home-stat-card">
          <div className="home-stat-num">{upcoming.filter((g) => g.home).length}</div>
          <div className="home-stat-label">Home Games Left</div>
        </div>
        <div className="home-stat-card">
          <div className="home-stat-num">{upcoming.filter((g) => !g.home).length}</div>
          <div className="home-stat-label">Away Games Left</div>
        </div>
        <div className="home-stat-card">
          <div className="home-stat-num">{past.length}</div>
          <div className="home-stat-label">Games Played</div>
        </div>
      </div>

      {/* Next game */}
      {nextGame && (
        <div className="next-game-card">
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
      )}

      {/* Calendar view */}
      <div className="schedule-section">
        <div className="section-heading">
          <span className="section-dot" style={{ background: "#38bdf8" }} />
          Season Calendar
          <div className="sched-cal-legend">
            <span className="legend-chip chip-home">H Home</span>
            <span className="legend-chip chip-away">A Away</span>
          </div>
        </div>
        <GameCalendar />
      </div>

      {/* Upcoming games table */}
      <div className="schedule-section">
        <div className="section-heading">
          <span className="section-dot" style={{ background: "#38bdf8" }} />
          Upcoming Games
          <span className="section-count">{upcoming.length}</span>
        </div>
        <div className="schedule-table-wrap">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>H/A</th>
                <th>Opponent</th>
                <th>Venue</th>
                <th>Time (NZT)</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.map((game, i) => (
                <tr key={i} className={game.home ? "home-row" : ""}>
                  <td className="date-cell">{game.date}</td>
                  <td>
                    <span className={`game-badge ${game.home ? "home-badge" : "away-badge"}`}>
                      {game.home ? "Home" : "Away"}
                    </span>
                  </td>
                  <td className="opponent-cell">
                    <div className="opponent-with-logo">
                      {TEAM_LOGOS[game.opponent] && (
                        <img src={TEAM_LOGOS[game.opponent]} alt={game.opponent} className="team-logo" />
                      )}
                      {game.opponent}
                    </div>
                  </td>
                  <td className="venue-cell">
                    {VENUE_MAPS[game.venue] ? (
                      <a href={VENUE_MAPS[game.venue]} target="_blank" rel="noopener noreferrer" className="venue-link">
                        {game.venue}
                      </a>
                    ) : game.venue}
                  </td>
                  <td>{game.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
