import React from "react";
import "./css/edukasi.css";
import "./css/style.css";

function Edukasi() {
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

      {/* ========== BAGIAN EDUKASI (4 BOX) ========== */}
      <section className="edukasi">
        <div className="edukasi-container">
          <div
            className="edukasi-box pink"
            style={{ backgroundImage: "url('/assets/hak-pendidikan.jpg')" }}
          >
            <img src="/assets/icons-book.png" alt="icon 1" />
            <p>Hak Pendidikan untuk Semua</p>
          </div>

          <div
            className="edukasi-box pink"
            style={{ backgroundImage: "url('/assets/kesetaraan-kerja.jpg')" }}
          >
            <img src="/assets/icons-briefcase.png" alt="icon 2" />
            <p>Kesetaraan dalam Dunia Kerja</p>
          </div>

          <div
            className="edukasi-box pink"
            style={{ backgroundImage: "url('/assets/stop-kekerasan.jpg')" }}
          >
            <img src="/assets/icons-hand.png" alt="icon 3" />
            <p>Hentikan Kekerasan Gender</p>
          </div>

          <div
            className="edukasi-box pink"
            style={{ backgroundImage: "url('/assets/politik.jpg')" }}
          >
            <img src="/assets/icons-elections.png" alt="icon 4" />
            <p>Partisipasi Setara dalam Politik dan Kepemimpinan</p>
          </div>
        </div>
      </section>

      {/* ========== ARTIKEL EDUKASI ========== */}
      <section className="artikel-section">
        {/* Artikel 1 */}
        <div className="artikel-box">
          <img src="/assets/7-tokoh-perempuan.jpeg" alt="Tokoh G20" />
          <div className="artikel-content">
            <h3>7 Tokoh Perempuan yang Berperan dalam KTT G20 di Bali</h3>
            <p>
              Indonesia berkesempatan menjadi tuan rumah KTT G20 di Nusa Dua, Bali, pada 15–16
              November 2022. Sejumlah tokoh perempuan turut mengambil peran penting dalam forum
              tersebut...
            </p>
            <a href="/tokohperempuan" className="btn-article">Baca Selengkapnya</a>
          </div>
        </div>

        {/* Artikel 2 */}
        <div className="artikel-box">
          <img src="/assets/partisipasi.png" alt="Forum WEF" />
          <div className="artikel-content">
            <h3>Partisipasi Kementerian PPPA dalam Women Economic Forum ke-74 di Bali</h3>
            <p>
              Dalam acara Women Economic Forum (WEF) ke-74, Kementerian PPPA Republik Indonesia
              turut serta dalam acara tersebut...
            </p>
            <a href="/partisipasi" className="btn-article">Baca Selengkapnya</a>
          </div>
        </div>
      </section>

      {/* ========== VIDEO SECTION ========== */}
        <section className="video-section">
          <h2>Video Edukasi</h2>
          <p>
            Pelajari bagaimana teknologi, kebijakan, dan komunitas bisa menciptakan dunia yang lebih adil gender.
          </p>
          <div className="video-container">
            <iframe
              src="https://www.youtube.com/embed/8EQLx-W1Vh4"
              frameBorder="0"
              allowFullScreen
              title="Video Edukasi Gender Equality"
            ></iframe>
          </div>
        </section>

      {/* ========== CTA SECTION ========== */}
        <section className="cta-section">
          <h2>Ayo Bertindak</h2>
          <p>
            Gabung dalam gerakan kesetaraan gender. Ikuti program, sebarkan informasi, atau bagikan ceritamu.
            </p>
          <a href="/gabung" className="cta-button">Gabung Sekarang</a>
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

export default Edukasi;