import React, { useEffect, useState } from "react";
import axios from "axios";
import "./css/edukasiKesetaraan.css";
import "./css/style.css";

export default function EdukasiKesetaraan() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/edukasi-detail/2")
      .then((res) => setData(res.data))
      .catch(() => {
        // fallback jika backend belum siap
        setData({
          title: "Kesetaraan dalam Dunia Kerja",
          pengertian:
            "Kesetaraan dalam dunia kerja berarti laki-laki dan perempuan memiliki kesempatan, hak, dan perlakuan yang sama dalam pekerjaan.",
          fakta:
            "Masih terdapat kesenjangan antara laki-laki dan perempuan dalam akses kerja dan posisi jabatan.",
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

      {/* ========== HALAMAN EDUKASI KESETARAAN ========== */}
      <div className="kesetaraan-page">

        {/* HERO */}
        <div className="hero">
          <h1>{data.title}</h1>
          <p>Laki-laki & perempuan berhak atas kesempatan kerja yang sama</p>
        </div>

        {/* CONTENT */}
        <div className="content">

          <section>
            <h2>Pengertian</h2>
            <p>{data.pengertian}</p>
          </section>

          <section>
            <h2>Masalah</h2>
            <ul>
              <li>Gap gaji antara laki-laki dan perempuan</li>
              <li>Diskriminasi dalam dunia kerja</li>
            </ul>
          </section>

          <section>
            <h2>Fakta</h2>
            <p>{data.fakta}</p>
          </section>

          <section>
            <h2>Contoh</h2>
            <p>
              Banyak perempuan mengalami kesulitan untuk naik jabatan meskipun
              memiliki kemampuan yang sama dengan laki-laki.
            </p>
          </section>

          <section>
            <h2>Solusi</h2>
            <ul>
              <li>Penerapan equal pay (upah setara)</li>
              <li>Kebijakan anti diskriminasi di tempat kerja</li>
            </ul>
          </section>

        </div>

        {/* CTA */}
        <div className="cta">
          <h2>Dukung Lingkungan Kerja Inklusif</h2>
          <p>Bersama kita bisa menciptakan dunia kerja yang adil untuk semua</p>
          <a href="/donasi" className="btn-cta">
            Dukung Sekarang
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