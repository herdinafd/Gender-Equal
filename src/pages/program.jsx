import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { FaHandsHelping } from "react-icons/fa";
import axios from "axios";

import "./css/program.css";
import "./css/style.css";

function Program() {
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/program")
      .then((res) => {
        setPrograms(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const navigate = useNavigate();

  // === Komponen Card Program (juga di luar return) ===
  const ProgramCard = ({ title, description, link }) => (
    <div
      className="program-card"
      onClick={() => navigate(link)}
      style={{ cursor: "pointer" }}
    >
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>

        <div className="card-button">
          Lihat Detail
        </div>
      </div>
    </div>
  );

  return (
    <>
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
              <a href="/program" className="dropdown-toggle nav-link active">Program
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon"/>
              </a>
              <div className="dropdown-menu">
                <a href="/testimoni" className="nav-link">Testimoni</a>
                <a href="/laporan" className="nav-link">Laporan</a>
                <a href="/donasi" className="nav-link">Donasi</a> 
                <a href="/user" className="nav-link">User</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}

      <section className="program-hero">

        <div className="program-hero-left">

          <span className="program-hero-label">
            Program • Gender Equal
          </span>

          <h1>
            Program Nyata
            <br />
            <span>Untuk Kesetaraan Gender</span>
          </h1>

          <p>
            Kami menghadirkan berbagai program yang berfokus pada
            pendidikan, pemberdayaan masyarakat, advokasi kebijakan,
            dan pengembangan kapasitas untuk menciptakan lingkungan
            yang lebih inklusif, aman, dan setara bagi semua.
          </p>

          <div className="program-hero-update">

            <div className="program-update-icon">
              <FaHandsHelping />
            </div>

            <div>
              <small>Program Aktif</small>
              <h4>4 Program Unggulan</h4>
            </div>

          </div>

          <div className="program-hero-buttons">

            <a
              href="#program-list"
              className="program-btn-primary"
            >
              Jelajahi Program
            </a>

            <a
              href="/donasi"
              className="program-btn-secondary"
            >
              Dukung Program
            </a>

          </div>

        </div>

        <div className="program-hero-right">

          <img
            src="/assets/hero-program.png"
            alt="Program Gender Equal"
          />

        </div>

      </section>

      {/* ================= PROGRAM SECTION ================= */}

      <section
        className="program-section"
        id="program-list"
      >

        <div className="program-section-title">

          <h2>
            Program Unggulan Kami
          </h2>

          <p>
            Berbagai inisiatif yang dirancang untuk meningkatkan
            kesadaran, memperkuat kapasitas masyarakat, dan
            mewujudkan kesetaraan gender secara berkelanjutan.
          </p>

        </div>
        
        <div className="program-grid">

          {programs.map((program) => (

            <div
              key={program.id}
              className="program-card"
              onClick={() => {

                if(program.id===1)
                  navigate("/programPelatihan");

                else if(program.id===2)
                  navigate("/programEdukasi");

                else if(program.id===3)
                  navigate("/programAdvokasi");

                else if(program.id===4)
                  navigate("/programMentorship");

              }}
            >

              <div className="program-card-content">

                <h3 className="program-card-title">
                  {program.title}
                </h3>

                <p className="program-card-description">
                  {program.description}
                </p>

                <div className="program-card-button">
                  Lihat Detail
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="program-cta">

        <div className="program-cta-content">

          <h2>
            Mari Berkontribusi
          </h2>

          <p>
            Bersama kita dapat memperluas dampak setiap program
            melalui partisipasi, kolaborasi, maupun dukungan
            donasi untuk menciptakan masyarakat yang lebih adil.
          </p>

          <div className="program-cta-buttons">

            <a
              href="/donasi"
              className="program-btn-primary"
            >
              Donasi Sekarang
            </a>

            <a
              href="/gabung"
              className="program-btn-secondary"
            >
              Bergabung
            </a>

          </div>

        </div>

      </section>

      {/* ========== FOOTER ========== */}
      <footer className="main-footer">
        <div className="socials-container">
          <a href="#">
            <img
              src="/assets/icons-facebook.png"
              alt="Facebook"
              className="social-icon"
            />
          </a>
          <a href="#">
            <img
              src="/assets/icons-instagram.png"
              alt="Instagram"
              className="social-icon"
            />
          </a>
          <a href="#">
            <img
              src="/assets/icons-twitter.png"
              alt="Twitter"
              className="social-icon"
            />
          </a>
          <a href="#">
            <img
              src="/assets/icons-youtube.png"
              alt="YouTube"
              className="social-icon"
            />
          </a>
        </div>
        <div className="footer-links-container">
          <a href="/tentangkami">Tentang Kami</a>
          <a href="#">FAQ</a>
          <a href="#">Hubungi Kami</a>
        </div>

        <p className="copyright-text">&copy; 2025 GenderEqual</p>
      </footer>
    </>
  );
}

export default Program;