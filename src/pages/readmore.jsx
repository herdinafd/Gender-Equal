import React from "react";
import "./css/readmore.css";
import "./css/style.css";

function Readmore() {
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

      {/* ========== READMORE SECTION ========== */}
      <main className="readmore-container">
        <h1 className="readmore-title">
          Ring the Bell for Gender Equality 2025: Dorong Kebijakan Inklusif
        </h1>
        <p className="readmore-meta">
          Dipublikasikan: 7 Maret 2025 · Topik:{" "}
          <span className="tag">Kebijakan</span>,{" "}
          <span className="tag">Kesetaraan Gender</span>
        </p>
        <img
          src="/assets/berita-gender.jpg"
          alt="Berita Gender Equality"
          className="readmore-image"
        />

        <div className="readmore-content">
          <p>
            <strong>Jakarta, 7 Maret 2025</strong> – Dalam rangka Hari
            Perempuan Internasional, PT Bursa Efek Indonesia (BEI) bersama UN
            Women, IGCN, IFC, dan IBCWE menggelar acara tahunan{" "}
            <em>Ring the Bell for Gender Equality</em> (RTBFGE) ke-6 dengan tema{" "}
            <em>
              "How to Maintain Work-Life Integration: Policies that Empower Women"
            </em>
            . Acara ini bertujuan mendorong kebijakan dan budaya kerja yang lebih
            inklusif.
          </p>

          <p>
            RTBFGE adalah kampanye global yang diikuti oleh 117 bursa efek dunia
            dan didukung oleh UN SSE, UN Women, dan WFE. Di Indonesia,
            partisipasi perempuan dalam angkatan kerja masih rendah (55%) dan
            kesenjangan upah serta representasi kepemimpinan masih menjadi
            tantangan.
          </p>

          <p>
            Acara ini dihadiri oleh pemimpin perusahaan, pembuat kebijakan, dan
            aktivis gender. Komisaris Utama BEI, Nurhaida, menyampaikan
            pentingnya integrasi kehidupan kerja dan pribadi untuk menciptakan
            ruang kerja yang inklusif. KemenPPPA dan UN Women menekankan
            perlunya kolaborasi lintas sektor dan kebijakan berbasis gender.
          </p>

          <p>
            Melalui format diskusi <em>World Café</em>, dibahas praktik terbaik
            seperti cuti ayah, kerja fleksibel, dan kepemimpinan perempuan
            sebagai langkah nyata mendukung hak pekerja perempuan dan mewujudkan
            kesetaraan gender di tempat kerja.
          </p>
        </div>
      </main>

      {/* ========== FOOTER SECTION ========== */}
      <footer className="main-footer">
        <div className="socials-container">
          <a href="#">
            <img src="/assets/icons-facebook.png" alt="Facebook" className="social-icon" />
          </a>
          <a href="#">
            <img src="/assets/icons-instagram.png" alt="Instagram" className="social-icon" />
          </a>
          <a href="#">
            <img src="/assets/icons-twitter.png" alt="Twitter" className="social-icon" />
          </a>
          <a href="#">
            <img src="/assets/icons-youtube.png" alt="YouTube" className="social-icon" />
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

export default Readmore;