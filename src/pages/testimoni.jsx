import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/testimoni.css";
import "./css/style.css";
import { FaPenFancy, FaQuoteLeft } from "react-icons/fa";
import axios from "axios"; // === TAMBAHAN UNTUK API ===

/* ===== KOMPONEN KARTU TESTIMONI ===== */
const TestimoniCard = ({ quote, name, avatar }) => (
  <div className="testimoni-card">
    <div className="quote-mark">❝</div>
    <p className="testimoni-quote">“{quote}”</p>
    <div className="testimoni-author">
      <img
        src={avatar || "/assets/default-avatar.png"}
        alt={name}
        className="author-avatar"
      />
      <span className="author-name">{name}</span>
    </div>
  </div>
);

/* ===== HALAMAN TESTIMONI UTAMA ===== */
const Testimoni = () => {
  const navigate = useNavigate();

  // === STATE BARU UNTUK MENYIMPAN DATA API ===
  const [testimonials, setTestimonials] = useState([]);

  const handleTulisCeritamu = () => {
    navigate("/tuliscerita");
  };

  // === DATA DEFAULT (JIKA API BELUM ADA DATA) ===
  const testimonialsData = [
    {
      name: "Ayu S.",
      quote:
        "Berkat program mentorship, saya lebih percaya diri dalam meniti karir di bidang yang didominasi laki-laki.",
      avatar: "/assets/avatar-wanita.jpeg",
    },
    {
      name: "Budi H.",
      quote:
        "Edukasi yang diberikan membuka mata saya tentang pentingnya peran setara di rumah dan pekerjaan.",
      avatar: "/assets/avatar-pria.jpeg",
    },
    {
      name: "Citra D.",
      quote:
        "Situs ini adalah sumber inspirasi dan dukungan yang luar biasa untuk perjuangan kesetaraan gender.",
      avatar: "/assets/avatar-wanita.jpeg",
    },
    {
      name: "Dewi R.",
      quote:
        "Melalui komunitas ini, saya menemukan semangat dan jaringan dukungan yang membantu saya berkembang.",
      avatar: "/assets/avatar-wanita.jpeg",
    },
  ];

  // === TAMBAHAN: AMBIL DATA TESTIMONI DARI BACKEND ===
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/testimonials")
      .then((res) => {
        setTestimonials(res.data);
      })
      .catch((err) => {
        console.log("Gagal mengambil testimoni:", err);
      });
  }, []);

  // === JIKA API ADA DATA MAKA GUNAKAN DATA API ===
  const dataFinal =
    testimonials.length > 0 ? testimonials : testimonialsData;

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
            <a href="/edukasi" className="nav-link">Edukasi</a>
            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link active">
                Program
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon" />
              </a>
              <div className="dropdown-menu">
                <a href="/testimoni" className="nav-link active">Testimoni</a>
                <a href="/laporan" className="nav-link">Laporan</a>
                <a href="/donasi" className="nav-link">Donasi</a>
                <a href="/user" className="nav-link">User</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* ========== TESTIMONI SECTION ========== */}
      <main className="testimoni-page">

        {/* === Hero Section === */}
        <section className="testimoni-hero">
          <h1 className="hero-title">Cerita & Inspirasi Nyata</h1>
          <p className="hero-subtitle">
            Dengarkan kisah mereka yang telah merasakan dampak positif dari
            gerakan kesetaraan gender. Setiap cerita membawa pesan kekuatan dan
            harapan.
          </p>
        </section>

        {/* === Testimoni Grid === */}
        <section className="testimoni-grid">
          {dataFinal.map((testimoni, index) => (
            <TestimoniCard
              key={index}
              quote={testimoni.quote || testimoni.message}
              name={testimoni.name}
              avatar={testimoni.avatar}
            />
          ))}
        </section>

        {/* === Call to Action === */}
        <section className="share-story">
          <h2>Bagikan Ceritamu ✍️</h2>
          <p>Berikan inspirasi kepada orang lain melalui pengalamanmu!</p>
          <button className="share-btn" onClick={() => navigate("/tuliscerita")}>
            <FaPenFancy className="btn-icon" /> Tulis Ceritamu
          </button>
        </section>

      </main>

      {/* ========== FOOTER SECTION ========== */}
      <footer className="main-footer">
        <div className="socials-container">
          <a href="#">
            <img src="/assets/icons-facebook.png" alt="Facebook" className="social-icon"/>
          </a>
          <a href="#">
            <img src="/assets/icons-instagram.png" alt="Instagram" className="social-icon"/>
          </a>
          <a href="#">
            <img src="/assets/icons-twitter.png" alt="Twitter" className="social-icon"/>
          </a>
          <a href="#">
            <img src="/assets/icons-youtube.png" alt="YouTube" className="social-icon"/>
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
};

export default Testimoni;