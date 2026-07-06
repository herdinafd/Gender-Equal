import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel5() {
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
          Dorong Kesetaraan Gender, Pemerintah Canangkan Bulan Pemberdayaan Perempuan melalui Pendidikan
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 1 April 2026 · Topik:{" "}
          <span className="tag">Kesetaraan Gender</span>,{" "}
          <span className="tag">Pendidikan</span>,{" "}
          <span className="tag">Kebijakan</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_5.png"
          alt="Pemberdayaan Perempuan"
          className="readmore-image"
        />

        <div className="readmore-content">

          <p><strong>Jakarta (1/4)</strong> – Pemerintah resmi mencanangkan Bulan Pemberdayaan Perempuan melalui Pendidikan sebagai langkah strategis dalam mendorong pemberdayaan perempuan melalui sektor pendidikan.</p>

          <p>
                Pencanangan ini diinisiasi oleh Kementerian Pendidikan Dasar dan Menengah, dan dihadiri oleh Menteri Pendidikan Dasar dan Menengah Abdul Mu’ti, Menteri Pemberdayaan Perempuan dan Perlindungan Anak Arifah Fauzi, serta Menteri Koordinator Bidang Pembangunan Manusia dan Kebudayaan Pratikno.
          </p>

          <p>
            “Momentum ini bukan sekadar seremonial, tetapi menjadi titik awal gerakan nasional yang berkelanjutan untuk mewujudkan pendidikan yang adil, inklusif, dan setara bagi seluruh perempuan Indonesia,” ujar Menteri PPPA.
          </p>

          <p>
            Pemerintah Indonesia telah menetapkan pengarusutamaan gender sebagai strategi nasional dalam pembangunan. Pendekatan ini bertujuan memastikan perempuan dan laki-laki memiliki akses, partisipasi, kontrol, dan manfaat yang setara dalam seluruh proses pembangunan.
          </p>

          <p>
            Dalam sektor pendidikan, implementasi pengarusutamaan gender dilakukan melalui berbagai langkah, seperti penguatan kebijakan responsif gender, transformasi kurikulum, penciptaan lingkungan belajar yang aman dan inklusif, serta peningkatan kapasitas tenaga pendidik.
          </p>

          <p>
            Selain itu, pemerintah juga mendorong peningkatan partisipasi perempuan dalam bidang Sains, Teknologi, Teknik, dan Matematika (STEM), yang selama ini masih didominasi oleh laki-laki.
          </p>

          <p>
            Menteri PPPA menekankan bahwa keberhasilan pemberdayaan perempuan tidak dapat dicapai oleh satu pihak saja, melainkan membutuhkan kolaborasi lintas sektor yang kuat dan berkelanjutan.
          </p>

          <p>
            Menko PMK juga menegaskan bahwa kesetaraan gender merupakan isu lintas sektor yang memerlukan sinergi antar kementerian dan lembaga dalam pelaksanaannya.
          </p>

          <p>
            Sementara itu, Mendikdasmen menyampaikan komitmen untuk memberikan ruang yang lebih luas bagi perempuan dalam memperoleh pendidikan serta mengembangkan potensi diri.
          </p>

          <p>
            Ia juga menyoroti adanya tantangan di lapangan, seperti faktor budaya dan stereotip yang masih menempatkan perempuan sebagai kelompok yang kurang mendapatkan kesempatan.
          </p>

          <p>
            “Mitos bahwa perempuan adalah second class gender harus dihapuskan dari dunia pendidikan agar perempuan dapat berkembang secara optimal,” tegasnya.
          </p>

          <p>
            Program ini juga diharapkan mampu meningkatkan gerakan literasi melalui berbagai kegiatan seperti lomba menulis, bedah buku, pembuatan konten kreatif, hingga penyusunan bahan ajar yang mendukung pemberdayaan perempuan.
          </p>

          <p>
            Selama bulan April, berbagai kegiatan akan dilaksanakan, termasuk lomba cerpen, esai, video kreatif, serta penyusunan antologi karya anak bangsa yang mengangkat tema perempuan dan kesetaraan.
          </p>

          <p>
            Program ini menjadi langkah awal dalam membangun kesadaran kolektif bahwa pendidikan adalah kunci utama dalam mewujudkan kesetaraan gender dan masa depan yang lebih inklusif.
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

export default Artikel5;