export default function BarChart() {
  // Sample data for departments
  const departments = ["Library", "Hostel", "Accounts", "Labs", "Academics"];
  const pending = [10, 25, 15, 15, 20];
  const completed = [180, 120, 95, 230, 150];

  const maxValue = 250;
  const barWidth = 100 / (departments.length * 2.5);
  const spacing = barWidth * 0.5;

  return (
    <div className="bar-chart-wrapper">
      <svg viewBox="0 0 500 300" className="bar-chart">
        {/* Y-axis labels */}
        <text x="30" y="280" fontSize="12" fill="#999">0</text>
        <text x="20" y="210" fontSize="12" fill="#999">50</text>
        <text x="20" y="140" fontSize="12" fill="#999">100</text>
        <text x="20" y="70" fontSize="12" fill="#999">150</text>
        <text x="20" y="20" fontSize="12" fill="#999">200</text>

        {/* Grid lines */}
        {[0, 50, 100, 150, 200].map((val) => {
          const y = 280 - (val / maxValue) * 250;
          return (
            <line
              key={`grid-${val}`}
              x1="40"
              y1={y}
              x2="480"
              y2={y}
              stroke="#e0e0e0"
              strokeDasharray="5,5"
            />
          );
        })}

        {/* Y-axis */}
        <line x1="40" y1="30" x2="40" y2="280" stroke="#999" strokeWidth="2" />
        {/* X-axis */}
        <line x1="40" y1="280" x2="480" y2="280" stroke="#999" strokeWidth="2" />

        {/* Bars */}
        {departments.map((dept, i) => {
          const xBase = 60 + i * 80;
          const pendingHeight = (pending[i] / maxValue) * 250;
          const completedHeight = (completed[i] / maxValue) * 250;

          return (
            <g key={dept}>
              {/* Pending bar */}
              <rect
                x={xBase}
                y={280 - pendingHeight}
                width="15"
                height={pendingHeight}
                fill="#333"
              />
              {/* Completed bar */}
              <rect
                x={xBase + 20}
                y={280 - completedHeight}
                width="15"
                height={completedHeight}
                fill="#999"
              />
              {/* Label */}
              <text
                x={xBase + 10}
                y="300"
                fontSize="11"
                fill="#666"
                textAnchor="middle"
              >
                {dept}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: "#333" }}></span>
          <span>Pending</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: "#999" }}></span>
          <span>Completed</span>
        </div>
      </div>
    </div>
  );
}
