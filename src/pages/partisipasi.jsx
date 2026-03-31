import React from "react";
import "./css/partisipasi.css"
import "./css/style.css";

function Partisipasi() {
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

      {/* ========== ARTIKEL DETAIL ========== */}
      <main className="artikel-detail">
        <div className="container">
          <h1>Partisipasi Kementerian PPPA dalam Women Economic Forum ke-74 di Bali</h1>
          <img
            src="/assets/partisipasi.png"
            alt="Forum WEF"
            className="artikel-gambar"
          />

          <p>
            Kementerian Pemberdayaan Perempuan dan Perlindungan Anak (KemenPPPA)
            turut berpartisipasi dalam Women Economic Forum (WEF) ke-74 yang diselenggarakan
            di Nusa Dua, Bali pada 20 hingga 22 September 2022. Forum ini menjadi wadah bagi
            para pemimpin perempuan dari berbagai negara untuk berdiskusi dan berkolaborasi
            dalam isu pemberdayaan ekonomi perempuan.
          </p>

          <p>
            Forum ini mengangkat tema “Women: Shaping the Future for a Sustainable and Equitable World”
            dengan mengundang lebih dari 150 pembicara dari dalam dan luar negeri. Menteri PPPA, Bintang Puspayoga
            hadir secara langsung dan menyampaikan pentingnya kolaborasi lintas sektor untuk mendorong
            partisipasi aktif perempuan dalam ekonomi, khususnya pada masa pemulihan pasca pandemi.
          </p>

          <p>
            Dalam sambutannya, Bintang Puspayoga menyatakan bahwa pemberdayaan perempuan adalah
            kunci pembangunan yang inklusif dan berkelanjutan. Ia menegaskan bahwa Indonesia terus
            mendorong kesetaraan gender sebagai bagian dari agenda nasional dan global, termasuk dalam
            G20 Empower dan Women20.
          </p>

          <h2>Kolaborasi dan Dukungan Multisektor</h2>
          <p>
            Partisipasi KemenPPPA dalam forum ini juga menekankan pentingnya dukungan semua pihak,
            termasuk sektor swasta, lembaga internasional, dan masyarakat sipil. Dalam beberapa sesi,
            KemenPPPA memaparkan program-program strategis seperti penguatan kewirausahaan perempuan,
            perlindungan pekerja perempuan, serta penguatan kepemimpinan perempuan di tingkat lokal dan nasional.
          </p>

          <h2>Perempuan sebagai Agen Perubahan</h2>
          <p>
            Forum ini juga menampilkan kisah sukses dan inisiatif dari berbagai tokoh perempuan inspiratif,
            menunjukkan bahwa perempuan memiliki kapasitas luar biasa dalam memimpin dan menciptakan perubahan.
            KemenPPPA menyatakan komitmennya untuk terus menjadi fasilitator dan penghubung antara pemerintah,
            dunia usaha, dan komunitas dalam menciptakan ekosistem yang ramah bagi perempuan.
          </p>

          <blockquote>
            “Pembangunan yang inklusif dan berkelanjutan hanya bisa tercapai jika perempuan
            dilibatkan secara aktif di semua sektor.” – Bintang Puspayoga
          </blockquote>

          <p>
            Partisipasi Indonesia dalam WEF ke-74 menegaskan bahwa isu kesetaraan gender
            tidak hanya menjadi wacana, tetapi bagian integral dari strategi pembangunan nasional.
            Melalui forum internasional ini, KemenPPPA menunjukkan komitmen kuat dalam memperjuangkan
            peran strategis perempuan dalam ekonomi dan pembangunan dunia.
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

export default Partisipasi;