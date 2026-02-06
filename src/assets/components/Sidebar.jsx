export default function Sidebar({ isDashboard = "student" }) {
  return (
    <aside className="sidebar">
      <h2 className="logo">SVCE</h2>
      <nav>
        {isDashboard === "student" ? (
          <>
            <p>My Clearance</p>
            <p>Payments</p>
            <p>Support</p>
          </>
        ) : isDashboard === "staff" ? (
          <>
            <p>Clearance Requests</p>
            <p>Department Progress</p>
          </>
        ) : (
          <>
            <p>📊 Overview</p>
            <p>👥 User Management</p>
            <p>📑 Reports</p>
            <p>⚙ System Settings</p>
          </>
        )}
      </nav>
      <footer className="sidebar-footer">
        <p>⚙ Settings</p>
      </footer>
    </aside>
  );
}
