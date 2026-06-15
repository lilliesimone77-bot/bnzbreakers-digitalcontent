import { TEAM_MEMBERS, STATUSES } from "../data/initialData";

const STATUS_COLORS = {
  "Ideas": "#6b7280",
  "Draft": "#f59e0b",
  "In Review": "#6366f1",
  "Scheduled": "#8b5cf6",
  "Published": "#10b981",
};

export default function TeamView({ content }) {
  return (
    <div className="team-view">
      <div className="view-header">
        <div>
          <h1>Team</h1>
          <p className="view-subtitle">Content assignments and workload overview</p>
        </div>
      </div>

      <div className="team-grid">
        {TEAM_MEMBERS.map((member) => {
          const assigned = content.filter((i) => i.assignee === member.id);
          const byStatus = STATUSES.reduce((acc, s) => {
            acc[s] = assigned.filter((i) => i.status === s);
            return acc;
          }, {});

          return (
            <div key={member.id} className="team-card">
              <div className="team-member-header">
                <div className="member-avatar-lg" style={{ background: member.color }}>
                  {member.avatar}
                </div>
                <div>
                  <h3 className="member-name">{member.name}</h3>
                  <span className="member-count">{assigned.length} items assigned</span>
                </div>
              </div>

              <div className="workload-bars">
                {STATUSES.filter((s) => byStatus[s].length > 0).map((status) => (
                  <div key={status} className="workload-row">
                    <span className="workload-status">
                      <span className="mini-dot" style={{ background: STATUS_COLORS[status] }} />
                      {status}
                    </span>
                    <div className="workload-bar-track">
                      <div
                        className="workload-bar-fill"
                        style={{
                          width: `${(byStatus[status].length / Math.max(assigned.length, 1)) * 100}%`,
                          background: STATUS_COLORS[status],
                        }}
                      />
                    </div>
                    <span className="workload-num">{byStatus[status].length}</span>
                  </div>
                ))}
              </div>

              <div className="team-items-list">
                {assigned.slice(0, 4).map((item) => (
                  <div key={item.id} className="team-item">
                    <span
                      className="team-item-dot"
                      style={{ background: STATUS_COLORS[item.status] }}
                    />
                    <span className="team-item-title">{item.title}</span>
                    <span className="team-item-status">{item.status}</span>
                  </div>
                ))}
                {assigned.length > 4 && (
                  <div className="team-item-more">+{assigned.length - 4} more</div>
                )}
                {assigned.length === 0 && (
                  <div className="team-item-empty">No items assigned</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
