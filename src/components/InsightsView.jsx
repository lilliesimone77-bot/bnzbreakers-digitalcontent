export default function InsightsView() {
  const metrics = [
    "Total Reach", "Impressions", "Engagement Rate", "Link Clicks",
    "Followers Gained", "Top Performing Post", "Story Views", "Video Plays",
  ];

  return (
    <div className="insights-page">
      <div className="view-header">
        <div>
          <h1>Insights</h1>
          <p className="view-subtitle">Performance overview across all platforms</p>
        </div>
      </div>
      <div className="insights-placeholder-grid">
        {["Instagram", "TikTok", "Facebook", "LinkedIn"].map((platform) => (
          <div key={platform} className="insights-platform-card">
            <div className="insights-platform-title">{platform}</div>
            <div className="insights-metrics">
              {metrics.slice(0, 4).map((m) => (
                <div key={m} className="insights-metric">
                  <div className="insights-metric-label">{m}</div>
                  <div className="insights-metric-value">—</div>
                </div>
              ))}
            </div>
            <div className="insights-chart-empty">
              Connect your {platform} account to see data
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
