import React, { useState } from "react";
import "./css/edukasiPendidikan.css";
import "./css/edukasi.css";
import "./css/style.css";

export default function EdukasiPendidikan() {
  const [data] = useState({
    title: "Hak Pendidikan untuk Semua",
    pengertian: "Pendidikan adalah hak semua manusia tanpa memandang jenis kelamin.",
    fakta: "Masih terjadi kesenjangan pendidikan terutama bagi perempuan.",
    contoh: "Banyak anak perempuan dipaksa menikah dini.",
  });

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

      {/* ========== HALAMAN EDUKASI DETAIL ========== */}
      <div className="edukasi-page">

        {/* HERO */}
        <div className="hero">
          <h1>{data.title}</h1>
          <p>Semua orang berhak mendapatkan pendidikan tanpa diskriminasi gender</p>
        </div>

        {/* CONTENT */}
        <div className="content">

          <section>
            <h2>Pengertian</h2>
            <p>{data.pengertian}</p>
          </section>

          <section>
            <h2>Masalah yang Terjadi</h2>
            <ul>
              <li>Perempuan tidak mendapatkan akses pendidikan</li>
              <li>Anak putus sekolah</li>
            </ul>
          </section>

          <section>
            <h2>Fakta</h2>
            <p>{data.fakta}</p>
          </section>

          <section>
            <h2>Contoh Nyata</h2>
            <p>{data.contoh}</p>
          </section>

          <section>
            <h2>Solusi</h2>
            <ul>
              <li>Program pendidikan gratis</li>
              <li>Peningkatan kesadaran masyarakat</li>
            </ul>
          </section>

        </div>

        {/* CTA */}
        <div className="cta">
          <h2>Dukung Pendidikan Setara</h2>
          <p>Ambil bagian dalam menciptakan pendidikan yang adil untuk semua</p>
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