import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel6() {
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
          Kemenko PMK Perkuat Koordinasi Lintas Sektor Dorong Kebijakan Iklim Inklusif Berbasis Kesetaraan Gender
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 27 Januari 2026 · Topik:{" "}
          <span className="tag">Kesetaraan Gender</span>,{" "}
          <span className="tag">Perubahan Iklim</span>,{" "}
          <span className="tag">Kebijakan</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_6.jpeg"
          alt="Kebijakan Iklim Inklusif"
          className="readmore-image"
        />

        <div className="readmore-content">

          <p><strong>Jakarta, 27 Januari 2026</strong> — Kementerian Koordinator Bidang Pembangunan Manusia dan Kebudayaan (Kemenko PMK) menegaskan pentingnya kebijakan perubahan iklim yang inklusif, berkeadilan gender, dan berbasis hak asasi manusia sebagai bagian dari pembangunan berkelanjutan.</p>

          <p>
            Hal ini disampaikan dalam kegiatan diseminasi riset kebijakan bertajuk penguatan kebijakan iklim inklusif melalui perspektif gender dan HAM.
          </p>

          <p>
            Kegiatan ini merupakan kolaborasi antara Kemenko PMK, Pijar Foundation, United Nations Environment Programme (UNEP), dan UN Women dalam rangka program EMPOWER II yang telah berjalan sejak 2023.
          </p>

          <p>
            Forum ini menjadi ruang strategis untuk memperkuat koordinasi lintas sektor dalam merespons dampak krisis iklim terhadap pembangunan manusia.
          </p>

          <p>
            Berbagai pemangku kepentingan hadir dalam kegiatan ini, termasuk perwakilan kementerian, lembaga, organisasi internasional, dan peneliti yang berfokus pada isu perubahan iklim dan kesetaraan gender.
          </p>

          <p>
            Indonesia merupakan salah satu negara yang rentan terhadap dampak perubahan iklim. Data BNPB mencatat lebih dari 3.000 kejadian bencana sepanjang tahun 2025, sebagian besar merupakan bencana hidrometeorologi.
          </p>

          <p>
            Dampak bencana tersebut tidak dirasakan secara merata, di mana perempuan dan anak menjadi kelompok yang paling rentan terdampak.
          </p>

          <p>
            Perempuan tidak hanya menghadapi risiko keselamatan dan kesehatan, tetapi juga keterbatasan akses terhadap layanan dasar dan sumber daya pascabencana.
          </p>

          <p>
            Meskipun Indonesia telah memiliki berbagai kebijakan terkait perubahan iklim, tantangan utama masih terletak pada implementasi yang belum optimal dan belum sepenuhnya responsif gender.
          </p>

          <p>
            Hasil kajian menunjukkan bahwa perempuan masih sering diposisikan sebagai korban, bukan sebagai bagian dari solusi, padahal mereka memiliki peran penting dalam ketahanan keluarga dan komunitas.
          </p>

          <p>
            Selain itu, keterbatasan akses terhadap informasi, teknologi, dan pembiayaan menjadi hambatan bagi perempuan dalam beradaptasi terhadap perubahan iklim.
          </p>

          <p>
            Oleh karena itu, diperlukan kebijakan yang lebih inklusif, partisipatif, dan berbasis hak asasi manusia untuk memastikan semua kelompok dapat terlibat secara aktif.
          </p>

          <p>
            Rekomendasi kebijakan yang dihasilkan mencakup penguatan data berbasis gender, peningkatan partisipasi perempuan, serta pengembangan sistem monitoring yang lebih responsif dan inklusif.
          </p>

          <p>
            Kemenko PMK menegaskan komitmennya untuk terus mengoordinasikan kebijakan lintas sektor agar pembangunan nasional tidak hanya kuat secara regulasi, tetapi juga adil dan berkelanjutan.
          </p>

          <p>
            <em>Reporter: Putri Noor Jehan</em>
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

export default Artikel6;