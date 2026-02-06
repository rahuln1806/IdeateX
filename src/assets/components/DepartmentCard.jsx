export default function DepartmentCard({ name, pending, completed, status }) {
  const total = pending + completed;
  const completionPercentage = Math.round((completed / total) * 100);

  const getStatusColor = (stat) => {
    if (stat === "On Track") return "#27ae60";
    if (stat === "In Progress") return "#f39c12";
    if (stat === "In Task") return "#e74c3c";
    return "#3498db";
  };

  return (
    <div className="department-card">
      <div className="dept-header">
        <h4>{name}</h4>
        <span className="dept-status" style={{ color: getStatusColor(status) }}>
          {status}
        </span>
      </div>

      <div className="dept-content">
        <div className="dept-stat">
          <label>Pending</label>
          <span className="stat-value">{pending}</span>
        </div>
        <div className="dept-stat">
          <label>Completed</label>
          <span className="stat-value">{completed}</span>
        </div>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${completionPercentage}%` }}
        ></div>
      </div>
      <p className="progress-text">{completionPercentage}% Completed</p>
    </div>
  );
}
