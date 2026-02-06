import { useState } from "react";
import Sidebar from "./assets/components/Sidebar";
import Topbar from "./assets/components/Topbar";
import StatCard from "./assets/components/StatCard";
import ClearanceChart from "./assets/components/ClearanceChart";
import RequestTable from "./assets/components/RequestTable";
import "./StaffDashboard.css";

function StaffDashboard({ onSwitchDashboard }) {
  const [selectedRequest, setSelectedRequest] = useState(null);

  const requestsData = [
    {
      id: "SVCE2023001",
      studentName: "Priya Sharma",
      dues: "₹ 0",
      status: "Pending",
      actions: "view,approve,reject"
    },
    {
      id: "SVCE2023002",
      studentName: "Rahul Kumar",
      dues: "₹ 150 (Lab Fees)",
      status: "Pending",
      actions: "view,approve,reject"
    },
    {
      id: "SVCE2023003",
      studentName: "Anjali Singh",
      dues: "₹ 0",
      status: "Approved",
      actions: "view"
    },
    {
      id: "SVCE2023004",
      studentName: "Amit Patel",
      dues: "₹ 500 (Library Fine)",
      status: "Rejected",
      actions: "view"
    },
    {
      id: "SVCE2023005",
      studentName: "Sneha Reddy",
      dues: "₹ 0",
      status: "Pending",
      actions: "view,approve,reject"
    }
  ];

  return (
    <div className="layout">
      <Sidebar isDashboard="staff" />

      <main className="content">
        <Topbar userName="Jane Doe" onSwitchDashboard={onSwitchDashboard} isDashboard="staff" />

        <div className="dashboard-container">
          <div className="header-section">
            <h2 className="dashboard-title">Department Staff Dashboard</h2>
            <p className="dashboard-subtitle">Manage student clearance requests and track department progress.</p>
          </div>

          {/* Department Progress Overview */}
          <section className="section">
            <h3 className="section-title">Department Progress Overview</h3>
            <div className="stats-grid">
              <StatCard
                label="Total Requests"
                value="5"
                icon="📋"
                color="#3498db"
              />
              <StatCard
                label="Pending Requests"
                value="3"
                icon="⏳"
                color="#f39c12"
              />
              <StatCard
                label="Approved Requests"
                value="1"
                icon="✓"
                color="#27ae60"
              />
              <StatCard
                label="Rejected Requests"
                value="1"
                icon="✕"
                color="#e74c3c"
              />
            </div>
          </section>

          {/* Main Content Grid */}
          <div className="content-grid">
            {/* Left Column - Chart and Table */}
            <div className="left-content">
              {/* Clearance Status Distribution */}
              <section className="section">
                <h3 className="section-title">Clearance Status Distribution</h3>
                <div className="chart-container">
                  <ClearanceChart />
                </div>
              </section>

              {/* Student Clearance Requests */}
              <section className="section">
                <div className="section-header">
                  <h3 className="section-title">Student Clearance Requests</h3>
                  <div className="search-filter">
                    <input
                      type="text"
                      placeholder="Search requests by ID or name..."
                      className="search-input"
                    />
                    <button className="filter-btn">⚙ Filter</button>
                  </div>
                </div>
                <RequestTable
                  data={requestsData}
                  onSelectRequest={setSelectedRequest}
                />
              </section>
            </div>

            {/* Right Column - Request Verification */}
            <div className="right-content">
              <section className="section verification-section">
                <h3 className="section-title">Request Verification</h3>
                <div className="verification-content">
                  {selectedRequest ? (
                    <div className="request-details">
                      <p><b>Student ID:</b> {selectedRequest.id}</p>
                      <p><b>Name:</b> {selectedRequest.studentName}</p>
                      <p><b>Dues:</b> {selectedRequest.dues}</p>
                      <p><b>Status:</b> {selectedRequest.status}</p>
                      <div className="action-buttons">
                        <button className="btn-approve">Approve</button>
                        <button className="btn-reject">Reject</button>
                      </div>
                    </div>
                  ) : (
                    <div className="empty-state">
                      <span className="empty-icon">👇</span>
                      <p><b>Request Details</b></p>
                      <p>Select a student request from the table to view details and take action.</p>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default StaffDashboard;
