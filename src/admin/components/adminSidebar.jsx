import React from "react";
import { NavLink } from "react-router-dom";

import {
  FaHome,
  FaInfoCircle,
  FaBook,
  FaProjectDiagram,
  FaComment,
  FaFileAlt,
  FaDonate,
  FaUsers,
  FaCog
} from "react-icons/fa";

export default function AdminSidebar() {

  const menu = [
    { name: "Dashboard", icon: <FaHome />, path: "/admin/dashboard" },
    { name: "Tentang Kami", icon: <FaInfoCircle />, path: "/admin/tentangkami" },
    { name: "Edukasi", icon: <FaBook />, path: "/admin/edukasi" },
    { name: "Program", icon: <FaProjectDiagram />, path: "/admin/program" },
    { name: "Testimoni", icon: <FaComment />, path: "/admin/testimoni" },
    { name: "Laporan", icon: <FaFileAlt />, path: "/admin/laporan" },
    { name: "Donasi", icon: <FaDonate />, path: "/admin/donasi" },
    { name: "Pengguna", icon: <FaUsers />, path: "/admin/pengguna" },
    { name: "Pengaturan", icon: <FaCog />, path: "/admin/pengaturan" }
  ];

  return (

    <ul className="sidebar-menu">

      {menu.map((item, index) => (

        <li key={index}>

          <NavLink
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >

            <span className="menu-icon">
              {item.icon}
            </span>

            <span className="menu-text">
              {item.name}
            </span>

          </NavLink>

        </li>

      ))}

    </ul>

  );
}