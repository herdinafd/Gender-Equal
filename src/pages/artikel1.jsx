import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel1() {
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
          Menteri PPPA: Sekolah Rakyat Jamin Hak Pendidikan, Pengasuhan, dan Perlindungan Anak
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 17 Januari 2026 · Topik:{" "}
          <span className="tag">Pendidikan</span>,{" "}
          <span className="tag">Perlindungan Anak</span>,{" "}
          <span className="tag">Kesetaraan Gender</span>
        </p>

        <img
          src="/assets/artikel_1.png"
          alt="Sekolah Rakyat"
          className="readmore-image"
        />

        <div className="readmore-content">
          <p><strong>Surabaya (17/1)</strong> – Menteri Pemberdayaan Perempuan dan Perlindungan Anak (PPPA), Arifah Fauzi menegaskan bahwa Sekolah Rakyat merupakan wujud nyata pemenuhan hak anak, khususnya hak atas pendidikan, pengasuhan, serta perlindungan dari kekerasan dan diskriminasi bagi anak-anak dari keluarga rentan ekonomi.</p>

          <p>Program pendidikan berasrama ini dinilai strategis dalam menciptakan lingkungan yang aman dan mendukung tumbuh kembang anak secara menyeluruh.</p>

          <p>“Program Sekolah Rakyat hadir dengan tujuan mulia, yaitu memutus mata rantai kemiskinan melalui pendidikan yang layak, berkualitas, dan mudah diakses bagi anak-anak dari keluarga kurang mampu. Pembelajaran tidak hanya fokus pada akademik, tetapi juga pembentukan karakter, keterampilan sosial, serta pemenuhan kebutuhan nutrisi,” ujar Menteri PPPA.</p>

          <p>Pendidikan berkualitas merupakan hak mendasar setiap anak sebagaimana diamanatkan dalam Konvensi Hak Anak (KHA), khususnya Pasal 28 dan 29, yang telah diratifikasi oleh Indonesia dan diperkuat dalam Undang-Undang Perlindungan Anak serta UUD 1945.</p>

          <p>Selain pendidikan, pengasuhan juga menjadi hak dasar anak yang harus dijamin. Dalam sistem berasrama, peran orang tua tetap penting, sementara sekolah menjadi mitra dalam menciptakan lingkungan yang aman dan ramah anak.</p>

          <p>Sekolah Rakyat berpedoman pada empat hak dasar anak, yaitu hak atas kelangsungan hidup, tumbuh kembang, perlindungan, dan partisipasi. Anak mendapatkan fasilitas seperti makan bergizi gratis, pemeriksaan kesehatan rutin, pendidikan tanpa biaya, serta perlindungan dari pekerjaan usia dini.</p>

          <p>Menteri PPPA juga mengapresiasi seluruh pihak yang terlibat, mulai dari tenaga pendidik hingga kementerian terkait, atas dedikasi dalam mendukung program ini.</p>

          <p>Kolaborasi lintas sektor menjadi kunci keberhasilan Sekolah Rakyat, termasuk dukungan dari Kementerian Sosial dalam bentuk pelatihan, monitoring, dan penyusunan modul perlindungan anak.</p>

          <p>Gubernur Jawa Timur, Khofifah Indar Parawansa, menegaskan komitmen pemerintah daerah dalam mengoptimalkan pengelolaan Sekolah Rakyat serta pentingnya sinergi antar pihak untuk mendukung perkembangan anak.</p>

          <p>Sementara itu, Menteri Sosial Saifullah Yusuf menyebut Sekolah Rakyat sebagai program strategis nasional untuk membantu keluarga kurang mampu keluar dari kemiskinan melalui pendidikan.</p>

          <p>Melalui pendekatan berbasis potensi anak serta sinergi lintas kementerian, program ini diharapkan mampu mencetak generasi yang mandiri, berkarakter, dan siap menghadapi masa depan.</p>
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

export default Artikel1;