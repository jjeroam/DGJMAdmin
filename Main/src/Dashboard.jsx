import React from "react";
import { Link} from "react-router-dom";
import {
  BsBuildingsFill,
  BsCashStack,
  BsClipboardDataFill,
  BsFillPeopleFill,
} from "react-icons/bs";

function Dashboard() {
  return (
    <main className="main-container">
      <div className="main-title">
        <h3 style={{fontSize: "50px", paddingBottom: "50px"}}>DASHBOARD</h3>
      </div>
      <div className="main-cards">
        <div className="card">
          <Link to="/projects" className="sidebar-link">
            <div className="card-inner">
              <h3>PROJECTS</h3>
              <BsBuildingsFill className="card-icon" />
            </div>
          </Link>
        </div>
        <div className="card">
          <div className="card-inner">
            <h3>EMPLOYEES</h3>
            <BsFillPeopleFill className="card-icon" />
          </div>
        </div>
        <div className="card">
          <div className="card-inner">
            <h3>EXPENSES</h3>
            <BsCashStack className="card-icon" />
          </div>
        </div>
        <div className="card">
          <div className="card-inner">
            <h3>REPORTS</h3>
            <BsClipboardDataFill className="card-icon" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
