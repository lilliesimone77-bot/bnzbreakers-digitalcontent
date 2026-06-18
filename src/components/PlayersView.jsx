import { useState, useEffect, useRef, useCallback } from "react";
import teamBanner from "../assets/team-banner.jpg";

/* ─────────────────────────────────────────────
   ROSTER DATA  (2025/26 Season)
───────────────────────────────────────────── */
const PLAYERS = [
  {
    id: 1, name: "Parker Jackson-Cartwright", number: 5, position: "Guard",
    role: "Captain", nationality: "American", flag: "🇺🇸",
    height: "183cm", weight: "84kg", age: 27,
    bio: "The heartbeat of the BNZ Breakers. Parker Jackson-Cartwright's elite court vision, explosive first step and relentless leadership have established him as one of the most dangerous point guards in the NBL. A former NBL Champion, PJC continues to raise the bar for New Zealand basketball.",
    career: ["NBL Champion 2021–22", "NBL Most Valuable Player 2023", "NBL All-Star Five 2022, 2023, 2024", "NBL Finals MVP 2022"],
    images: ["https://images.dc.prod.cloud.atriumsports.com/b1sjj/7dbf7b9311c94e95865754281375f5b0?size=800&format=webp"],
    stats: { ppg: 19.4, rpg: 4.1, apg: 6.8, spg: 1.7, bpg: 0.3, fgp: 46.2 },
    recentGames: [
      { date: "Jun 15", opp: "SEM", pts: 22, reb: 5, ast: 9, out: "W" },
      { date: "Jun 12", opp: "BRN", pts: 18, reb: 3, ast: 7, out: "L" },
      { date: "Jun 8",  opp: "ADL", pts: 25, reb: 4, ast: 8, out: "W" },
      { date: "Jun 5",  opp: "MEL", pts: 16, reb: 6, ast: 5, out: "W" },
      { date: "Jun 1",  opp: "PER", pts: 21, reb: 4, ast: 6, out: "W" },
    ],
  },
  {
    id: 2, name: "Carlin Davison", number: 3, position: "Forward",
    nationality: "Australian", flag: "🇦🇺",
    height: "196cm", weight: "96kg", age: 29,
    bio: "A fierce competitor and defensive anchor, Carlin Davison brings elite athleticism and versatility to the Breakers frontcourt. His ability to guard multiple positions and contribute in transition makes him a cornerstone of the team's identity.",
    career: ["NBL All-Defensive Team 2024", "2× NBL Finalist", "Australian Junior Representative"],
    images: ["https://images.dc.prod.cloud.atriumsports.com/b1sjj/a2bfdaa1448042ef80542d35b8431e1c?size=800&format=webp"],
    stats: { ppg: 10.4, rpg: 5.2, apg: 1.8, spg: 0.7, bpg: 0.5, fgp: 48.1 },
    recentGames: [
      { date: "Jun 15", opp: "SEM", pts: 12, reb: 7, ast: 2, out: "W" },
      { date: "Jun 12", opp: "BRN", pts: 8,  reb: 4, ast: 1, out: "L" },
      { date: "Jun 8",  opp: "ADL", pts: 14, reb: 6, ast: 3, out: "W" },
      { date: "Jun 5",  opp: "MEL", pts: 9,  reb: 5, ast: 2, out: "W" },
      { date: "Jun 1",  opp: "PER", pts: 11, reb: 4, ast: 1, out: "W" },
    ],
  },
  {
    id: 3, name: "Dejan Vasiljevic", number: 14, position: "Guard",
    nationality: "Australian / Croatian", flag: "🇦🇺🇭🇷",
    height: "196cm", weight: "90kg", age: 28,
    bio: "A sharpshooter with European flair, Dejan Vasiljevic is one of the most skilled perimeter creators in the NBL. His combination of deep range shooting and pick-and-roll mastery gives the Breakers a potent secondary playmaker.",
    career: ["NBL All-Star Five 2024", "Croatian National Team Representative", "NBL Leading Three-Point Percentage 2023"],
    images: ["https://images.dc.prod.cloud.atriumsports.com/b1sjj/c8fdd607eed34a04ab27798ae5775113?size=800&format=webp"],
    stats: { ppg: 11.3, rpg: 2.1, apg: 5.6, spg: 0.8, bpg: 0.1, fgp: 44.7 },
    recentGames: [
      { date: "Jun 15", opp: "SEM", pts: 15, reb: 2, ast: 6, out: "W" },
      { date: "Jun 12", opp: "BRN", pts: 9,  reb: 3, ast: 5, out: "L" },
      { date: "Jun 8",  opp: "ADL", pts: 13, reb: 1, ast: 7, out: "W" },
      { date: "Jun 5",  opp: "MEL", pts: 8,  reb: 2, ast: 4, out: "W" },
      { date: "Jun 1",  opp: "PER", pts: 12, reb: 3, ast: 6, out: "W" },
    ],
  },
  {
    id: 4, name: "Izayah Le'Afa", number: 8, position: "Guard",
    nationality: "New Zealander", flag: "🇳🇿",
    height: "191cm", weight: "88kg", age: 24,
    bio: "Izayah Le'Afa is the pride of New Zealand basketball. His explosive athleticism, relentless motor and deep defensive commitment make him one of the most exciting Kiwi talents in the NBL. A local hero who plays with the heart of a champion.",
    career: ["NZ Tall Blacks Representative", "NBL Rising Star Nominee 2023", "NZNBL Champion"],
    images: ["https://images.dc.prod.cloud.atriumsports.com/b1sjj/f7e799f028f7420a86d41b19b35b5631?size=800&format=webp"],
    stats: { ppg: 9.8, rpg: 2.5, apg: 3.1, spg: 1.1, bpg: 0.2, fgp: 43.2 },
    recentGames: [
      { date: "Jun 15", opp: "SEM", pts: 11, reb: 3, ast: 4, out: "W" },
      { date: "Jun 12", opp: "BRN", pts: 7,  reb: 2, ast: 2, out: "L" },
      { date: "Jun 8",  opp: "ADL", pts: 13, reb: 3, ast: 5, out: "W" },
      { date: "Jun 5",  opp: "MEL", pts: 8,  reb: 1, ast: 3, out: "W" },
      { date: "Jun 1",  opp: "PER", pts: 10, reb: 4, ast: 2, out: "W" },
    ],
  },
  {
    id: 5, name: "Kouat Noi", number: 35, position: "Forward",
    nationality: "South Sudanese-Australian", flag: "🇸🇸🇦🇺",
    height: "201cm", weight: "97kg", age: 26,
    bio: "An elite wing athlete with a rare blend of length, speed and skill. Kouat Noi's versatility allows him to guard all five positions while attacking the basket with devastating efficiency in transition. A future NBL star.",
    career: ["NBL All-Rookie Team 2022", "Australian Junior National Team", "NBL Slam Dunk Finalist 2023"],
    images: ["https://images.dc.prod.cloud.atriumsports.com/b1sjj/c8556d4e467c402b9fe29345edd5a7c5?size=800&format=webp"],
    stats: { ppg: 14.6, rpg: 7.6, apg: 1.2, spg: 0.6, bpg: 0.8, fgp: 51.3 },
    recentGames: [
      { date: "Jun 15", opp: "SEM", pts: 18, reb: 9, ast: 1, out: "W" },
      { date: "Jun 12", opp: "BRN", pts: 12, reb: 6, ast: 2, out: "L" },
      { date: "Jun 8",  opp: "ADL", pts: 16, reb: 8, ast: 1, out: "W" },
      { date: "Jun 5",  opp: "MEL", pts: 14, reb: 7, ast: 0, out: "W" },
      { date: "Jun 1",  opp: "PER", pts: 11, reb: 5, ast: 2, out: "W" },
    ],
  },
  {
    id: 6, name: "Thomas Abercrombie", number: 11, position: "Guard",
    nationality: "New Zealander", flag: "🇳🇿",
    height: "198cm", weight: "93kg", age: 35,
    bio: "A Breakers legend and iconic figure in New Zealand basketball. Thomas Abercrombie's veteran leadership, knockdown shooting and big-game experience remain invaluable assets. A fierce competitor who leads by example every night.",
    career: ["NBL Champion 2011, 2012, 2022", "NZ Tall Blacks Representative", "NBL All-Star Five 2014, 2015", "Breakers All-Time Leading Scorer"],
    images: [null],
    stats: { ppg: 8.3, rpg: 2.7, apg: 2.6, spg: 0.9, bpg: 0.2, fgp: 42.8 },
    recentGames: [
      { date: "Jun 15", opp: "SEM", pts: 10, reb: 3, ast: 3, out: "W" },
      { date: "Jun 12", opp: "BRN", pts: 6,  reb: 2, ast: 2, out: "L" },
      { date: "Jun 8",  opp: "ADL", pts: 9,  reb: 4, ast: 3, out: "W" },
      { date: "Jun 5",  opp: "MEL", pts: 8,  reb: 2, ast: 2, out: "W" },
      { date: "Jun 1",  opp: "PER", pts: 7,  reb: 3, ast: 2, out: "W" },
    ],
  },
  {
    id: 7, name: "Reuben Te Rangi", number: 21, position: "Forward",
    nationality: "New Zealander", flag: "🇳🇿",
    height: "198cm", weight: "95kg", age: 32,
    bio: "One of the most beloved players in Breakers history. Reuben Te Rangi's experience, two-way versatility and Kiwi spirit are the cultural backbone of the team. His impact extends far beyond the box score.",
    career: ["NBL Champion 2021–22", "NZ Tall Blacks Representative", "3× NBL Finalist", "NBL All-Star Five 2020"],
    images: ["https://images.dc.prod.cloud.atriumsports.com/b1sjj/03c780624e6f417e92c1e7750494247d?size=800&format=webp"],
    stats: { ppg: 7.5, rpg: 3.8, apg: 1.5, spg: 0.8, bpg: 0.3, fgp: 45.6 },
    recentGames: [
      { date: "Jun 15", opp: "SEM", pts: 9,  reb: 4, ast: 2, out: "W" },
      { date: "Jun 12", opp: "BRN", pts: 6,  reb: 3, ast: 1, out: "L" },
      { date: "Jun 8",  opp: "ADL", pts: 8,  reb: 5, ast: 2, out: "W" },
      { date: "Jun 5",  opp: "MEL", pts: 7,  reb: 4, ast: 1, out: "W" },
      { date: "Jun 1",  opp: "PER", pts: 6,  reb: 3, ast: 2, out: "W" },
    ],
  },
  {
    id: 8, name: "Sam Mennenga", number: 41, position: "Centre",
    nationality: "New Zealander", flag: "🇳🇿",
    height: "208cm", weight: "108kg", age: 22,
    bio: "New Zealand's next great big man. Sam Mennenga's extraordinary length, elite rim protection and explosive athleticism mark him as one of the most promising centres in the Southern Hemisphere. A future cornerstone of the Tall Blacks.",
    career: ["NBL Rising Star 2024", "NZ Tall Blacks Debut 2023", "NZNBL Champion", "NBL All-Rookie Team 2024"],
    images: ["https://images.dc.prod.cloud.atriumsports.com/b1sjj/43413a31fe87455785f3d851a9f769ca?size=800&format=webp"],
    stats: { ppg: 6.2, rpg: 5.4, apg: 0.8, spg: 0.3, bpg: 1.2, fgp: 54.1 },
    recentGames: [
      { date: "Jun 15", opp: "SEM", pts: 8,  reb: 6, ast: 1, out: "W" },
      { date: "Jun 12", opp: "BRN", pts: 4,  reb: 5, ast: 0, out: "L" },
      { date: "Jun 8",  opp: "ADL", pts: 7,  reb: 7, ast: 1, out: "W" },
      { date: "Jun 5",  opp: "MEL", pts: 6,  reb: 4, ast: 1, out: "W" },
      { date: "Jun 1",  opp: "PER", pts: 5,  reb: 5, ast: 0, out: "W" },
    ],
  },
];

