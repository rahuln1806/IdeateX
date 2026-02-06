export default function Topbar({ userName = "Sakshi Sharma", onSwitchDashboard, isDashboard = "student" }) {
  const getDashboardText = () => {
    if (isDashboard === "student") return "👨‍💼 Staff Dashboard";
    if (isDashboard === "staff") return "📊 Admin Dashboard";
    return "👨‍🎓 Student Dashboard";
  };

  return (
    <header className="topbar">
      <h3>SVCE No-Due Clearance</h3>
      <div className="topbar-right">
        {onSwitchDashboard && (
          <button className="switch-btn" onClick={onSwitchDashboard}>
            {getDashboardText()}
          </button>
        )}
        <span className="user">
          <span className="user-avatar">👤</span>
          <span>{userName}</span>
        </span>
      </div>
    </header>
  );
}
