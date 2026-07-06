import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel3() {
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
          Bersatu Merespons Dampak Kesehatan Jiwa Kekerasan Digital
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 23 Februari 2026 · Topik:{" "}
          <span className="tag">Kesehatan Mental</span>,{" "}
          <span className="tag">Kekerasan Digital</span>,{" "}
          <span className="tag">Kesetaraan Gender</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_3.jpg"
          alt="Kekerasan Digital"
          className="readmore-image"
        />

        <div className="readmore-content">

          <p>
            Kekerasan berbasis gender online (KBGO), mulai dari doxxing, cyberstalking, hingga cyberbullying dan pelecehan online, telah mengubah cara perempuan dan anak perempuan dalam menavigasi ruang digital.
          </p>

          <p>
            Secara global, diperkirakan sekitar 23% perempuan pernah mengalami kekerasan digital. Di Indonesia sendiri, jumlah kasus yang dilaporkan pada tahun 2024 mencapai 1.791 kasus, meningkat sebesar 40,8% dibandingkan tahun sebelumnya.
          </p>

          <p>
            Namun, masih sangat sedikit korban yang mencari bantuan. Hal ini menyebabkan dampak jangka panjang terhadap kesehatan mental dan kesejahteraan mereka.
          </p>

          <p>
            Sebagai bagian dari kampanye global UNiTE untuk 16 Hari Aktivisme melawan Kekerasan Berbasis Gender, World Health Organization (WHO) bersama Kementerian Kesehatan (Kemenkes) mengadakan diskusi pada 6 Desember 2025 untuk menyoroti isu ini.
          </p>

          <p>
            Diskusi tersebut menghadirkan berbagai pihak seperti Meta, Ikatan Psikolog Klinis Indonesia, serta dr. Vivi Syarif SpKJ, yang membahas dampak kekerasan digital terhadap kesehatan jiwa serta pentingnya kolaborasi lintas sektor.
          </p>

          <p>
            Salah satu pendekatan yang diperkenalkan adalah Psychological First Aid (PFA), yaitu pertolongan pertama psikologis bagi penyintas kekerasan.
          </p>

          <p>
            Pendekatan ini menggunakan prinsip “lihat, dengarkan, dan hubungkan”, yang bertujuan untuk memastikan keamanan korban, memberikan ketenangan, serta menghubungkan mereka dengan bantuan yang tepat.
          </p>

          <p>
            Selain itu, Meta juga memaparkan berbagai mekanisme pelaporan kekerasan digital serta komitmen mereka dalam menciptakan ruang digital yang lebih aman melalui pembaruan kebijakan berbasis masukan pengguna.
          </p>

          <p>
            Diskusi lintas sektor ini diharapkan dapat meningkatkan kesadaran masyarakat, memperkuat dukungan awal bagi korban, serta mendorong akses terhadap layanan bantuan yang lebih luas.
          </p>

          <p>
            Dengan meningkatnya kesadaran dan keterlibatan berbagai pihak, diharapkan masyarakat dapat lebih tangguh dalam menghadapi dan merespons kekerasan digital di masa depan.
          </p>

          <p>
            <em>Ditulis oleh Jessie O. Yunus, National Professional Officer (Gender, Equity, Rights and Disability Inclusion), WHO Indonesia.</em>
          </p>

        </div>
      </main>

      {/* ========== FOOTER SECTION ========== */}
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

        <p className="copyright-text">
          &copy; 2025 GenderEqual
        </p>
      </footer>
    </>
  );
}

export default Artikel3;