/* ─────────────────────────────────────────────
   INDIGENOUS PATTERN SVGs
───────────────────────────────────────────── */

/* Kōwhaiwhai — traditional Māori rafter scroll pattern */
function Kowhaiwhai({ className }) {
  const units = [0,1,2,3,4,5,6,7,8,9,10,11];
  return (
    <svg className={className} viewBox="0 0 960 48" preserveAspectRatio="xMidYMid slice" fill="none">
      {units.map(i => {
        const x = i * 80;
        return (
          <g key={i} transform={`translate(${x},0)`}>
            <path d={`M0,24 C8,6 22,2 32,10 C42,18 42,30 32,38 C22,46 8,42 0,24 Z`}
              stroke="rgba(51,179,209,0.18)" strokeWidth="1.2" fill="rgba(51,179,209,0.04)"/>
            <path d={`M40,24 C48,6 62,2 72,10 C82,18 82,30 72,38 C62,46 48,42 40,24 Z`}
              stroke="rgba(51,179,209,0.18)" strokeWidth="1.2" fill="rgba(51,179,209,0.04)"/>
            <line x1="32" y1="24" x2="40" y2="24" stroke="rgba(51,179,209,0.12)" strokeWidth="1"/>
            <circle cx="16" cy="24" r="4" stroke="rgba(51,179,209,0.2)" strokeWidth="1" fill="none"/>
            <circle cx="56" cy="24" r="4" stroke="rgba(51,179,209,0.2)" strokeWidth="1" fill="none"/>
          </g>
        );
      })}
    </svg>
  );
}

