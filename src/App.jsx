import { useState } from "react";
import StudentDashboard from "./StudentDashboard";
import StaffDashboard from "./StaffDashboard";
import AdminDashboard from "./AdminDashboard";
import "./App.css";

function App() {
  const [dashboardType, setDashboardType] = useState("student");

  const switchDashboard = (target) => {
    if (target) {
      setDashboardType(target);
      return;
    }

    if (dashboardType === "student") {
      setDashboardType("staff");
    } else if (dashboardType === "staff") {
      setDashboardType("admin");
    } else {
      setDashboardType("student");
    }
  };

  return dashboardType === "student" ? (
    <StudentDashboard onSwitchDashboard={() => switchDashboard("staff")} />
  ) : dashboardType === "staff" ? (
    <StaffDashboard onSwitchDashboard={() => switchDashboard("admin")} />
  ) : (
    <AdminDashboard onSwitchDashboard={() => switchDashboard("student")} />
  );
}

export default App;
