import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel4() {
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
          Perempuan dalam Politik Indonesia: Antara Angka, Realitas, dan Harapan
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 6 Maret 2026 · Topik:{" "}
          <span className="tag">Politik</span>,{" "}
          <span className="tag">Kesetaraan Gender</span>,{" "}
          <span className="tag">Demokrasi</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_4.jpg"
          alt="Perempuan dalam Politik"
          className="readmore-image"
        />

        <p style={{ fontSize: "14px", color: "#777", marginTop: "-10px" }}>
          Ilustrasi perempuan dalam politik. Sumber: Sergap, 2021
        </p>

        <div className="readmore-content">

          <p>
            Indonesia berada pada persimpangan penting dalam perjalanan demokrasi. Perempuan kini menjadi mayoritas pemilih dalam setiap penyelenggaraan pemilu, tetapi kehadiran perempuan dalam ruang pengambilan keputusan politik masih jauh dari kata proporsional.
          </p>

          <p>
            Data Komisi Pemilihan Umum mencatat bahwa pada Pemilu 2024, pemilih perempuan mencapai 50,09% dari total daftar pemilih nasional. Namun, dominasi tersebut belum tercermin dalam komposisi legislatif, di mana perempuan hanya menempati sebagian kecil kursi di DPR RI.
          </p>

          <p>
            Hasil Pemilu 2024 menunjukkan bahwa dari 580 kursi DPR RI periode 2024–2029, perempuan hanya menempati sekitar 127 kursi atau sekitar 21,9%. Angka ini memang merupakan yang tertinggi sepanjang sejarah, tetapi masih jauh dari target minimal 30% keterwakilan perempuan.
          </p>

          <p>
            Jika dilihat dari tren historis, terjadi peningkatan moderat dari sekitar 20,5% pada periode sebelumnya menjadi sekitar 21,9–22,2% pada periode terbaru. Namun, peningkatan ini belum cukup untuk mencapai kesetaraan yang diharapkan.
          </p>

          <p>
            Permasalahan keterwakilan perempuan tidak hanya berkaitan dengan angka. Banyak kandidat perempuan ditempatkan pada posisi yang kurang strategis serta menghadapi keterbatasan dukungan finansial dan jaringan politik dibandingkan laki-laki.
          </p>

          <p>
            Selain itu, perempuan juga kerap menghadapi standar ganda, di mana mereka dituntut lebih dalam hal kompetensi, integritas, hingga penampilan. Faktor budaya dan persepsi publik juga masih menjadi hambatan yang kuat.
          </p>

          <p>
            Di sisi lain, media sosial kini dimanfaatkan perempuan sebagai ruang untuk membangun narasi politik secara mandiri. Namun, ruang digital juga menjadi arena kekerasan berbasis gender yang menambah tekanan terhadap perempuan dalam politik.
          </p>

          <p>
            Peran partai politik sangat penting dalam menentukan peluang perempuan untuk maju dan berkembang. Tanpa reformasi internal yang serius, keterwakilan perempuan akan terus terhambat oleh faktor struktural.
          </p>

          <p>
            Perkembangan penting terjadi pada tahun 2025 melalui putusan Mahkamah Konstitusi yang menegaskan pentingnya keterwakilan perempuan dalam struktur kepemimpinan dan alat kelengkapan dewan.
          </p>

          <p>
            Hal ini menunjukkan bahwa representasi perempuan tidak hanya soal jumlah, tetapi juga posisi strategis dalam pengambilan keputusan.
          </p>

          <p>
            Keterwakilan perempuan dalam politik Indonesia merupakan hasil dari interaksi kompleks antara budaya, struktur institusi, dan regulasi. Meskipun terdapat kemajuan, masih banyak pekerjaan rumah yang harus diselesaikan.
          </p>

          <p>
            Demokrasi yang matang tidak hanya menjamin hak memilih, tetapi juga memastikan bahwa pengambil keputusan mencerminkan keberagaman masyarakat.
          </p>

          <p>
            Harapannya, perempuan tidak hanya hadir dalam politik, tetapi juga didukung, diberdayakan, dan dipercaya untuk memimpin masa depan Indonesia.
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

export default Artikel4;