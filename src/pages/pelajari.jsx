import React from "react";
import { edukasiData } from "../data/edukasiData";
import "./css/pelajari.css";
import "./css/style.css";

function Pelajari() {
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="main-header">
        <div className="logo">
          <img
            src="/assets/logo-gambar.png"
            alt="Logo Icon"
            className="logo-img"
          />
          <img
            src="/assets/logo-nama.png"
            alt="Logo Nama"
            className="logo-text"
          />
        </div>

        <div className="nav-wrapper">
          <nav>
            <a href="/dashboard" className="nav-link">
              Beranda
            </a>

            <a href="/tentangkami" className="nav-link">
              Tentang Kami
            </a>

            <a href="/edukasi" className="nav-link active">
              Edukasi
            </a>

            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link">
                Program
                <img
                  src="/assets/icons-expand-arrow.png"
                  className="nav-icon"
                  alt="Expand"
                />
              </a>

              <div className="dropdown-menu">
                <a href="/testimoni" className="nav-link">
                  Testimoni
                </a>

                <a href="/laporan" className="nav-link">
                  Laporan
                </a>

                <a href="/donasi" className="nav-link">
                  Donasi
                </a>

                <a href="/user" className="nav-link">
                  User
                </a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            Edukasi Kesetaraan Gender
          </span>

          <h1>
            Pelajari dan Pahami
            <span> Gender Equality</span>
          </h1>

          <p>
            Temukan berbagai artikel edukatif, informasi terkini,
            dan wawasan mendalam mengenai kesetaraan gender,
            pemberdayaan perempuan, hak anak, serta isu sosial
            yang relevan di Indonesia.
          </p>

          <div className="hero-buttons">
            <a href="#artikel" className="hero-btn-primary">
              Jelajahi Artikel
            </a>

            <a href="/dashboard" className="hero-btn-secondary">
              Kembali ke Beranda
            </a>
          </div>
        </div>
      </section>

      {/* ================= INFO ================= */}
      <section className="info-section">
        <div className="info-card">
          <h3>100+</h3>
          <p>Artikel Edukasi</p>
        </div>

        <div className="info-card">
          <h3>12+</h3>
          <p>Topik Gender</p>
        </div>

        <div className="info-card">
          <h3>2025</h3>
          <p>Update Terbaru</p>
        </div>
      </section>

      {/* ================= SECTION TITLE ================= */}
      <section className="section-header" id="artikel">
        <h2>Artikel Edukasi Pilihan</h2>

        <p>
          Kumpulan artikel pilihan yang membahas isu gender,
          pendidikan, pemberdayaan perempuan, perlindungan anak,
          hingga kebijakan publik yang mendukung kesetaraan.
        </p>
      </section>

      {/* ================= CARD GRID ================= */}
      <main className="edukasi-page-container">
        <section className="edukasi-box-container">
          {edukasiData.map((data) => (
            <div key={data.id} className="edukasi-box">
              <div className="image-wrapper">
                <img
                  src={data.image}
                  alt={data.title}
                  className="edukasi-box-image"
                />
              </div>

              <div className="card-content">
                <h3 className="edukasi-box-title">
                  {data.title}
                </h3>

                <p className="edukasi-box-summary">
                  {data.summary}
                </p>

                <a
                  href={`/bacadetail?id=${data.id}`}
                  className="edukasi-box-cta"
                >
                  Baca Selengkapnya →
                </a>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* ================= CTA ================= */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>
            Mari Bangun Masyarakat yang Lebih Adil dan Inklusif
          </h2>

          <p>
            Pemahaman adalah langkah awal menuju perubahan.
            Pelajari lebih banyak dan sebarkan wawasan mengenai
            kesetaraan gender kepada lingkungan sekitar.
          </p>

          <a href="/edukasi" className="cta-btn">
            Pelajari Lebih Banyak
          </a>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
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

        <p className="copyright-text">
          &copy; 2025 GenderEqual
        </p>
      </footer>
    </>
  );
}

export default Pelajari;