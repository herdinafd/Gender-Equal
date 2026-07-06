import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel10() {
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
          Potret Kekerasan Terhadap Perempuan yang Terus Meningkat
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 15 Maret 2026 · Topik:{" "}
          <span className="tag">Kekerasan Gender</span>,{" "}
          <span className="tag">Perempuan</span>,{" "}
          <span className="tag">Sosial</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_10.jpg"
          alt="Kekerasan terhadap perempuan"
          className="readmore-image"
        />

        <p style={{ fontSize: "14px", color: "#777", marginTop: "-10px" }}>
          Ilustrasi kekerasan terhadap perempuan. Sumber: Komnas Perempuan
        </p>

        <div className="readmore-content">

          <p>
            Komisi Nasional Anti Kekerasan terhadap Perempuan (Komnas Perempuan) merilis Catatan Tahunan (Catahu) 2026 dalam rangka memperingati International Women’s Day.
          </p>

          <p>
            Laporan tersebut mengungkap bahwa tahun 2025 menjadi puncak tertinggi kasus kekerasan terhadap perempuan dalam 10 tahun terakhir.
          </p>

          <p>
            Sepanjang tahun 2025 tercatat sebanyak <strong>376.529 kasus Kekerasan Berbasis Gender terhadap Perempuan (KBGtP)</strong>, meningkat 14,07 persen dibandingkan tahun sebelumnya.
          </p>

          <p>
            Data ini dihimpun dari berbagai sumber, termasuk laporan masyarakat, lembaga mitra, serta data penegakan hukum dari kejaksaan dan pengadilan.
          </p>

          <p>
            Dari total kasus tersebut, ranah personal atau domestik masih mendominasi dengan 89,76 persen atau sekitar 337.961 kasus.
          </p>

          <p>
            Sementara itu, ranah publik mencatat 17.252 kasus, dan ranah negara sebanyak 2.707 kasus.
          </p>

          <p>
            Hal ini menunjukkan bahwa rumah tangga dan relasi intim masih menjadi ruang paling rentan bagi perempuan mengalami kekerasan.
          </p>

          <p>
            Komisioner Komnas Perempuan menyebut peningkatan kasus ini tidak hanya mencerminkan meningkatnya kekerasan, tetapi juga meningkatnya keberanian korban untuk melapor.
          </p>

          <p>
            Namun demikian, kondisi ini tetap menjadi alarm bahwa kekerasan berbasis gender masih menjadi persoalan serius dan struktural di masyarakat.
          </p>

          <p>
            Dalam merespons laporan yang masuk, Komnas Perempuan telah menangani lebih dari 1.300 kasus melalui berbagai layanan, seperti konseling psikologis, bantuan hukum, hingga pendampingan proses peradilan.
          </p>

          <p>
            Berdasarkan data, mayoritas korban berada pada usia produktif, terutama kelompok usia 18–24 tahun, disusul usia 25–40 tahun.
          </p>

          <p>
            Pelaku juga didominasi oleh kelompok usia yang sama, menunjukkan adanya pola kekerasan dalam kelompok usia produktif.
          </p>

          <p>
            Selain itu, latar belakang pekerjaan korban dan pelaku beragam, mulai dari pegawai swasta hingga ibu rumah tangga.
          </p>

          <p>
            Bahkan, ditemukan pula kasus yang melibatkan aparat penegak hukum, seperti anggota kepolisian dan militer.
          </p>

          <p>
            Kondisi ini menunjukkan bahwa kekerasan terhadap perempuan tidak mengenal batas sosial, ekonomi, maupun profesi.
          </p>

          <p>
            Oleh karena itu, diperlukan upaya kolaboratif dari berbagai pihak untuk mencegah, menangani, dan menghapus kekerasan terhadap perempuan secara menyeluruh.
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

export default Artikel10;