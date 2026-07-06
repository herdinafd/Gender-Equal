import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel11() {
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
          Kesetaraan Gender di Era Prabowo
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 16 Oktober 2025 · Topik:{" "}
          <span className="tag">Kesetaraan Gender</span>,{" "}
          <span className="tag">Kebijakan</span>,{" "}
          <span className="tag">Politik</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_11.jpg"
          alt="Kesetaraan Gender Era Prabowo"
          className="readmore-image"
        />

        <p style={{ fontSize: "14px", color: "#777", marginTop: "-10px" }}>
          Ilustrasi kebijakan kesetaraan gender di Indonesia
        </p>

        <div className="readmore-content">

          {/* RINGKASAN */}
          <div style={{ background: "#f5f5f5", padding: "15px", borderRadius: "10px", marginBottom: "20px" }}>
            <h3>Ringkasan Berita</h3>
            <ul>
              <li>Isu kesetaraan gender masuk dalam Asta Cita pemerintahan Prabowo.</li>
              <li>Implementasi kebijakan dinilai belum optimal.</li>
              <li>UU TPKS sudah ada, tetapi belum maksimal diterapkan.</li>
            </ul>
          </div>

          <p>
            Satu tahun pemerintahan Prabowo Subianto berjalan, namun dinilai belum menunjukkan progres signifikan dalam penanganan isu perempuan dan kesetaraan gender.
          </p>

          <p>
            Padahal, isu tersebut telah masuk dalam poin keempat Asta Cita yang menjadi janji kampanye pemerintah.
          </p>

          <p>
            Komisi Nasional Anti Kekerasan terhadap Perempuan (Komnas Perempuan) mengingatkan bahwa negara memiliki tanggung jawab untuk mewujudkan perlindungan dan keadilan bagi perempuan.
          </p>

          <p>
            Tuntutan tersebut juga berakar dari sejarah panjang kekerasan terhadap perempuan, termasuk tragedi kekerasan seksual pada kerusuhan Mei 1998.
          </p>

          <p>
            Meskipun telah terdapat Kementerian Pemberdayaan Perempuan dan Perlindungan Anak, sejumlah pihak menilai bahwa isu perempuan belum menjadi prioritas utama dalam kebijakan pemerintah saat ini.
          </p>

          <p>
            Agenda penting seperti penghapusan kekerasan terhadap perempuan dinilai belum mendapatkan perhatian yang cukup.
          </p>

          <p>
            Selain itu, kondisi demokrasi yang mengalami perubahan juga turut memengaruhi ruang gerak advokasi isu perempuan.
          </p>

          <p>
            Salah satu program prioritas pemerintah adalah program makan bergizi gratis yang menyasar anak-anak, ibu hamil, dan ibu menyusui.
          </p>

          <p>
            Program tersebut sebenarnya memiliki keterkaitan erat dengan isu perempuan, namun dinilai belum terintegrasi secara menyeluruh dengan kebijakan kesejahteraan perempuan.
          </p>

          <p>
            Para pengamat menilai bahwa diperlukan pendekatan yang lebih komprehensif dalam mengintegrasikan kebijakan gender ke dalam berbagai sektor pembangunan.
          </p>

          <p>
            Kesetaraan gender tidak hanya soal kebijakan formal, tetapi juga implementasi nyata yang mampu menjawab kebutuhan perempuan di berbagai lapisan masyarakat.
          </p>

          <p>
            Dengan demikian, ke depan diharapkan pemerintah dapat lebih serius dalam menjadikan isu kesetaraan gender sebagai prioritas pembangunan nasional.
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

export default Artikel11;