import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaQuoteLeft, FaBookOpen } from "react-icons/fa";
import axios from "axios";
import "./css/edukasi.css";
import "./css/style.css";

function Edukasi() {
const navigate = useNavigate();

/* ===== STATE TESTIMONI ===== */
const [testimonials, setTestimonials] = useState([]);

/* ===== HELPER AVATAR ===== */
const getAvatar = (gender) => {
  if (gender === "male") {
    return "/assets/boy.jpeg";
  }

  if (gender === "female") {
    return "/assets/girl.jpeg";
  }

  return "/assets/default-avatar.png";
};

/* ===== AMBIL DATA API ===== */
useEffect(() => {
axios
  .get("http://localhost:5000/api/testimonials")
  .then((res) => {

    const latestTestimonials =
      [...res.data]
      .reverse()
      .slice(0, 3);

    setTestimonials(latestTestimonials);

  });
}, []);

return (
<>

{/* ========================= NAVBAR ========================= */} 
<header className="main-header"> 
  <div className="logo"> 
    <img src="/assets/logo-gambar.png" alt="Logo Icon" className="logo-img" />
    <img src="/assets/logo-nama.png" alt="Logo Nama" className="logo-text" />
  </div>

    <div className="nav-wrapper">
      <nav>
        <a href="/dashboard" className="nav-link"> Beranda </a>
        <a href="/tentangkami" className="nav-link"> Tentang Kami </a>
        <a href="/edukasi" className="nav-link active"> Edukasi </a>

        <div className="dropdown">
          <a href="/program" className="dropdown-toggle nav-link">
            Program
            <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon" />
          </a>

          <div className="dropdown-menu">
            <a href="/testimoni" className="nav-link"> Testimoni </a>
            <a href="/laporan" className="nav-link"> Laporan </a>
            <a href="/donasi" className="nav-link"> Donasi </a>
            <a href="/user" className="nav-link"> User </a>
          </div>
        </div>
      </nav>
    </div>
  </header>

  {/* =========================
      HERO SECTION
  ========================= */}
  <section className="edukasi-hero">

    <div className="edukasi-hero-left">

      <span className="edukasi-hero-label">
        Edukasi • Kesetaraan Gender
      </span>

      <h1>
        Edukasi untuk
        <br />
        <span>Masa Depan yang Setara</span>
      </h1>

      <p>
        Membangun masyarakat yang inklusif dimulai dari
        pemahaman. Pelajari isu kesetaraan gender,
        hak perempuan, kesempatan yang setara,
        serta langkah nyata untuk menciptakan
        lingkungan yang aman, adil, dan bebas
        diskriminasi bagi semua.
      </p>

      <div className="edukasi-hero-update">

        <div className="edukasi-update-icon">
          <FaBookOpen />
        </div>

        <div>
          <small>Materi Edukasi</small>
          <h4>20+ Topik & Artikel</h4>
        </div>

      </div>

      <div className="edukasi-hero-buttons">

        <a
          href="#topik"
          className="btn-primary"
        >
          Mulai Belajar
        </a>

        <a
          href="#video"
          className="btn-secondary"
        >
          Tonton Video
        </a>

      </div>

    </div>

    <div className="edukasi-hero-right">

      <img
        src="/assets/gender-equality5.png"
        alt="Gender Equality"
      />

    </div>

  </section>

  {/* =========================
      FAKTA & STATISTIK
  ========================= */}
  <section className="edukasi-statistik-section">

    <div className="edukasi-section-title">
      <h2>Fakta & Statistik Gender</h2>

      <p>
        Data dan fakta yang menunjukkan pentingnya
        kesetaraan gender di dunia.
      </p>
    </div>

    <div className="edukasi-statistik-grid">

      <div className="edukasi-stat-card">
        <img src="/assets/icons-book.png" alt="Education"/>

        <h3>129 Juta</h3>

        <p>
          Anak perempuan di dunia masih belum
          mendapatkan akses pendidikan yang layak.
        </p>
      </div>

      <div className="edukasi-stat-card">
        <img src="/assets/icons-briefcase.png" alt="Work"/>

        <h3>23%</h3>

        <p>
          Rata-rata kesenjangan pendapatan perempuan
          dibandingkan laki-laki secara global.
        </p>
      </div>

      <div className="edukasi-stat-card">
        <img src="/assets/icons-hand.png" alt="Violence"/>

        <h3>1 dari 3</h3>

        <p>
          Perempuan pernah mengalami kekerasan
          berbasis gender selama hidupnya.
        </p>
      </div>

      <div className="edukasi-stat-card">
        <img src="/assets/icons-elections.png" alt="Politics" />

        <h3>27%</h3>

        <p>
          Kursi parlemen dunia saat ini
          ditempati oleh perempuan.
        </p>
      </div>

    </div>
  </section>

  {/* =========================
      TOPIK EDUKASI
  ========================= */}
  <section className="edukasi" id="topik">
    
    <div className="edukasi-section-title">
      <h2>Topik Edukasi Utama</h2>

      <p>
        Pelajari berbagai isu penting yang menjadi
        fondasi dalam mewujudkan kesetaraan gender.
      </p>
    </div>

    <div className="edukasi-container">

      <div
        className="edukasi-box-pink"
        style={{
          backgroundImage: "url('/assets/hak-pendidikan.jpg')",
        }}
        onClick={() => navigate("/pendidikan")}
      >

        <div className="edukasi-overlay"></div>

        <img
          src="/assets/icons-book.png"
          alt="Pendidikan"
        />

        <p>
          Hak Pendidikan
          <br />
          untuk Semua
        </p>

        <span className="edukasi-arrow">
          →
        </span>

      </div>

      <div
        className="edukasi-box-pink"
        style={{
          backgroundImage: "url('/assets/kesetaraan-kerja.jpg')",
        }}
        onClick={() => navigate("/kesetaraan")}
      >

        <div className="edukasi-overlay"></div>

        <img
          src="/assets/icons-briefcase.png"
          alt="Kesetaraan"
        />

        <p>
          Kesetaraan dalam
          <br />
          Dunia Kerja
        </p>

        <span className="edukasi-arrow">
          →
        </span>

      </div>

      <div
        className="edukasi-box-pink"
        style={{
          backgroundImage: "url('/assets/stop-kekerasan.jpg')",
        }}
        onClick={() => navigate("/kekerasan")}
      >

        <div className="edukasi-overlay"></div>

        <img
          src="/assets/icons-hand.png"
          alt="Kekerasan"
        />

        <p>
          Hentikan
          <br />
          Kekerasan Gender
        </p>

        <span className="edukasi-arrow">
          →
        </span>

      </div>

      <div
        className="edukasi-box-pink"
        style={{
          backgroundImage: "url('/assets/politik.jpg')",
        }}
        onClick={() => navigate("/politik")}
      >

        <div className="edukasi-overlay"></div>

        <img
          src="/assets/icons-elections.png"
          alt="Politik"
        />

        <p>
          Partisipasi Setara dalam
          <br />
          Politik dan Kepemimpinan
        </p>

        <span className="edukasi-arrow">
          →
        </span>

      </div>
    </div>

  </section>

  {/* =========================
      ARTIKEL EDUKASI
  ========================= */}
  <section className="edukasi-artikel-section">
    
    <div className="edukasi-section-title">
        <h2>Artikel Edukasi</h2>

        <p>
            Temukan berbagai artikel mengenai kesetaraan gender,
            pemberdayaan perempuan, dan isu sosial terkini.
        </p>
    </div>

    <div className="edukasi-artikel-container">

      <div className="edukasi-artikel-box">
        <img
          src="/assets/7-tokoh-perempuan.jpeg"
          alt="Tokoh G20"
        />

        <div className="edukasi-artikel-content">

          <span className="edukasi-artikel-tag">
            Tokoh G20
          </span>

          <h3>
            7 Tokoh Perempuan yang Berperan
            dalam KTT G20 di Bali
          </h3>

          <p>
            Indonesia berkesempatan menjadi tuan rumah
            KTT G20 di Nusa Dua Bali. Sejumlah tokoh
            perempuan memainkan peran penting dalam
            berbagai forum internasional yang
            mendukung pembangunan berkelanjutan.
          </p>

          <Link
              to="/tokohperempuan"
              className="edukasi-btn-article"
          >
              Baca Selengkapnya
          </Link>

        </div>

      </div>

      <div className="edukasi-artikel-box">
        <img
          src="/assets/partisipasi.png"
          alt="Forum WEF"
        />

        <div className="edukasi-artikel-content">

          <span className="edukasi-artikel-tag">
            Women Economic Forum
          </span>

          <h3>
            Partisipasi Kementerian PPPA
            dalam Women Economic Forum ke-74
            di Bali
          </h3>

          <p>
            Kementerian PPPA Republik Indonesia
            berpartisipasi aktif dalam Women Economic
            Forum sebagai bentuk dukungan terhadap
            pemberdayaan perempuan dan kesetaraan.
          </p>

          <Link
              to="/partisipasi"
              className="edukasi-btn-article"
          >
              Baca Selengkapnya
          </Link>

        </div>

      </div>
    
    </div>

  </section>


  {/* =========================
      VIDEO EDUKASI
  ========================= */}
  <section
    className="edukasi-video-section"
    id="video"
  >

    <div className="edukasi-section-title">
        <h2>Video Edukasi</h2>

        <p>
            Pelajari bagaimana teknologi, kebijakan,
            dan komunitas dapat menciptakan dunia
            yang lebih adil dan setara.
        </p>
    </div>

    <div className="edukasi-video-container">
        <iframe
            src="https://www.youtube.com/embed/8EQLx-W1Vh4"
            title="Video Edukasi Gender Equality"
            allowFullScreen
        ></iframe>
    </div>

  </section>

  {/* =========================
      QUIZ INTERAKTIF
  ========================= */}
  <section className="edukasi-quiz-section">

    <div className="edukasi-section-title">
      <h2>Quiz Interaktif</h2>

      <p>
        Uji pemahamanmu tentang
        kesetaraan gender.
      </p>
    </div>

    <div className="edukasi-quiz-card">

      <h3>
        Apakah laki-laki dan perempuan
        memiliki hak yang sama dalam
        pendidikan?
      </h3>

      <div className="edukasi-quiz-options">
        <button>Ya</button>
        <button>Tidak</button>
      </div>

    </div>

  </section>

   {/* ========== TESTIMONI ========== */}

  <section className="edukasi-testimonial-section">

    <div className="edukasi-section-title">
      <h2>Cerita & Inspirasi Nyata</h2>

      <p>
        Pengalaman nyata dari masyarakat yang telah
        merasakan pentingnya kesetaraan gender dalam
        kehidupan sehari-hari.
      </p>
    </div>

    <div className="edukasi-testimonial-container">

      {testimonials.map((item) => (

        <div
          className="edukasi-testimonial-card"
          key={item.id}
        >
          
          <FaQuoteLeft className="quote-icon"/>

          <p>"{item.message}"</p>

          <div className="edukasi-testimonial-user">

            <img
              src={getAvatar(item.gender)}
              alt={item.name}
            />

            <span>{item.name}</span>

          </div>

        </div>

      ))}

    </div>

  </section>

  {/* =========================
      FAQ
  ========================= */}
  <section className="edukasi-faq-section">

    <div className="edukasi-section-title">
      <h2>Pertanyaan Umum</h2>
    </div>

    <div className="edukasi-faq-container">

      <details>
        <summary>
          Apa itu kesetaraan gender?
        </summary>

        <p>
          Kesetaraan gender adalah kondisi
          dimana laki-laki dan perempuan
          memiliki hak, kesempatan,
          dan perlakuan yang sama.
        </p>
      </details>

      <details>
        <summary>
          Mengapa kesetaraan gender penting?
        </summary>

        <p>
          Karena membantu menciptakan
          masyarakat yang lebih adil,
          inklusif, dan produktif.
        </p>
      </details>

      <details>
        <summary>
          Bagaimana cara mendukung
          kesetaraan gender?
        </summary>

        <p>
          Dengan menghormati hak setiap
          individu, menolak diskriminasi,
          dan mendukung kesempatan yang
          setara bagi semua.
        </p>
      </details>

      <details>
        <summary>
          Apa manfaat kesetaraan gender?
        </summary>

        <p>
          Meningkatkan kesejahteraan,
          kualitas pendidikan,
          partisipasi ekonomi,
          dan pembangunan sosial.
        </p>
      </details>

    </div>

  </section>

  {/* =========================
      CTA MODERN
  ========================= */}
  <section className="edukasi-cta-section">

    <div className="edukasi-cta-content">

      <h2>
        Ayo Bertindak!
      </h2>

      <p>
        Bersama kita dapat mewujudkan
        masyarakat yang lebih adil dan
        inklusif. Mulailah dengan belajar,
        berbagi informasi, dan ikut
        mendukung program kesetaraan
        gender.
      </p>

      <div className="edukasi-cta-buttons">

        <Link
            to="/gabung"
            className="edukasi-cta-button"
        >
            Gabung Sekarang
        </Link>

        <Link
            to="/testimoni"
            className="cta-button-outline"
        >
            Bagikan Ceritamu
        </Link>

      </div>

    </div>

  </section>

  {/* =========================
      FOOTER
  ========================= */}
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

      <a href="/tentangkami">
        Tentang Kami
      </a>

      <a href="#">
        FAQ
      </a>

      <a href="#">
        Hubungi Kami
      </a>

    </div>

    <p className="copyright-text">
      © 2025 GenderEqual
    </p>

  </footer>
  </>
  );
}

export default Edukasi;