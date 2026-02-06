export default function LineChart() {
  // Monthly data (6 months)
  const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const data = [150, 320, 480, 650, 820, 950, 1220];

  const maxValue = 1300;
  const chartWidth = 450;
  const chartHeight = 250;
  const pointSpacing = chartWidth / (data.length - 1);

  // Create SVG path for the line
  const points = data.map((val, i) => {
    const x = 40 + i * pointSpacing;
    const y = chartHeight - (val / maxValue) * chartHeight + 30;
    return `${x},${y}`;
  }).join(" ");

  const pathD = `M ${points}`;

  return (
    <div className="line-chart-wrapper">
      <svg viewBox="0 0 500 320" className="line-chart">
        {/* Y-axis labels */}
        <text x="15" y="285" fontSize="12" fill="#999">0</text>
        <text x="5" y="215" fontSize="12" fill="#999">500</text>
        <text x="5" y="145" fontSize="12" fill="#999">1000</text>
        <text x="5" y="75" fontSize="12" fill="#999">1500</text>

        {/* Grid lines */}
        {[0, 500, 1000, 1500].map((val) => {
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

        {/* Line with gradient fill */}
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#3498db", stopOpacity: 0.2 }} />
            <stop offset="100%" style={{ stopColor: "#3498db", stopOpacity: 0 }} />
          </linearGradient>
        </defs>

        {/* Filled area */}
        <path
          d={`M ${40},${280} L ${40 + (data.length - 1) * pointSpacing},${280} ${Array.from({ length: data.length }).map((_, i) => {
            const x = 40 + i * pointSpacing;
            const y = 280 - (data[i] / maxValue) * 250;
            return `L ${x},${y}`;
          }).join(" ")} Z`}
          fill="url(#lineGradient)"
        />

        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke="#3498db"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {data.map((val, i) => {
          const x = 40 + i * pointSpacing;
          const y = 280 - (val / maxValue) * 250;
          return (
            <circle key={`point-${i}`} cx={x} cy={y} r="4" fill="#3498db" />
          );
        })}

        {/* X-axis labels */}
        {months.map((month, i) => {
          const x = 40 + i * pointSpacing;
          return (
            <text
              key={month}
              x={x}
              y="305"
              fontSize="11"
              fill="#666"
              textAnchor="middle"
            >
              {month}
            </text>
          );
        })}
      </svg>

      <div className="chart-legend">
        <div className="legend-item">
          <span
            className="legend-color"
            style={{ backgroundColor: "#3498db" }}
          ></span>
          <span>Total Clearances</span>
        </div>
      </div>
    </div>
  );
}