/* Mangōpare — hammerhead shark (strength & resilience) */
function Mangopare({ className }) {
  return (
    <svg className={className} viewBox="0 0 320 120" fill="none">
      {/* Body */}
      <path d="M60,60 C90,40 160,35 220,45 C260,52 290,58 310,60 C290,62 260,68 220,75 C160,85 90,80 60,60 Z"
        fill="rgba(51,179,209,0.06)" stroke="rgba(51,179,209,0.1)" strokeWidth="1"/>
      {/* T-shaped head */}
      <path d="M60,60 C50,45 30,40 10,45 C5,47 2,52 2,60 C2,68 5,73 10,75 C30,80 50,75 60,60 Z"
        fill="rgba(51,179,209,0.05)" stroke="rgba(51,179,209,0.1)" strokeWidth="1"/>
      {/* Dorsal fin */}
      <path d="M160,42 L170,12 L180,42 Z" fill="rgba(51,179,209,0.06)" stroke="rgba(51,179,209,0.08)" strokeWidth="1"/>
      {/* Tail */}
      <path d="M295,58 L315,38 L320,60 L315,82 L295,62 Z" fill="rgba(51,179,209,0.06)" stroke="rgba(51,179,209,0.08)" strokeWidth="1"/>
      {/* Pectoral fins */}
      <path d="M120,48 L110,22 L140,48 Z" fill="rgba(51,179,209,0.04)" stroke="rgba(51,179,209,0.07)" strokeWidth="1"/>
      <path d="M120,72 L110,98 L140,72 Z" fill="rgba(51,179,209,0.04)" stroke="rgba(51,179,209,0.07)" strokeWidth="1"/>
      {/* Eye */}
      <circle cx="28" cy="57" r="3" fill="rgba(51,179,209,0.15)"/>
    </svg>
  );
}

