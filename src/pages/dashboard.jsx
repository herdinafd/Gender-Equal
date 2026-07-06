import React, { useEffect, useState, useRef } from "react"; 
import axios from "axios";
import { FaGlobeAsia, FaQuoteLeft } from "react-icons/fa";
import "./css/style.css";
import "./css/dashboard.css";  

function Dashboard() { 

  const [content, setContent] = useState({
    heroTitle: "",
    heroDesc: "",
    heroImage: "",
    highlightTitle: "",
    highlightImage: "",
    btn1: "",
    btn2: "",
    footer: {
      facebook: "",
      instagram: "",
      twitter: "",
      youtube: "",
      copyright: ""
    }
  });


  const sliderRef = useRef(null);

  /*==== STATE TESTIMONI ==== */
  const [testimonials, setTestimonials] = useState([]);

  /*==== HELPER AVATAR ==== */
  const getAvatar = (gender) => {
    if (gender === "male") {
      return "/assets/boy.jpeg";
    }

    if (gender === "female") {
      return "/assets/girl.jpeg";
    }

    return "/assets/default-avatar.png";
  };

  /* ==== AMBIL DATA API ==== */
  useEffect(() => {
  axios
    .get("http://localhost:5000/api/testimonials")
    .then((res) => {

      const latestTestimonials =
        [...res.data]
        .reverse()
        .slice(0, 2);

      setTestimonials(latestTestimonials);

    });
  }, []);

  /* ✅ PINDAHKAN KE SINI (FIX ERROR HALAMAN PUTIH) */
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Silakan login terlebih dahulu!");
      window.location.href = "/login";
    }
  }, []); 

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  /* =========================
     LOAD DATA
  ========================= */
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("dashboardContent"));

    if (data) {
      setContent({
        heroTitle: data.heroTitle || "",
        heroDesc: data.heroDesc || "",
        heroImage: data.heroImage || "/assets/gender-equality-1.png",

        highlightTitle: data.highlightTitle || "",
        highlightImage: data.highlightImage || "/assets/gender-equality-2.png",
        btn1: data.btn1 || "",
        btn2: data.btn2 || "",

        footer: {
          facebook: data.footer?.facebook || "#",
          instagram: data.footer?.instagram || "#",
          twitter: data.footer?.twitter || "#",
          youtube: data.footer?.youtube || "#",
          copyright: data.footer?.copyright || "© 2025"
        }
      });
    }
  }, []);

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
          <a href="/dashboard" className="nav-link active">Beranda</a> 
          <a href="/tentangkami" className="nav-link">Tentang Kami</a> 
          <a href="/edukasi" className="nav-link">Edukasi</a> 
          <div className="dropdown"> 
            <div className="dropdown-toggle nav-link">
              Program
              <img src="/assets/icons-expand-arrow.png" className="nav-icon" />
            </div>

            <div className="dropdown-menu"> 
              <a href="/testimoni" className="nav-link">Testimoni</a> 
              <a href="/laporan" className="nav-link">Laporan</a> 
              <a href="/donasi" className="nav-link">Donasi</a>
              <a href="/user" className="nav-link">User</a>
            </div> 
          </div> 
          <a href="/register" className="register-btn bold">Get Started</a> 
        </nav> 
      </div> 
    </header> 

    {/* ================= HERO ================= */}

    <section className="dashboard-hero">

      <div className="dashboard-hero-left">

        <span className="dashboard-hero-label">
          Gender Equal • Platform Edukasi
        </span>

        <h1>
          {content.heroTitle}
        </h1>

        <p>
          {content.heroDesc}
        </p>

        <div className="dashboard-hero-update">
          <div className="dashboard-update-icon">
            <FaGlobeAsia />
          </div>

          <div>
            <small>Gerakan Kesetaraan</small>
            <h4>1000+ Komunitas Bergabung</h4>
          </div>
        </div>

        <div className="dashboard-hero-buttons">
          <a
            href="/readmore"
            className="dashboard-btn-primary"
          >
            Read More
          </a>

          <a
            href="/edukasi"
            className="dashboard-btn-secondary"
          >
            Mulai Belajar
          </a>
        </div>

      </div>

      <div className="dashboard-hero-right">
        <img
          src={content.heroImage}
          alt="Gender Equal Hero"
        />
      </div>

    </section>

    {/* ========== STATISTIK ========== */}
    <section className="dashboard-stats-section">
      <div className="dashboard-stat-card">
        <h2>1,200+</h2>
        <p>Pengguna Aktif</p>
      </div>

      <div className="dashboard-stat-card">
        <h2>Rp 50jt+</h2>
        <p>Total Donasi</p>
      </div>

      <div className="dashboard-stat-card">
        <h2>100+</h2>
        <p>Artikel Edukasi</p>
      </div>
    </section>

    {/* ================= ARTIKEL TERBARU ================= */}

    <section className="dashboard-preview">

      <div className="dashboard-preview-title">

        <span className="dashboard-preview-label">
          Artikel & Berita
        </span>

        <h2>
          Wawasan
          <br />
          <span>Kesetaraan Gender</span>
        </h2>

        <p>
          Temukan berbagai artikel, berita, edukasi, serta informasi
          terbaru mengenai kesetaraan gender, pemberdayaan perempuan,
          perlindungan anak, hingga perkembangan kebijakan inklusif
          di Indonesia dan dunia.
        </p>

      </div>

      {/* Tombol Kiri */}

      <button
        className="dashboard-preview-scroll left"
        onClick={scrollLeft}
      >
        &lt;
      </button>

      {/* Slider */}

      <div
        className="dashboard-preview-slider"
        ref={sliderRef}
      >

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_1.png" alt="" />
          <h4>
            Menteri PPPA: Sekolah Rakyat Jamin Hak Pendidikan,
            Pengasuhan, dan Perlindungan Anak
          </h4>
          <a href="/artikel1">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_2.jpeg" alt="" />
          <h4>
            Mendikdasmen Sampaikan Sederet Upaya Pemerintah
            Wujudkan Pendidikan Bermutu untuk Semua
          </h4>
          <a href="/artikel2">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_3.jpg" alt="" />
          <h4>
            Bersatu Merespons Dampak Kesehatan Jiwa
            Kekerasan Digital
          </h4>
          <a href="/artikel3">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_4.jpg" alt="" />
          <h4>
            Perempuan dalam Politik Indonesia:
            Antara Angka, Realitas, dan Harapan
          </h4>
          <a href="/artikel4">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_5.png" alt="" />
          <h4>
            Dorong Kesetaraan Gender,
            Pemerintah Canangkan Bulan
            Pemberdayaan Perempuan
          </h4>
          <a href="/artikel5">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_6.jpeg" alt="" />
          <h4>
            Kemenko PMK Perkuat Koordinasi
            Lintas Sektor Dorong Kebijakan
            Iklim Inklusif
          </h4>
          <a href="/artikel6">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_7.jpg" alt="" />
          <h4>
            BTN Dukung Kesetaraan Gender
            dan Pemberdayaan Perempuan
          </h4>
          <a href="/artikel7">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_8.jpg" alt="" />
          <h4>
            Komnas Perempuan:
            Perdagangan Orang Erat
            dengan Diskriminasi Gender
          </h4>
          <a href="/artikel8">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_9.jpg" alt="" />
          <h4>
            OJK:
            Literasi Keuangan Perempuan
            Pelaku UMKM Lebih Rendah
          </h4>
          <a href="/artikel9">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_10.jpg" alt="" />
          <h4>
            Potret Kekerasan Terhadap
            Perempuan yang Terus Meningkat
          </h4>
          <a href="/artikel10">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_11.jpg" alt="" />
          <h4>
            Kesetaraan Gender
            di Era Prabowo
          </h4>
          <a href="/artikel11">
            Baca Selengkapnya
          </a>
        </div>

        <div className="dashboard-preview-card">
          <img src="/assets/artikel_12.jpg" alt="" />
          <h4>
            International Women's Day 2026:
            Kepemimpinan Perempuan untuk
            Indonesia yang Lebih Inklusif
          </h4>
          <a href="/artikel12">
            Baca Selengkapnya
          </a>
        </div>

      </div>

      {/* Tombol Kanan */}

      <button
        className="dashboard-preview-scroll right"
        onClick={scrollRight}
      >
        &gt;
      </button>

    </section>

    {/* ================= TESTIMONI ================= */}

    <section className="dashboard-testimoni">

      <div className="dashboard-testimoni-title">

        <span className="dashboard-testimoni-label">
          Cerita Inspiratif
        </span>

        <h2>
          Pengalaman Nyata
          <br />
          <span>Bersama Gender Equal</span>
        </h2>

        <p>
          Kisah inspiratif dari masyarakat yang telah merasakan
          manfaat edukasi, advokasi, mentoring, maupun berbagai
          program Gender Equal dalam menciptakan lingkungan yang
          lebih aman, setara, dan inklusif.
        </p>

      </div>

      <div className="dashboard-testimoni-grid">

        {testimonials.map((item) => (

          <div
            className="dashboard-testimoni-card"
            key={item.id}
          >

            <FaQuoteLeft className="dashboard-testimoni-quote" />

            <p>
              "{item.message}"
            </p>

            <div className="dashboard-testimoni-user">

              <img
                src={getAvatar(item.gender)}
                alt={item.name}
              />

              <div>

                <h4>{item.name}</h4>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>

    {/* ================= HIGHLIGHT ================= */}

    <section className="dashboard-highlight">

      <div className="dashboard-highlight-left">

        <h2>
          Kesetaraan Bukan Pilihan,
          <br />
          <span>Tapi Kebutuhan</span>
        </h2>

        <p>
          Kesetaraan gender bukan hanya mengenai hak perempuan,
          tetapi tentang memberikan kesempatan yang sama bagi
          setiap individu untuk berkembang, berkarya, dan
          berkontribusi dalam masyarakat tanpa diskriminasi.
        </p>

        <div className="dashboard-highlight-buttons">

          <a
            href="/edukasi"
            className="dashboard-btn-primary"
          >
            {content.btn1}
          </a>

          <a
            href="/gabung"
            className="dashboard-btn-secondary"
          >
            {content.btn2}
          </a>

        </div>

      </div>

      <div className="dashboard-highlight-right">

        <img
          src={content.highlightImage}
          alt="Gender Equality"
        />

      </div>

    </section>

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

export default Dashboard;