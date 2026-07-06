import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel2() {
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
          Mendikdasmen Sampaikan Sederet Upaya Pemerintah Wujudkan Pendidikan Bermutu untuk Semua
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 7 Maret 2026 · Topik:{" "}
          <span className="tag">Pendidikan</span>,{" "}
          <span className="tag">Kebijakan</span>,{" "}
          <span className="tag">Teknologi Pendidikan</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_2.jpeg"
          alt="Revitalisasi Pendidikan"
          className="readmore-image"
        />

        <div className="readmore-content">

          <p><strong>Lamongan, Jawa Timur, 7 Maret 2026</strong> – Menteri Pendidikan Dasar dan Menengah (Mendikdasmen), Abdul Mu'ti, meresmikan program Revitalisasi Satuan Pendidikan tahun 2025 di Kabupaten Lamongan, Jawa Timur.</p>

          <p>Program ini menjadi bagian dari upaya pemerintah dalam memperkuat mutu pendidikan melalui peningkatan sarana dan prasarana pendidikan di berbagai daerah.</p>

          <p>“Program ini merupakan prioritas pemerintah dalam mewujudkan pembangunan sumber daya manusia unggul,” ujar Mendikdasmen dalam sambutannya.</p>

          <p>Secara nasional, pemerintah mengalokasikan anggaran sebesar Rp16,9 triliun untuk pembangunan pendidikan yang mencakup pembangunan Unit Sekolah Baru, ruang kelas, perpustakaan, laboratorium, serta fasilitas pendidikan lainnya di lebih dari 16.000 satuan pendidikan.</p>

          {/* GAMBAR TAMBAHAN 1 */}
          <img
            src="/assets/artikelA.jpeg"
            alt="Fasilitas Sekolah"
            className="readmore-image"
          />

          <p>Mendikdasmen menegaskan bahwa sarana dan prasarana merupakan faktor penting dalam menunjang proses pembelajaran yang efektif.</p>

          <p>Selain pembangunan fisik, pemerintah juga memperkuat pemanfaatan teknologi melalui program Interactive Flat Panel (IFP) atau papan interaktif digital yang telah digunakan di sekitar 288 ribu satuan pendidikan.</p>

          <p>Pemanfaatan teknologi ini didukung dengan pelatihan guru, penyediaan laptop, serta materi pembelajaran digital untuk menciptakan pembelajaran yang lebih interaktif.</p>

          {/* GAMBAR TAMBAHAN 2 */}
          <img
            src="/assets/artikelB.jpeg"
            alt="Teknologi Pendidikan"
            className="readmore-image"
          />

          <p>Selain itu, pemerintah juga mengembangkan strategi pembelajaran mendalam (deep learning), penguatan kompetensi digital melalui pembelajaran coding dan kecerdasan buatan (AI), serta peningkatan kemampuan bahasa Inggris bagi tenaga pendidik.</p>

          <p>Pendidikan karakter juga menjadi fokus melalui program seperti 7 Kebiasaan Anak Indonesia Hebat dan Program Pagi Ceria yang mencakup kegiatan menyanyi lagu Indonesia Raya, senam, dan doa bersama.</p>

          <p>Pemerintah juga merencanakan penguatan nilai kebangsaan melalui pembacaan Ikrar Pelajar Indonesia di sekolah sebagai bentuk komitmen terhadap nilai-nilai nasionalisme.</p>

          <p>Selain itu, program Makan Bergizi Gratis (MBG) juga terus didorong untuk meningkatkan kesehatan dan semangat belajar peserta didik.</p>

          <p>Data menunjukkan lebih dari 49 juta peserta didik telah menerima manfaat program ini, yang berdampak positif terhadap kualitas pembelajaran di sekolah.</p>

          <p>“Program ini memberikan manfaat besar dalam mendukung kesehatan dan meningkatkan semangat belajar peserta didik,” tutup Mendikdasmen.</p>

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

export default Artikel2;