/* Manu — bird in flight (unity, navigation, determination) */
function Manu({ className }) {
  return (
    <svg className={className} viewBox="0 0 160 80" fill="none">
      {/* Main body */}
      <path d="M80,40 C76,37 70,36 65,38 C60,40 58,44 60,48 C62,52 68,53 74,50 C80,47 82,43 80,40 Z"
        fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8"/>
      {/* Left wing spread */}
      <path d="M70,42 C55,35 35,28 15,32 C5,34 0,40 5,44 C12,50 30,46 50,44 C60,43 68,42 70,42 Z"
        fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.09)" strokeWidth="0.8"/>
      {/* Right wing spread */}
      <path d="M88,42 C103,35 123,28 143,32 C153,34 158,40 153,44 C146,50 128,46 108,44 C98,43 90,42 88,42 Z"
        fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.09)" strokeWidth="0.8"/>
      {/* Wing details */}
      <path d="M70,42 C60,38 45,32 30,34" stroke="rgba(255,255,255,0.06)" strokeWidth="0.6"/>
      <path d="M70,42 C58,40 42,36 25,38" stroke="rgba(255,255,255,0.05)" strokeWidth="0.6"/>
      <path d="M88,42 C98,38 113,32 128,34" stroke="rgba(255,255,255,0.06)" strokeWidth="0.6"/>
      <path d="M88,42 C100,40 116,36 133,38" stroke="rgba(255,255,255,0.05)" strokeWidth="0.6"/>
      {/* Head & beak */}
      <path d="M78,37 C80,33 84,31 87,33 C90,35 90,40 87,42" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" fill="none"/>
      {/* Tail */}
      <path d="M62,48 C56,54 52,60 48,65 M62,48 C58,56 56,62 52,68 M62,48 C60,58 60,64 58,70"
        stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" strokeLinecap="round"/>
    </svg>
  );
}

