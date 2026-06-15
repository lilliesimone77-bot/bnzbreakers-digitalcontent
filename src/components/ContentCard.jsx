import { TEAM_MEMBERS } from "../data/initialData";

const TYPE_COLORS = {
  "Blog Post": "#6366f1",
  "Social Media": "#ec4899",
  "Video": "#ef4444",
  "Newsletter": "#f59e0b",
  "Infographic": "#10b981",
  "Podcast": "#8b5cf6",
};

export default function ContentCard({ item, onClick }) {
  const assignee = TEAM_MEMBERS.find((m) => m.id === item.assignee);
  const isOverdue = item.dueDate && new Date(item.dueDate) < new Date() && item.status !== "Published";

  return (
    <div className="content-card" onClick={() => onClick(item)}>
      <div className="card-type-bar" style={{ background: TYPE_COLORS[item.type] || "#6b7280" }} />
      <div className="card-body">
        <div className="card-header">
          <span className="card-type-badge" style={{ color: TYPE_COLORS[item.type] || "#6b7280" }}>
            {item.type}
          </span>
          {isOverdue && <span className="overdue-badge">Overdue</span>}
        </div>
        <h4 className="card-title">{item.title}</h4>
        {item.tags.length > 0 && (
          <div className="card-tags">
            {item.tags.map((tag) => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        )}
        <div className="card-footer">
          {item.dueDate && (
            <span className={`due-date ${isOverdue ? "overdue" : ""}`}>
              📅 {new Date(item.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
          )}
          {assignee && (
            <div className="assignee-avatar" style={{ background: assignee.color }} title={assignee.name}>
              {assignee.avatar}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
