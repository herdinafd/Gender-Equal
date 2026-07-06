import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel9() {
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
          OJK: Literasi Keuangan Perempuan Pelaku UMKM Lebih Rendah Dibanding Laki-laki
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 7 Agustus 2025 · Topik:{" "}
          <span className="tag">Keuangan</span>,{" "}
          <span className="tag">UMKM</span>,{" "}
          <span className="tag">Kesetaraan Gender</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_9.jpg"
          alt="Literasi Keuangan Perempuan"
          className="readmore-image"
        />

        <div className="readmore-content">

          <p>
            Kepala Direktorat Inklusi Keuangan Otoritas Jasa Keuangan (OJK), Rony Ukurta Barus, mengungkapkan bahwa meskipun perempuan mendominasi sektor usaha mikro, tingkat literasi keuangan mereka masih tertinggal dibanding laki-laki.
          </p>

          <p>
            Hal tersebut disampaikan dalam acara #SisBerdaya yang diselenggarakan oleh penyedia layanan dompet digital DANA di Jakarta.
          </p>

          <p>
            “Dari 64 juta usaha mikro di Indonesia, sekitar 64 persen dimiliki oleh perempuan. Namun tingkat pemahaman keuangan mereka masih lebih rendah dibanding laki-laki,” ujarnya.
          </p>

          <p>
            Berdasarkan Survei Nasional Literasi dan Inklusi Keuangan (SNLIK) 2025, indeks literasi keuangan perempuan tercatat sebesar 65,58 persen, sedikit di bawah laki-laki yang mencapai 67,32 persen.
          </p>

          <p>
            Dari sisi inklusi keuangan, perempuan juga berada sedikit di bawah laki-laki, dengan angka 80,28 persen dibandingkan 80,73 persen.
          </p>

          <p>
            Menurut OJK, kesenjangan ini disebabkan oleh berbagai hambatan struktural, seperti keterbatasan akses terhadap informasi keuangan, kepemilikan aset, serta peluang memperoleh pembiayaan formal.
          </p>

          <p>
            Selain itu, perempuan juga menghadapi tanggung jawab ganda dalam rumah tangga dan usaha yang turut memengaruhi kemampuan mereka dalam mengelola keuangan.
          </p>

          <p>
            “Banyak perempuan berperan sebagai pengelola keuangan rumah tangga, namun masih mengalami kesulitan dalam memahami produk dan layanan keuangan yang tersedia,” jelasnya.
          </p>

          <p>
            OJK menilai bahwa peningkatan literasi keuangan perempuan merupakan langkah penting untuk mendorong pertumbuhan ekonomi nasional.
          </p>

          <p>
            Data menunjukkan bahwa sekitar 55 persen UMKM perempuan yang telah mengadopsi teknologi digital mengalami peningkatan pendapatan.
          </p>

          <p>
            Untuk mengatasi kesenjangan tersebut, OJK telah meluncurkan berbagai program edukasi keuangan berbasis gender.
          </p>

          <p>
            Program tersebut antara lain Bundaku (Ibu, Anak, dan Keluarga Cakap Keuangan) dan Sicantiks (Sahabat Ibu Cakap Keuangan Syariah) yang menjangkau masyarakat hingga ke daerah.
          </p>

          <p>
            Selain itu, OJK juga mendorong pelaku jasa keuangan untuk menyediakan layanan yang lebih inklusif dan ramah bagi perempuan.
          </p>

          <p>
            “Memperkuat literasi keuangan perempuan bukan hanya soal keadilan sosial, tetapi juga investasi strategis bagi masa depan ekonomi nasional,” tegasnya.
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

export default Artikel9;