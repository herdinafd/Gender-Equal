import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./css/style.css";

const Navbar = () => {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("userData"));
    if (storedUser && storedUser.name) {
      setUserName(storedUser.name);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    alert("Kamu telah logout 👋");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/dashboard">Gender Equal</Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/dashboard">Beranda</Link></li>
        <li><Link to="/tentangkami">Tentang Kami</Link></li>
        <li><Link to="/edukasi">Edukasi</Link></li>
        <li><Link to="/program">Program</Link></li>
        <li><Link to="/testimoni">Cerita</Link></li>
      </ul>

      <div className="nav-user">
        {userName ? (
          <>
            <span className="user-greeting">Hi, {userName}!</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/register" className="nav-btn">Register</Link>
            <Link to="/login" className="nav-btn">Login</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;