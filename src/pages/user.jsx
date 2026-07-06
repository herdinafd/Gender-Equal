import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  FaPen,
  FaUserShield,
  FaEnvelope,
  FaCalendarAlt,
  FaBookOpen,
  FaDonate,
  FaGraduationCap,
  FaUserEdit,
  FaLock,
  FaBell,
  FaSignOutAlt,
  FaChevronRight,
  FaChartLine,
  FaCog,
} from "react-icons/fa";
import "./css/style.css";
import "./css/user.css";

const User = () => {

  /* ==========================================
      USER LOGIN
  ========================================== */

  const [user, setUser] = useState(null);

  /* ==========================================
      USER ACTIVITY
  ========================================== */

  const [activity, setActivity] = useState({

    storyCount: 0,

    totalDonation: 0,

    programCount: 0,

  });

  /* ==========================================
      LOAD USER
  ========================================== */

  useEffect(() => {

    const userData = JSON.parse(
      localStorage.getItem("user")
    );

    if (userData) {

      setUser(userData);

    }

  }, []);

  /* ==========================================
      LOAD USER ACTIVITY
  ========================================== */

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {

      fetchActivity();

    }

  }, []);

  /* ==========================================
      GET ACTIVITY FROM BACKEND
  ========================================== */

  const fetchActivity = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) return;

      const response = await axios.get(

        "http://localhost:5000/api/user/activity",

        {

          headers: {

            Authorization: `Bearer ${token}`,

          },

        }

      );

      setActivity(response.data);

    } catch (error) {

      console.error("Activity Error :", error);

    }

  };

  /* ==========================================
      FORMAT TANGGAL
  ========================================== */

  const formatDate = (date) => {

    if (!date) return "-";

    return new Date(date).toLocaleDateString(

      "id-ID",

      {

        day: "numeric",

        month: "long",

        year: "numeric",

      }

    );

  };

  return (

    <div className="user-page">

      {/* ========== NAVBAR ========== */}
      <header className="main-header">
        <div className="logo">
          <img src="/assets/logo-gambar.png" alt="Logo Icon" className="logo-img"/>
          <img src="/assets/logo-nama.png" alt="Logo Nama"className="logo-text"/>
        </div>
        <div className="nav-wrapper">
          <nav>
            <a href="/dashboard" className="nav-link">Beranda</a>
            <a href="/tentangkami" className="nav-link">Tentang Kami</a>
            <a href="/edukasi" className="nav-link">Edukasi</a>
            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link">Program
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon"/>
              </a>
              <div className="dropdown-menu">
                <a href="/testimoni" className="nav-link">Testimoni</a>
                <a href="/laporan" className="nav-link">Laporan</a>
                <a href="/donasi" className="nav-link">Donasi</a> 
                <a href="/user" className="nav-link active">User</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* =======================================================
                        HERO PROFILE
      ======================================================== */}

      <section className="user-hero">

        <div className="user-profile-card">

          {/* Background Decoration */}
          <div className="user-bg-circle user-bg-circle1"></div>
          <div className="user-bg-circle user-bg-circle2"></div>

          {/* LEFT */}
          <div className="user-profile-left">

            <div className="user-profile-image">

              <img
                src="/assets/girl.jpeg"
                alt="Profile"
                className="user-profile"
              />

              <button className="user-edit-photo-btn">
                <FaPen />
              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="user-profile-right">

            <h1>{user?.name}</h1>

            <div className="user-role">

              <FaUserShield />

              <span>
              {
              user?.role === "admin"
              ? "Administrator"
              : "User"
              }
              </span>

            </div>

            <div className="user-info">

              <div className="user-info-item">

                <FaEnvelope />

                <span>{user?.email}</span>

              </div>

              <div className="user-info-item">

                <FaCalendarAlt />

                <span>
                Bergabung sejak {formatDate(user?.created_at)}
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =======================================================
                    AKTIVITAS SAYA
      ======================================================= */}

      <section className="user-activity-section">
        
        <div className="user-activity-container">
          
          <div className="user-activity-header">
            
            <h2>
              
              <FaChartLine className="section-icon" />
              Aktivitas Saya
            </h2>
            
            <p>Ringkasan aktivitas akun Anda.</p>
            
            </div>
            
            <div className="user-activity-grid">
              
              {/* ================= CERITA ================= */}
          
              <div className="user-activity-card">
                
                <div className="user-activity-icon pink">
                  <FaBookOpen />
                </div>
                
                <h3>Cerita Dibagikan</h3>
                
                <span className="user-activity-value">
                  
                  {activity.storyCount}

                </span>
                
                <p>Cerita</p>

              </div>

              {/* ================= DONASI ================= */}

              <div className="user-activity-card">

                <div className="user-activity-icon gradient">
                  <FaDonate />
                </div>
                
                <h3>Total Donasi</h3>
                
                <span className="user-activity-value">
                  
                  Rp{" "}
                  {Number(activity.totalDonation).toLocaleString("id-ID")}

                </span>
                
                <p>Donasi</p>

              </div>

              
              {/* ================= PROGRAM ================= */}

              <div className="user-activity-card">
                
                <div className="user-activity-icon blue">
                  <FaGraduationCap />
                </div>
                <h3>Program Diikuti</h3>
                <span className="user-activity-value">
                  {activity.programCount}
                </span>
                  <p>Program</p>

              </div>
            
            </div>

          </div>

      </section>

      {/* =======================================================
                    PENGATURAN
      ======================================================= */}

      <section className="user-setting-section">

        <div className="user-activity-container">

          <div className="user-setting-header">

            <h2>

              <FaCog className="section-icon" />

              Pengaturan

            </h2>

            <p>Kelola akun dan preferensi Anda.</p>

          </div>

          <div className="user-setting-list">

            
            {/* ================= EDIT PROFIL ================= */}

            <button className="user-setting-item">

              <div className="user-setting-left">

                <div className="user-setting-icon pink">

                  <FaUserEdit />

                </div>

                <span>Edit Profil</span>

              </div>

              <FaChevronRight className="user-setting-arrow" />

            </button>

            {/* ================= PASSWORD ================= */}

            <button className="user-setting-item">

              <div className="user-setting-left">

                <div className="user-setting-icon blue">

                  <FaLock />

                </div>

                <span>Ubah Password</span>

              </div>

              <FaChevronRight className="user-setting-arrow" />

            </button>

            {/* ================= NOTIFIKASI ================= */}

            <button className="user-setting-item">

              <div className="user-setting-left">

                <div className="user-setting-icon yellow">

                  <FaBell />

                </div>

                <span>Notifikasi</span>

              </div>

              <FaChevronRight className="user-setting-arrow" />

            </button>

            {/* ================= LOGOUT ================= */}

            <button
              className="user-setting-item logout-item"
              onClick={() => {

                localStorage.removeItem("token");
                localStorage.removeItem("user");

                window.location.href = "/login";

              }}
            >

              <div className="user-setting-left">

                <div className="user-setting-icon red">

                  <FaSignOutAlt />

                </div>

                <span>Logout</span>

              </div>

              <FaChevronRight className="user-setting-arrow" />

            </button>

          </div>

        </div>

      </section>

      {/* =======================================================
                        FOOTER
      ======================================================= */}

      <footer className="main-footer">

        <div className="socials-container">

          <a href="facebook">

            <img
              src="/assets/icons-facebook.png"
              alt="Facebook"
              className="social-icon"
            />

          </a>

          <a href="instagram">

            <img
              src="/assets/icons-instagram.png"
              alt="Instagram"
              className="social-icon"
            />

          </a>

          <a href="twitter">

            <img
              src="/assets/icons-twitter.png"
              alt="Twitter"
              className="social-icon"
            />

          </a>

          <a href="youtube">

            <img
              src="/assets/icons-youtube.png"
              alt="YouTube"
              className="social-icon"
            />

          </a>

        </div>

        <div className="footer-links-container">

          <a href="/tentangkami">Tentang Kami</a>

          <a href="FAQ">FAQ</a>

          <a href="Hubungi Kami">Hubungi Kami</a>

        </div>

        <p className="copyright-text">

          &copy; 2025 GenderEqual

        </p>

      </footer>
      
    </div>

  );

};


export default User;