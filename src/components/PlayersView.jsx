const PLAYERS = [
  {
    name: "Carlin Davison",
    number: 3,
    position: "Forward",
    height: "196 cm / 6'5\"",
    nationality: "Australian",
    from: "Brisbane, QLD",
    bio: "Versatile forward who brings defensive intensity and athleticism to the Breakers. Known for his ability to guard multiple positions and contribute on both ends of the floor.",
    img: "https://images.dc.prod.cloud.atriumsports.com/b1sjj/a2bfdaa1448042ef80542d35b8431e1c?size=800&format=webp",
  },
  {
    name: "Dejan Vasiljevic",
    number: 14,
    position: "Guard",
    height: "196 cm / 6'5\"",
    nationality: "Australian / Croatian",
    from: "Melbourne, VIC",
    bio: "Sharp-shooting guard with European basketball roots. Vasiljevic brings perimeter shooting and playmaking ability, capable of creating off the dribble and knocking down big shots.",
    img: "https://images.dc.prod.cloud.atriumsports.com/b1sjj/c8fdd607eed34a04ab27798ae5775113?size=800&format=webp",
  },
  {
    name: "Izayah Le'Afa",
    number: 8,
    position: "Guard",
    height: "191 cm / 6'3\"",
    nationality: "New Zealander",
    from: "Auckland, NZ",
    bio: "Local hero and fan favourite. Le'Afa's explosive first step and defensive tenacity make him one of the most exciting Kiwi talents in the NBL. A proud representative of New Zealand basketball.",
    img: "https://images.dc.prod.cloud.atriumsports.com/b1sjj/f7e799f028f7420a86d41b19b35b5631?size=800&format=webp",
  },
  {
    name: "Kouat Noi",
    number: 35,
    position: "Forward / Guard",
    height: "201 cm / 6'7\"",
    nationality: "South Sudanese-Australian",
    from: "Adelaide, SA",
    bio: "Long and athletic wing who can play on the perimeter or attack the basket. Noi's versatility and high motor make him a valuable asset at both ends of the floor.",
    img: "https://images.dc.prod.cloud.atriumsports.com/b1sjj/c8556d4e467c402b9fe29345edd5a7c5?size=800&format=webp",
  },
  {
    name: "Parker Jackson-Cartwright",
    number: 11,
    position: "Guard",
    height: "180 cm / 5'11\"",
    nationality: "American",
    from: "Phoenix, AZ",
    bio: "Elite point guard and the engine of the Breakers' offence. PJC's court vision, speed, and ability to push the pace make him one of the most dynamic guards in the NBL. Former NBL champion.",
    img: "https://images.dc.prod.cloud.atriumsports.com/b1sjj/7dbf7b9311c94e95865754281375f5b0?size=800&format=webp",
  },
  {
    name: "Preston Le",
    number: 5,
    position: "Guard",
    height: "191 cm / 6'3\"",
    nationality: "Australian / Vietnamese",
    from: "Sydney, NSW",
    bio: "Emerging young guard with a polished offensive game. Le has steadily developed into a reliable scorer who can handle the ball, shoot off screens, and create for teammates.",
    img: null,
  },
  {
    name: "Reuben Te Rangi",
    number: 21,
    position: "Forward",
    height: "198 cm / 6'6\"",
    nationality: "New Zealander",
    from: "Auckland, NZ",
    bio: "One of the longest-serving Breakers and a cornerstone of the franchise. Te Rangi's experience, versatility, and leadership are vital to the team's culture and ambitions.",
    img: "https://images.dc.prod.cloud.atriumsports.com/b1sjj/03c780624e6f417e92c1e7750494247d?size=800&format=webp",
  },
  {
    name: "Sam Mennenga",
    number: 41,
    position: "Forward / Centre",
    height: "208 cm / 6'10\"",
    nationality: "New Zealander",
    from: "Auckland, NZ",
    bio: "Young big man with enormous upside. Mennenga uses his length and athleticism to protect the rim, rebound at a high rate, and run the floor in transition. A future cornerstone of New Zealand basketball.",
    img: "https://images.dc.prod.cloud.atriumsports.com/b1sjj/43413a31fe87455785f3d851a9f769ca?size=800&format=webp",
  },
];

const positionColor = (pos) => {
  if (pos.includes("Centre")) return "#6366f1";
  if (pos.includes("Forward")) return "#f59e0b";
  return "#33B3D1";
};

const flagEmoji = (nat) => {
  if (nat.includes("New Zealander")) return "🇳🇿";
  if (nat.includes("Australian")) return "🇦🇺";
  if (nat.includes("American")) return "🇺🇸";
  if (nat.includes("Croatian")) return "🇭🇷";
  if (nat.includes("South Sudanese")) return "🇸🇸";
  return "🌐";
};

export default function PlayersView() {
  return (
    <div className="players-page">
      <div className="view-header">
        <div>
          <h1>Players</h1>
          <p className="view-subtitle">BNZ Breakers 2026/27 roster</p>
        </div>
        <a
          href="https://www.nzbreakers.basketball/players"
          target="_blank"
          rel="noreferrer"
          className="players-official-link"
        >
          Official Roster ↗
        </a>
      </div>

      <div className="players-grid">
        {PLAYERS.map((p) => (
          <div key={p.name} className="player-card">
            <div className="player-card-top">
              {p.img ? (
                <img src={p.img} alt={p.name} className="player-photo" />
              ) : (
                <div className="player-avatar">
                  {p.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
              )}
              <div className="player-number">#{p.number}</div>
            </div>
            <div className="player-card-body">
              <div className="player-name">{p.name}</div>
              <div className="player-meta">
                <span
                  className="player-pos-badge"
                  style={{ background: positionColor(p.position) + "22", color: positionColor(p.position) }}
                >
                  {p.position}
                </span>
              </div>
              <div className="player-stats">
                <div className="player-stat">
                  <span className="player-stat-label">Height</span>
                  <span className="player-stat-val">{p.height}</span>
                </div>
                <div className="player-stat">
                  <span className="player-stat-label">Nationality</span>
                  <span className="player-stat-val">{flagEmoji(p.nationality)} {p.nationality}</span>
                </div>
                <div className="player-stat">
                  <span className="player-stat-label">From</span>
                  <span className="player-stat-val">{p.from}</span>
                </div>
              </div>
              <p className="player-bio">{p.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