/* Large kōwhaiwhai corner treatment */
function KoruCorner({ className }) {
  return (
    <svg className={className} viewBox="0 0 300 300" fill="none">
      {/* Large outer koru */}
      <path d="M290,290 C290,170 200,80 100,80 C0,80 -80,160 -60,270 C-40,360 60,420 160,400 C250,382 310,310 290,240 C270,170 200,130 140,140 C80,150 50,200 70,250 C85,292 130,310 170,295 C205,282 218,248 205,220 C192,192 162,182 140,192 C120,200 114,222 126,238"
        stroke="rgba(51,179,209,0.08)" strokeWidth="18" strokeLinecap="round" fill="none"/>
      {/* Inner tight spiral */}
      <path d="M126,238 C134,248 148,248 156,240 C164,232 162,218 152,212"
        stroke="rgba(51,179,209,0.08)" strokeWidth="18" strokeLinecap="round" fill="none"/>
      {/* Second koru */}
      <path d="M260,260 C260,190 205,135 145,145 C90,155 58,210 75,268 C88,312 135,338 180,324"
        stroke="rgba(51,179,209,0.05)" strokeWidth="10" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

/* ─────────────────────────────────────────────
   PLAYER CARD IMAGE CAROUSEL
───────────────────────────────────────────── */
function PlayerCardCarousel({ images }) {
  const validImages = (images || []).filter(Boolean);
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const hovering = useRef(false);
  const timerRef = useRef(null);

  const advance = useCallback(() => {
    if (hovering.current || validImages.length <= 1) return;
    setFading(true);
    setTimeout(() => { setIdx(i => (i + 1) % validImages.length); setFading(false); }, 500);
  }, [validImages.length]);

  useEffect(() => {
    if (validImages.length <= 1) return;
    timerRef.current = setInterval(advance, 5000);
    return () => clearInterval(timerRef.current);
  }, [advance, validImages.length]);

  const handleMouseEnter = () => { hovering.current = true; clearInterval(timerRef.current); };
  const handleMouseLeave = () => {
    hovering.current = false;
    timerRef.current = setInterval(advance, 5000);
  };

  if (!validImages.length) {
    return <div className="plvc-no-img"><span className="plvc-no-img-icon">📸</span></div>;
  }

  return (
    <div className="plvc-carousel" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <img
        key={idx}
        src={validImages[idx]}
        alt=""
        className={`plvc-img ${fading ? "plvc-fading" : ""}`}
      />
      {validImages.length > 1 && (
        <div className="plvc-dots">
          {validImages.map((_, i) => (
            <span key={i} className={`plvc-dot ${i === idx ? "plvc-dot-on" : ""}`}/>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   FEATURED HERO (auto-rotates every 5s)
───────────────────────────────────────────── */
function FeaturedHero({ players, idx, setIdx }) {
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);

  const goTo = (i) => {
    setFading(true);
    setTimeout(() => { setIdx(i); setFading(false); }, 400);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setFading(true);
      setTimeout(() => { setIdx(i => (i + 1) % players.length); setFading(false); }, 400);
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, [players.length, setIdx]);

  const p = players[idx];
  const img = (p.images || []).filter(Boolean)[0];

  return (
    <div className="plvh-wrap">
      {/* Background team photo */}
      <img src={teamBanner} alt="" className="plvh-bg"/>
      <div className="plvh-gradient"/>

      {/* Indigenous patterns */}
      <KoruCorner className="plvh-koru-corner"/>
      <Mangopare className="plvh-mangopare"/>
      <Manu className="plvh-manu"/>
      <Kowhaiwhai className="plvh-kowhaiwhai-bottom"/>

      <div className={`plvh-body ${fading ? "plvh-fade-out" : "plvh-fade-in"}`}>
        {/* Left — player visual */}
        <div className="plvh-left">
          <div className="plvh-jersey-bg">#{p.number}</div>
          {img
            ? <img src={img} alt={p.name} className="plvh-player-img"/>
            : <div className="plvh-player-placeholder">
                <span>{p.name.split(" ").map(n => n[0]).join("").slice(0,2)}</span>
              </div>
          }
        </div>

        {/* Centre — info */}
        <div className="plvh-centre">
          {p.role && <div className="plvh-role-badge">{p.role}</div>}
          <div className="plvh-name">{p.name.toUpperCase()}</div>
          <div className="plvh-pos-row">
            <span className="plvh-number">#{p.number}</span>
            <span className="plvh-sep">•</span>
            <span className="plvh-position">{p.position.toUpperCase()}</span>
          </div>
          <div className="plvh-details-row">
            <span className="plvh-detail">{p.flag} {p.nationality}</span>
            <span className="plvh-detail">{p.height}</span>
            <span className="plvh-detail">{p.weight}</span>
            <span className="plvh-detail">{p.age} YRS</span>
          </div>
          <div className="plvh-divider"/>
          {/* Rotation dots */}
          <div className="plvh-dots">
            {players.map((_, i) => (
              <button key={i} className={`plvh-dot ${i === idx ? "plvh-dot-on" : ""}`}
                onClick={() => goTo(i)}/>
            ))}
          </div>
        </div>

        {/* Right — season stats */}
        <div className="plvh-right">
          <div className="plvh-stats-label">2025/26 SEASON STATS</div>
          <div className="plvh-stats-grid">
            {[
              { val: p.stats.ppg, lbl: "PPG" },
              { val: p.stats.apg, lbl: "APG" },
              { val: p.stats.rpg, lbl: "RPG" },
              { val: p.stats.spg, lbl: "SPG" },
            ].map(s => (
              <div key={s.lbl} className="plvh-stat">
                <div className="plvh-stat-val">{s.val}</div>
                <div className="plvh-stat-lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TEAM SUMMARY ROW
───────────────────────────────────────────── */
function TeamSummary({ players }) {
  const avgAge = (players.reduce((s, p) => s + p.age, 0) / players.length).toFixed(1);
  const avgHt  = Math.round(players.reduce((s, p) => s + parseInt(p.height), 0) / players.length);
  const nats   = new Set(players.flatMap(p => p.nationality.split(" / "))).size;

  const items = [
    { icon: <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke="currentColor" strokeWidth="1.5"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-3.31 3.13-6 7-6s7 2.69 7 6"/><path d="M19 14c1.93.5 3 1.93 3 3.5"/></svg>, val: players.length, lbl: "PLAYERS" },
    { icon: <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="5"/><path d="M12 13v8M8 17h8"/></svg>, val: avgAge, lbl: "AVG AGE" },
    { icon: <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20M8 6h8M9 18h6"/><path d="M5 10h14" strokeDasharray="2 2"/></svg>, val: `${avgHt}cm`, lbl: "AVG HEIGHT" },
    { icon: <svg viewBox="0 0 24 24" fill="none" width="24" height="24" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/></svg>, val: nats, lbl: "NATIONALITIES" },
  ];

  return (
    <div className="plvs-strip">
      {items.map((s, i) => (
        <div key={i} className="plvs-item">
          <div className="plvs-icon">{s.icon}</div>
          <div>
            <div className="plvs-val">{s.val}</div>
            <div className="plvs-lbl">{s.lbl}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   PLAYER CARD
───────────────────────────────────────────── */
function PlayerCard({ player: p, onClick }) {
  const pc = p.position.includes("Centre") ? "#6366f1" : p.position.includes("Forward") ? "#f59e0b" : "#33B3D1";
  const natShort = p.nationality.split(" / ").map(n => {
    if (n === "New Zealander") return "NZL";
    if (n === "Australian") return "AUS";
    if (n === "American") return "USA";
    if (n === "Croatian") return "CRO";
    if (n === "South Sudanese-Australian") return "SSA";
    return n.slice(0,3).toUpperCase();
  }).join("/");

  return (
    <div className="plvc-card" onClick={() => onClick(p)}>
      {/* Photo area with overlaid name */}
      <div className="plvc-top">
        {/* Jersey number top-right */}
        <div className="plvc-jersey-ghost">#{p.number}</div>

        {/* Koru corner decoration */}
        <div className="plvc-koru-overlay">
          <svg viewBox="0 0 180 180" fill="none" width="180" height="180">
            <path d="M150,90 C150,52 119,22 82,22 C45,22 15,53 15,92 C15,131 46,160 85,158 C115,156 137,136 143,108 C149,80 134,55 114,46 C94,37 70,44 62,60 C54,76 62,96 78,102 C90,107 104,100 106,88"
              stroke="rgba(51,179,209,0.06)" strokeWidth="16" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Player image */}
        <PlayerCardCarousel images={p.images}/>

        {/* Bottom gradient + overlaid name/position */}
        <div className="plvc-img-gradient"/>
        <div className="plvc-overlay-info">
          <div className="plvc-overlay-name">
            {p.name.split(" ").map((part, i) => (
              <span key={i} className="plvc-name-line">{part.toUpperCase()}</span>
            ))}
          </div>
          <div className="plvc-overlay-pos" style={{ color: pc }}>{p.position.toUpperCase()}</div>
        </div>
      </div>

      {/* Stats area */}
      <div className="plvc-body">
        <div className="plvc-meta-row">
          <span className="plvc-ht">{p.height}</span>
          <span className="plvc-pipe">|</span>
          <span className="plvc-nat">{natShort} {p.flag}</span>
        </div>

        <div className="plvc-season-label">2025/26 SEASON STATS</div>
        <div className="plvc-stats">
          {[
            { val: p.stats.ppg, lbl: "PPG" },
            { val: p.stats.rpg, lbl: "RPG" },
            { val: p.stats.apg, lbl: "APG" },
            { val: p.stats.spg, lbl: "SPG" },
          ].map(s => (
            <div key={s.lbl} className="plvc-stat">
              <div className="plvc-stat-val">{s.val}</div>
              <div className="plvc-stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PLAYER PROFILE MODAL
───────────────────────────────────────────── */
function PlayerModal({ player: p, onClose }) {
  const img = (p.images || []).filter(Boolean)[0];
  const pc  = p.position.includes("Centre") ? "#6366f1" : p.position.includes("Forward") ? "#f59e0b" : "#33B3D1";

  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="plvm-overlay" onClick={onClose}>
      <div className="plvm-modal" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="plvm-header">
          <img src={teamBanner} alt="" className="plvm-header-bg"/>
          <div className="plvm-header-gradient"/>
          <KoruCorner className="plvm-koru"/>
          <Mangopare className="plvm-mangopare"/>

          <div className="plvm-header-body">
            {img
              ? <img src={img} alt={p.name} className="plvm-player-img"/>
              : <div className="plvm-player-initials">{p.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
            }
            <div className="plvm-player-info">
              {p.role && <div className="plvm-role">{p.role}</div>}
              <div className="plvm-player-name">{p.name}</div>
              <div className="plvm-player-pos" style={{ color: pc }}>
                #{p.number} &nbsp;·&nbsp; {p.position}
              </div>
              <div className="plvm-player-meta">
                <span>{p.flag} {p.nationality}</span>
                <span>{p.height}</span>
                <span>{p.weight}</span>
                <span>{p.age} years old</span>
              </div>
            </div>
          </div>

          <button className="plvm-close" onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className="plvm-body">
          <div className="plvm-cols">

            {/* Left */}
            <div className="plvm-col-left">
              <div className="plvm-section-title">BIOGRAPHY</div>
              <p className="plvm-bio">{p.bio}</p>

              <div className="plvm-section-title" style={{ marginTop: 24 }}>CAREER HIGHLIGHTS</div>
              <ul className="plvm-career">
                {p.career.map((c, i) => (
                  <li key={i} className="plvm-career-item">
                    <span className="plvm-career-dot"/>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right */}
            <div className="plvm-col-right">
              <div className="plvm-section-title">2025/26 SEASON STATISTICS</div>
              <div className="plvm-stats-full">
                {[
                  { val: p.stats.ppg, lbl: "Points Per Game" },
                  { val: p.stats.rpg, lbl: "Rebounds Per Game" },
                  { val: p.stats.apg, lbl: "Assists Per Game" },
                  { val: p.stats.spg, lbl: "Steals Per Game" },
                  { val: p.stats.bpg, lbl: "Blocks Per Game" },
                  { val: `${p.stats.fgp}%`, lbl: "Field Goal %" },
                ].map(s => (
                  <div key={s.lbl} className="plvm-stat-row">
                    <span className="plvm-stat-lbl">{s.lbl}</span>
                    <span className="plvm-stat-val">{s.val}</span>
                    <div className="plvm-stat-bar">
                      <div className="plvm-stat-fill" style={{ width: `${Math.min(100, (parseFloat(s.val) / 25) * 100)}%` }}/>
                    </div>
                  </div>
                ))}
              </div>

              <div className="plvm-section-title" style={{ marginTop: 24 }}>RECENT GAMES</div>
              <table className="plvm-games-table">
                <thead>
                  <tr><th>DATE</th><th>OPP</th><th>PTS</th><th>REB</th><th>AST</th><th>W/L</th></tr>
                </thead>
                <tbody>
                  {p.recentGames.map((g, i) => (
                    <tr key={i}>
                      <td>{g.date}</td>
                      <td>{g.opp}</td>
                      <td className="plvm-pts">{g.pts}</td>
                      <td>{g.reb}</td>
                      <td>{g.ast}</td>
                      <td className={g.out === "W" ? "plvm-win" : "plvm-loss"}>{g.out}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function PlayersView() {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [search, setSearch]           = useState("");
  const [filter, setFilter]           = useState("All");
  const [sort, setSort]               = useState("number");
  const [selected, setSelected]       = useState(null);

  const filtered = PLAYERS
    .filter(p => {
      const q = search.toLowerCase();
      const nameMatch = p.name.toLowerCase().includes(q);
      const posMatch =
        filter === "All" ||
        (filter === "Guards"   && p.position.includes("Guard")) ||
        (filter === "Forwards" && p.position.includes("Forward")) ||
        (filter === "Centres"  && p.position.includes("Centre"));
      return nameMatch && posMatch;
    })
    .sort((a, b) => {
      if (sort === "number")   return a.number - b.number;
      if (sort === "name")     return a.name.localeCompare(b.name);
      if (sort === "position") return a.position.localeCompare(b.position);
      return a.nationality.localeCompare(b.nationality);
    });

  return (
    <div className="plv2-page">

      {/* Page header */}
      <div className="plv2-page-header">
        <div>
          <h1 className="plv2-title">PLAYERS</h1>
          <div className="plv2-subtitle">BNZ BREAKERS 2026/27 ROSTER</div>
        </div>
        <a href="https://www.nzbreakers.basketball/players" target="_blank" rel="noreferrer" className="plv2-roster-link">
          Official Roster
          <svg viewBox="0 0 16 16" fill="none" width="12" height="12" stroke="currentColor" strokeWidth="2">
            <path d="M3 13L13 3M7 3h6v6"/>
          </svg>
        </a>
      </div>

      {/* Hero */}
      <FeaturedHero players={PLAYERS} idx={featuredIdx} setIdx={setFeaturedIdx}/>

      {/* Team stats */}
      <TeamSummary players={PLAYERS}/>

      {/* Filters */}
      <div className="plv2-filters">
        <div className="plv2-filters-left">
          <span className="plv2-all-label">ALL PLAYERS</span>
          <div className="plv2-filter-tabs">
            {["All","Guards","Forwards","Centres"].map(f => (
              <button key={f} className={`plv2-filter-tab ${filter === f ? "plv2-filter-active" : ""}`}
                onClick={() => setFilter(f)}>
                {f !== "All" && <svg viewBox="0 0 8 8" fill="currentColor" width="6" height="6"><circle cx="4" cy="4" r="3"/></svg>}
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="plv2-filters-right">
          <div className="plv2-search-wrap">
            <svg viewBox="0 0 20 20" fill="none" width="14" height="14" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8"><circle cx="9" cy="9" r="6"/><path d="M15 15l-3-3"/></svg>
            <input className="plv2-search" placeholder="Search players..." value={search} onChange={e => setSearch(e.target.value)}/>
          </div>
          <div className="plv2-sort-wrap">
            <span className="plv2-sort-lbl">SORT BY</span>
            <select className="plv2-sort" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="number">Jersey Number</option>
              <option value="name">Name</option>
              <option value="position">Position</option>
              <option value="nationality">Nationality</option>
            </select>
            <svg viewBox="0 0 10 6" fill="rgba(255,255,255,0.4)" width="10" height="6"><path d="M1 1l4 4 4-4"/></svg>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="plv2-grid">
        {filtered.map(p => (
          <PlayerCard key={p.id} player={p} onClick={setSelected}/>
        ))}
      </div>

      {/* Modal */}
      {selected && <PlayerModal player={selected} onClose={() => setSelected(null)}/>}

    </div>
  );
}
