import React from "react";
import "./css/tokohperempuan.css";
import "./css/style.css";

function TujuhTokoh() {
  return (
    <>
      {/* ========== NAVBAR  ========== */}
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
          <h1>7 Tokoh Perempuan Berpengaruh dalam KTT G20 di Bali</h1>
          <img
            src="/assets/7-tokoh-perempuan.jpeg"
            alt="Tokoh Perempuan"
            className="artikel-gambar"
          />

          <h2>1. Retno Marsudi</h2>
          <p>
            Menlu RI ini menjadi perempuan pertama yang menjabat sebagai Menteri
            Luar Negeri Indonesia. Ia memainkan peran strategis dalam proses
            diplomasi G20 dan menjadi wajah Indonesia di panggung internasional.
            Retno aktif menyuarakan isu kemanusiaan, kesetaraan, dan perdamaian
            dalam forum G20.
          </p>

          <h2>2. Sri Mulyani Indrawati</h2>
          <p>
            Menteri Keuangan Indonesia ini memimpin jalannya pertemuan para
            menteri keuangan dan gubernur bank sentral negara anggota G20. Ia
            memperjuangkan pentingnya kebijakan ekonomi yang adil, serta akses
            keuangan yang setara untuk perempuan dan kelompok rentan.
          </p>

          <h2>3. Christine Lagarde</h2>
          <p>
            Sebagai Presiden Bank Sentral Eropa dan mantan Direktur IMF, Lagarde
            dikenal sebagai penggerak inklusi gender dalam kebijakan keuangan
            global. Dalam forum G20, ia mendorong peningkatan partisipasi
            perempuan dalam sektor ekonomi formal.
          </p>

          <h2>4. Ngozi Okonjo-Iweala</h2>
          <p>
            Dirjen WTO dan ekonom terkemuka asal Nigeria ini terus mengkampanyekan
            perdagangan global yang adil dan mendukung negara berkembang. Ia juga
            mendukung pemberdayaan perempuan dalam perdagangan internasional.
          </p>

          <h2>5. Samia Suluhu Hassan</h2>
          <p>
            Presiden perempuan pertama Tanzania, yang juga turut hadir di KTT G20.
            Ia membawa suara negara Afrika dan memperjuangkan pembangunan
            berkelanjutan dan keadilan iklim, terutama bagi komunitas perempuan
            dan pedesaan.
          </p>

          <h2>6. Jacinda Ardern</h2>
          <p>
            Perdana Menteri Selandia Baru saat itu, dikenal dengan gaya
            kepemimpinan empatik dan responsif. Ardern menyuarakan pentingnya
            kerja sama global pasca pandemi dan peran perempuan dalam pemulihan
            sosial-ekonomi.
          </p>

          <h2>7. Ursula von der Leyen</h2>
          <p>
            Presiden Komisi Eropa yang mengedepankan kebijakan digital, hijau,
            dan kesetaraan. Ia menjadi representasi kuat perempuan dalam
            birokrasi Eropa dan mendukung kesetaraan gender dalam semua kebijakan
            Uni Eropa yang dibawa ke G20.
          </p>

          <blockquote>
            “Kehadiran tokoh-tokoh perempuan ini bukan hanya simbol, tapi bukti
            nyata bahwa dunia lebih inklusif ketika perempuan diberi ruang untuk
            memimpin.” – sahabatsetara.id
          </blockquote>

          <p>
            Ketujuh tokoh perempuan ini mewakili berbagai latar belakang dan
            kontribusi dalam mendorong agenda global yang lebih setara, adil, dan
            inklusif. Mereka menjadi inspirasi bahwa perempuan bisa berada di
            garis depan perubahan dunia.
          </p>
        </div>
      </main>

      {/* ========== FOOTER ========== */}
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

export default TujuhTokoh;