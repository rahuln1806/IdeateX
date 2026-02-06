export default function ClearanceChart() {
  // Donut chart data
  const pending = 60; // 3 pending out of 5
  const approved = 20; // 1 approved
  const rejected = 20; // 1 rejected

  // Calculate paths for donut chart
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  const pendingLength = (pending / 100) * circumference;
  const approvedLength = (approved / 100) * circumference;
  const rejectedLength = (rejected / 100) * circumference;

  return (
    <div className="chart-wrapper">
      <svg width="200" height="200" viewBox="0 0 200 200" className="donut-chart">
        {/* Pending - Black */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#333"
          strokeWidth="30"
          strokeDasharray={`${pendingLength} ${circumference}`}
          transform="rotate(-90 100 100)"
        />
        {/* Approved - Gray */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#999"
          strokeWidth="30"
          strokeDasharray={`${approvedLength} ${circumference}`}
          strokeDashoffset={-pendingLength}
          transform="rotate(-90 100 100)"
        />
        {/* Rejected - Red */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#e74c3c"
          strokeWidth="30"
          strokeDasharray={`${rejectedLength} ${circumference}`}
          strokeDashoffset={-(pendingLength + approvedLength)}
          transform="rotate(-90 100 100)"
        />
      </svg>

      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: "#333" }}></span>
          <span>Pending (60%)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: "#999" }}></span>
          <span>Approved (20%)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: "#e74c3c" }}></span>
          <span>Rejected (20%)</span>
        </div>
      </div>
    </div>
  );
}
