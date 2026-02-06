import Sidebar from "./assets/components/Sidebar";
import Topbar from "./assets/components/Topbar";
import ProgressBar from "./assets/components/ProgressBar";
import "./App.css";

function StudentDashboard({ onSwitchDashboard }) {
  return (
    <div className="layout">
      <Sidebar isDashboard="student" />

      <main className="content">
        <Topbar userName="Sakshi Sharma" onSwitchDashboard={onSwitchDashboard} isDashboard="student" />

        <h2 className="dashboard-title">Student Dashboard</h2>

        <div className="main-grid">
          {/* Left Column */}
          <div className="left-column">
            {/* Personal Details */}
            <div className="card">
              <div className="card-header">
                <span className="icon">👤</span>
                <h3>Personal Details</h3>
              </div>
              <div className="card-content">
                <div className="detail-row">
                  <label>Full Name:</label>
                  <span>Sakshi Sharma</span>
                </div>
                <div className="detail-row">
                  <label>Email:</label>
                  <span>sakshi.sharma@svce.edu</span>
                </div>
                <div className="detail-row">
                  <label>Student ID:</label>
                  <span>2021CSB001</span>
                </div>
                <div className="detail-row">
                  <label>Department:</label>
                  <span>Computer Science Engineering</span>
                </div>
                <div className="detail-row">
                  <label>Course:</label>
                  <span>B.Tech (CSE)</span>
                </div>
              </div>
            </div>

            {/* Clearance Progress */}
            <div className="card">
              <div className="card-header">
                <span className="icon">📋</span>
                <h3>Clearance Progress</h3>
              </div>
              <div className="card-content">
                <ProgressBar label="Library" value={100} />
                <ProgressBar label="Hostel" value={60} status="Pending" />
                <ProgressBar label="Accounts" value={100} />
                <ProgressBar label="Labs" value={70} status="Pending" />
                <ProgressBar label="Sports" value={100} />
              </div>
            </div>

            {/* Real-time Approval Updates */}
            <div className="card">
              <div className="card-header">
                <span className="icon">⏱️</span>
                <h3>Real-time Approval Updates</h3>
              </div>
              <div className="card-content updates-list">
                <div className="update-item">
                  <span className="update-icon">✓</span>
                  <div className="update-text">
                    <p><b>Library clearance approved by Department Head.</b></p>
                    <small>2 minutes ago</small>
                  </div>
                </div>
                <div className="update-item">
                  <span className="update-icon pending">⏱</span>
                  <div className="update-text">
                    <p><b>Hostel clearance status updated to Pending Review.</b></p>
                    <small>1 hour ago</small>
                  </div>
                </div>
                <div className="update-item">
                  <span className="update-icon pending">↻</span>
                  <div className="update-text">
                    <p><b>Accounts department reviewing fee payment.</b></p>
                    <small>4 hours ago</small>
                  </div>
                </div>
                <div className="update-item">
                  <span className="update-icon">✓</span>
                  <div className="update-text">
                    <p><b>Labs clearance approved by Lab Coordinator.</b></p>
                    <small>Yesterday</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="right-column">
            {/* Pending Dues */}
            <div className="card dues-card">
              <span className="icon">💳</span>
              <h3>Pending Dues</h3>
              <h2 className="amount">₹ 1,250</h2>
              <p className="due-date">Due Date: 2024-07-31</p>
              <p className="description">Outstanding payment for hostel amenities.</p>
              <button className="view-btn">View Details</button>
            </div>

            {/* Payment Status */}
            <div className="card">
              <div className="card-header">
                <span className="icon">💰</span>
                <h3>Payment Status</h3>
              </div>
              <div className="card-content">
                <div className="status-row">
                  <label>Transaction ID:</label>
                  <span>SVCE123456789</span>
                </div>
                <div className="status-row">
                  <label>Date:</label>
                  <span>2024-06-15</span>
                </div>
                <div className="status-row">
                  <label>Status:</label>
                  <span className="status-completed">Completed</span>
                </div>
              </div>
            </div>

            {/* No-Due Certificate */}
            <div className="card">
              <div className="card-header">
                <span className="icon">📜</span>
                <h3>No-Due Certificate</h3>
              </div>
              <div className="card-content certificate-content">
                <p>Your final QR-verified No-Due Certificate will be available for download once all departments approve your clearance.</p>
                <button className="download-btn" disabled>📥 Download Certificate</button>
                <small>(Clearance pending from Hostel, Labs)</small>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default StudentDashboard;
