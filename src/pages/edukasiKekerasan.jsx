import React, { useEffect, useState } from "react";
import axios from "axios";
import "./css/edukasiKekerasan.css";
import "./css/edukasi.css";
import "./css/style.css";

export default function EdukasiKekerasan() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/edukasi-detail/3")
      .then((res) => setData(res.data))
      .catch(() => {
        // fallback jika backend belum ada
        setData({
          title: "Hentikan Kekerasan Gender",
          pengertian:
            "Kekerasan gender adalah tindakan yang merugikan seseorang berdasarkan jenis kelamin atau identitas gender.",
          fakta:
            "Kasus kekerasan gender masih tinggi dan banyak yang tidak dilaporkan.",
        });
      });
  }, []);

  if (!data) return <div className="loading">Loading...</div>;

  return (
    <>
      {/* ========== NAVBAR ========== */}
      <header className="main-header">
        <div className="logo">
          <img src="/assets/logo-gambar.png" alt="Logo Icon" className="logo-img" />
          <img src="/assets/logo-nama.png" alt="Logo Nama" className="logo-text" />
        </div>

        <div className="nav-wrapper">
          <nav>
            <a href="/dashboard" className="nav-link">Beranda</a>
            <a href="/tentangkami" className="nav-link">Tentang Kami</a>
            <a href="/edukasi" className="nav-link active">Edukasi</a>

            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link">
                Program
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon" />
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

      {/* ========== HALAMAN UTAMA ========== */}
      <div className="kekerasan-page">

        {/* HERO */}
        <div className="hero">
          <h1>{data.title}</h1>
          <p>Hentikan segala bentuk kekerasan berbasis gender</p>
        </div>

        {/* CONTENT */}
        <div className="content">

          <section>
            <h2>Pengertian</h2>
            <p>{data.pengertian}</p>
          </section>

          <section>
            <h2>Jenis Kekerasan</h2>
            <ul>
              <li>Kekerasan fisik</li>
              <li>Kekerasan verbal</li>
              <li>Kekerasan online (cyber harassment)</li>
            </ul>
          </section>

          <section>
            <h2>Fakta</h2>
            <p>{data.fakta}</p>
          </section>

          <section>
            <h2>Contoh Kasus</h2>
            <p>
              Banyak korban mengalami kekerasan dalam rumah tangga, pelecehan di tempat kerja,
              hingga perundungan di media sosial.
            </p>
          </section>

          <section>
            <h2>Cara Mengatasi</h2>
            <ul>
              <li>Edukasi masyarakat tentang kesetaraan gender</li>
              <li>Mendorong korban untuk berani melapor</li>
            </ul>
          </section>

        </div>

        {/* CTA */}
        <div className="cta">
          <h2>Laporkan & Lindungi Korban</h2>
          <p>Jangan diam. Setiap laporan bisa menyelamatkan seseorang</p>
          <a href="/laporan" className="btn-cta">
            Laporkan Sekarang
          </a>
        </div>

      </div>

      {/* ========== FOOTER ========== */}
      <footer className="main-footer">
        <div className="socials-container">
          <a href="#"><img src="/assets/icons-facebook.png" alt="Facebook" className="social-icon" /></a>
          <a href="#"><img src="/assets/icons-instagram.png" alt="Instagram" className="social-icon" /></a>
          <a href="#"><img src="/assets/icons-twitter.png" alt="Twitter" className="social-icon" /></a>
          <a href="#"><img src="/assets/icons-youtube.png" alt="YouTube" className="social-icon" /></a>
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