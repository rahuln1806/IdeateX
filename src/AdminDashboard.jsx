import Sidebar from "./assets/components/Sidebar";
import Topbar from "./assets/components/Topbar";
import StatCard from "./assets/components/StatCard";
import BarChart from "./assets/components/BarChart";
import LineChart from "./assets/components/LineChart";
import DepartmentCard from "./assets/components/DepartmentCard";
import "./AdminDashboard.css";

function AdminDashboard({ onSwitchDashboard }) {
  const departmentData = [
    { name: "Library Department", pending: 10, completed: 180, status: "On Track" },
    { name: "Hostel Department", pending: 25, completed: 120, status: "On Track" },
    { name: "Accounts Department", pending: 15, completed: 95, status: "In Progress" },
    { name: "Labs Department", pending: 15, completed: 230, status: "On Track" },
    { name: "Academics Department", pending: 20, completed: 150, status: "On Task" },
    { name: "Sports Department", pending: 5, completed: 90, status: "In Task" },
  ];

  const usersData = [
    { name: "Alice Johnson", role: "Admin", email: "alice@svce.edu", status: "Active", lastActive: "2 days ago" },
    { name: "Bob The Bobber", role: "Department Staff", email: "bob@svce.edu", status: "Active", lastActive: "1 day ago" },
    { name: "Charlie Chaplin", role: "Student", email: "charlie@svce.edu", status: "Inactive", lastActive: "1 week ago" },
    { name: "Diana Prince", role: "Admin", email: "diana@svce.edu", status: "Active", lastActive: "Now" },
    { name: "Eve Harrington", role: "Department Staff", email: "eve@svce.edu", status: "Active", lastActive: "3 hours ago" },
    { name: "Frank Sinatra", role: "Student", email: "frank@svce.edu", status: "Active", lastActive: "5 days ago" },
  ];

  return (
    <div className="layout">
      <Sidebar isDashboard="admin" />

      <main className="content">
        <Topbar userName="Admin Name" onSwitchDashboard={onSwitchDashboard} isDashboard="admin" />

        <div className="admin-header">
          <h2 className="admin-title">Admin Dashboard</h2>
          <div className="date-export">
            <input type="text" placeholder="Jan 01, 2024 - Jun 30, 2024" className="date-input" />
            <button className="export-btn">Export Data</button>
          </div>
        </div>

        {/* Summary Stats */}
        <section className="admin-section">
          <div className="stats-grid-admin">
            <StatCard label="Total Students" value="5,200" icon="👥" color="#3498db" />
            <StatCard label="Total Clearances" value="1,540" icon="✓" color="#27ae60" />
            <StatCard label="Pending Clearances" value="320" icon="⏳" color="#f39c12" />
            <StatCard label="Completed Clearances" value="1,220" icon="🏆" color="#9b59b6" />
          </div>
        </section>

        {/* Charts Section */}
        <div className="charts-grid">
          {/* Clearance Status by Department */}
          <section className="admin-section chart-section">
            <h3 className="section-title">Clearance Status by Department</h3>
            <p className="section-subtitle">Pending vs completed clearances across departments.</p>
            <div className="chart-container">
              <BarChart />
            </div>
          </section>

          {/* Monthly Clearance Trend */}
          <section className="admin-section chart-section">
            <h3 className="section-title">Monthly Clearance Trend</h3>
            <p className="section-subtitle">Cumulative clearances over the last 6 months.</p>
            <div className="chart-container">
              <LineChart />
            </div>
          </section>
        </div>

        {/* Departmental Oversight */}
        <section className="admin-section">
          <h3 className="section-title">Departmental Oversight</h3>
          <div className="departments-grid">
            {departmentData.map((dept, idx) => (
              <DepartmentCard key={idx} {...dept} />
            ))}
          </div>
        </section>

        {/* User Management */}
        <section className="admin-section">
          <div className="section-header">
            <h3 className="section-title">User Management</h3>
            <div className="user-controls">
              <input type="text" placeholder="Search users..." className="search-input" />
              <button className="add-user-btn">Add New User</button>
            </div>
          </div>

          <div className="table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Last Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersData.map((user, idx) => (
                  <tr key={idx}>
                    <td>{user.name}</td>
                    <td>{user.role}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`status-badge ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>{user.lastActive}</td>
                    <td className="actions-cell">
                      <button className="action-icon" title="View">👁</button>
                      <button className="action-icon" title="Edit">✎</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="admin-footer">© 2025 SVCE No-Due Clearance. All rights reserved.</footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
