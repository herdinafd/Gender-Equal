import { useState } from "react";
import { FaBars, FaBell } from "react-icons/fa";

import AdminSidebar from "./adminSidebar";
import AdminTopbar from "./adminTopbar";

export default function AdminLayout({ children, title }) {

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="admin-container">

      {/* SIDEBAR */}
      <div className={sidebarOpen ? "sidebar" : "sidebar closed"}>

        <div className="sidebar-header">

          <h2 className="sidebar-title">
            Gender Equality Sistem
          </h2>

          <div className="sidebar-icons">

            <button
              className="sidebar-toggle"
              onClick={toggleSidebar}
            >
              <FaBars />
            </button>

          </div>

        </div>

        <AdminSidebar />

      </div>

      {/* MAIN */}
      <div className="admin-main">

        {/* TOPBAR */}
        <div className="topbar">
          <AdminTopbar title={title} />
        </div>

        {/* CONTENT */}
        <div className="admin-content">
          {children}
        </div>

      </div>

    </div>
  );
}