import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel12() {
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
          International Women’s Day 2026: Kepemimpinan Perempuan untuk Indonesia yang Lebih Inklusif
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 10 Maret 2026 · Topik:{" "}
          <span className="tag">Kepemimpinan</span>,{" "}
          <span className="tag">Perempuan</span>,{" "}
          <span className="tag">Kesetaraan Gender</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_12.jpg"
          alt="International Women's Day 2026"
          className="readmore-image"
        />

        <p style={{ fontSize: "14px", color: "#777", marginTop: "-10px" }}>
          Ilustrasi kepemimpinan perempuan untuk pembangunan inklusif
        </p>

        <div className="readmore-content">

          <p>
            Perjalanan menuju pembangunan yang inklusif tidak hanya ditentukan oleh kebijakan yang baik, tetapi juga oleh siapa yang terlibat dalam proses pengambilan keputusan.
          </p>

          <p>
            Perempuan perlu didorong untuk memiliki ruang memimpin agar perspektif pembangunan menjadi lebih luas dan mampu menjangkau kebutuhan masyarakat yang beragam.
          </p>

          <p>
            Data menunjukkan bahwa representasi perempuan sebagai kepala dan wakil kepala daerah masih rendah, yaitu sekitar <strong>10 persen dari 1.090 posisi</strong> di Indonesia.
          </p>

          <p>
            Momentum International Women’s Day 2026 menjadi pengingat penting untuk memperkuat peran perempuan dalam kepemimpinan di berbagai sektor.
          </p>

          <h3>Ribka Haluk: Inspirasi Perempuan Indonesia</h3>

          <p>
            Salah satu sosok inspiratif adalah Ribka Haluk, Wakil Menteri Dalam Negeri Republik Indonesia, yang menunjukkan kepemimpinan perempuan mampu memberikan dampak nyata.
          </p>

          <p>
            Lahir di Papua, Ribka meniti karier panjang di birokrasi hingga dipercaya memimpin berbagai wilayah dengan tantangan pembangunan yang kompleks.
          </p>

          <p>
            Ia juga pernah menjabat sebagai Penjabat Gubernur Papua Tengah dan berperan dalam membangun fondasi pemerintahan daerah.
          </p>

          <p>
            Menurutnya, perempuan memiliki keunggulan dalam kepemimpinan melalui kepekaan, ketelitian, dan kemampuan melihat masalah secara menyeluruh.
          </p>

          <blockquote style={{ fontStyle: "italic", margin: "20px 0", color: "#555" }}>
            “Perempuan memiliki kepekaan dan perhatian terhadap detail, yang justru menjadi kekuatan dalam menghadirkan solusi bagi masyarakat.”
          </blockquote>

          <h3>Mendorong Partisipasi Perempuan</h3>

          <p>
            Partisipasi perempuan juga diperkuat melalui forum Musyawarah Perencanaan Pembangunan (Musrenbang) inklusif.
          </p>

          <p>
            Forum ini memberikan ruang bagi perempuan untuk menyampaikan aspirasi dan kebutuhan masyarakat secara langsung dalam proses pembangunan.
          </p>

          <p>
            Selain itu, program SKALA (Sinergi dan Kolaborasi untuk Akselerasi Layanan Dasar) turut mendukung pendekatan pembangunan berbasis inklusi sosial.
          </p>

          <p>
            Pendekatan Gender Equality, Disability, and Social Inclusion (GEDSI) menjadi landasan untuk memastikan kebijakan lebih adil dan merata.
          </p>

          <p>
            Kepemimpinan perempuan menjadi kunci dalam menghadirkan perspektif baru dalam pengambilan keputusan.
          </p>

          <p>
            Ribka Haluk juga menyampaikan pesan penting kepada perempuan Indonesia untuk percaya diri dan berani mengambil peran dalam pembangunan.
          </p>

          <p>
            Meskipun jumlah perempuan dalam kepemimpinan masih terbatas, tren menunjukkan perkembangan yang semakin positif.
          </p>

          <blockquote style={{ fontStyle: "italic", margin: "20px 0", color: "#555" }}>
            “Saya optimis perempuan Indonesia akan semakin maju dan mandiri dalam kepemimpinan.”
          </blockquote>

          <p>
            International Women’s Day menjadi momentum bahwa kesetaraan bukan hanya tentang kesempatan, tetapi juga tentang keberanian perempuan untuk memimpin.
          </p>

          <p>
            Ketika perempuan memiliki ruang untuk berkontribusi, pembangunan inklusif bukan lagi sekadar harapan, tetapi menjadi kenyataan.
          </p>

          {/* PENUTUP */}
          <div style={{ 
            background: "#ffeaf4", 
            padding: "20px", 
            borderRadius: "10px", 
            textAlign: "center",
            marginTop: "30px"
          }}>
            <h3>For ALL women and girls :</h3>
            <p><strong>Rights. Equality. Empowerment.</strong></p>
          </div>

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

export default Artikel12;