import React from "react";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>Dashboard</h2>
        <p>Here you can track your applications and recommendations.</p>
      </div>
    </div>
  );
}

export default Dashboard;
