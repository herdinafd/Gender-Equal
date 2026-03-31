import React, { useState, useEffect } from "react";
import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../styles/admin.css";

export default function AdminTopbar({ title }) {

  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {

    const fetchNotifications = async () => {
      try {

        const res = await axios.get(
          "http://localhost:5000/api/notifications"
        );

        setNotifications(res.data);

      } catch (error) {
        console.error("Gagal mengambil notifikasi", error);
      }
    };

    fetchNotifications();

  }, []);

  return (

    <div className="admin-topbar">

      {/* TITLE DI KIRI */}
      <h3 className="topbar-title">
        {title}
      </h3>

      {/* RIGHT MENU */}
      <div className="topbar-right">

        {/* NOTIFICATION */}
        <div
          className="topbar-icon"
          onClick={() => setOpen(!open)}
        >

          <FaBell />

          {/* BADGE */}
          <span className="notification-badge">
            {notifications.length}
          </span>

        </div>

        {/* DROPDOWN */}
        {open && (
          <div className="notification-dropdown">

            {notifications.length === 0 ? (
              <p>Tidak ada notifikasi</p>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className="notification-item"
                >
                  <strong>{item.title}</strong>
                  <p>{item.message}</p>
                </div>
              ))
            )}

          </div>
        )}

        {/* PROFILE */}
        <div
          className="topbar-profile"
          onClick={() => navigate("/login")}
        >
          <img
            src="/images/admin.jpg"
            alt="admin profile"
          />
        </div>

      </div>

    </div>
  );
}