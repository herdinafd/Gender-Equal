import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel7() {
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
          BTN Dukung Kesetaraan Gender dan Pemberdayaan Perempuan
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 11 Mei 2025 · Topik:{" "}
          <span className="tag">Kesetaraan Gender</span>,{" "}
          <span className="tag">Pemberdayaan Perempuan</span>,{" "}
          <span className="tag">Dunia Kerja</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_7.jpg"
          alt="Srikandi BTN"
          className="readmore-image"
        />

        <p style={{ fontSize: "14px", color: "#777", marginTop: "-10px" }}>
          Direktur Utama BTN dalam kegiatan Srikandi BTN 2025 di Bandung. Dok. BTN
        </p>

        <div className="readmore-content">

          <p>
            PT Bank Tabungan Negara (Persero) Tbk (BTN) kembali menegaskan komitmennya dalam mendukung kesetaraan gender melalui penguatan peran perempuan dalam kepemimpinan dan transformasi organisasi.
          </p>

          <p>
            Komitmen ini diwujudkan melalui pemberdayaan komunitas internal “Srikandi BTN” yang berfokus pada peningkatan peran perempuan dalam posisi strategis serta menciptakan lingkungan kerja yang inklusif.
          </p>

          <p>
            Direktur Utama BTN, Nixon LP Napitupulu, menyampaikan bahwa keterwakilan perempuan dalam jajaran top management menjadi bagian penting dalam menjawab tantangan industri modern.
          </p>

          <p>
            “Industri perbankan memiliki pendekatan yang erat dengan pelayanan dan relasi. Kehadiran perempuan di posisi pemimpin akan menghadirkan layanan yang lebih empatik dan responsif terhadap kebutuhan nasabah,” ujarnya.
          </p>

          <p>
            BTN mencatat bahwa saat ini keterwakilan perempuan di level direksi mencapai dua orang, sementara di tingkat BOD-1 hampir mencapai 20 persen. Secara keseluruhan, jumlah pegawai perempuan di BTN mencapai 48,9 persen.
          </p>

          <p>
            Peran komunitas Srikandi BTN dinilai sangat penting dalam menciptakan sistem pembinaan, mentoring, dan coaching yang berkelanjutan bagi perempuan.
          </p>

          {/* GAMBAR TAMBAHAN */}
          <img
            src="/assets/artikel7_1.jpg"
            alt="Workshop Srikandi BTN"
            className="readmore-image"
          />

          <p>
            Sejalan dengan transformasi digital yang tengah dilakukan BTN, kehadiran pemimpin perempuan juga memberikan nilai tambah dalam pendekatan layanan berbasis empati dan ketelitian.
          </p>

          <p>
            Transformasi digital tidak hanya berfokus pada teknologi, tetapi juga pada bagaimana perusahaan memahami kebutuhan manusia sebagai pengguna layanan.
          </p>

          <p>
            Workshop Srikandi BTN 2025 mengusung tema “Women Empowerment: Menjadi Kartini Masa Kini dengan Segala Kemudahan dan Tantangannya”.
          </p>

          <p>
            Kegiatan ini juga menjadi ajang pergantian kepengurusan Srikandi BTN periode 2025 yang melibatkan para pemimpin perempuan di berbagai lini organisasi.
          </p>

          <p>
            Selain itu, kegiatan ini turut disemarakkan dengan kunjungan ke salah satu UMKM binaan BTN sebagai bentuk dukungan terhadap pemberdayaan ekonomi masyarakat.
          </p>

          <p>
            Sinergi antara pemberdayaan perempuan dan dukungan terhadap UMKM diharapkan mampu memperkuat ekonomi kerakyatan sekaligus meningkatkan peran perempuan dalam pembangunan ekonomi nasional.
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

export default Artikel7;