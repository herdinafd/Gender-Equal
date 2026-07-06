import React from "react";
import "./css/artikel.css";
import "./css/style.css";

function Artikel8() {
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
          Komnas Perempuan: Perdagangan Orang Erat dengan Diskriminasi Gender
        </h1>

        <p className="readmore-meta">
          Dipublikasikan: 31 Juli 2025 · Topik:{" "}
          <span className="tag">Kesetaraan Gender</span>,{" "}
          <span className="tag">Perdagangan Orang</span>,{" "}
          <span className="tag">Perlindungan Perempuan</span>
        </p>

        {/* GAMBAR UTAMA */}
        <img
          src="/assets/artikel_8.jpg"
          alt="TPPO dan Perlindungan Perempuan"
          className="readmore-image"
        />

        <p style={{ fontSize: "14px", color: "#777", marginTop: "-10px" }}>
          Pendataan korban TPPO oleh Kementerian Luar Negeri RI di Bandara Soekarno-Hatta. Dok. Kemenlu
        </p>

        <div className="readmore-content">

          <p>
            <strong>Jakarta</strong> - Komisi Nasional Anti Kekerasan terhadap Perempuan (Komnas Perempuan) menyatakan bahwa tindak pidana perdagangan orang (TPPO) memiliki keterkaitan erat dengan ketimpangan struktural dan diskriminasi berbasis gender.
          </p>

          <p>
            Kondisi tersebut memperbesar kerentanan perempuan untuk menjadi korban eksploitasi lintas negara dalam berbagai bentuk.
          </p>

          <p>
            Komnas Perempuan mengacu pada Rekomendasi Umum Nomor 38 dari Komite CEDAW yang menyoroti kerentanan perempuan dan anak perempuan terhadap perdagangan manusia.
          </p>

          <p>
            “TPPO harus dipahami dalam kerangka keadilan gender sebagai bagian dari kekerasan terhadap perempuan,” ungkap Komnas Perempuan dalam rilis resminya.
          </p>

          <p>
            Berdasarkan Catatan Tahunan (Catahu) 2020–2024, terdapat sedikitnya 267 kasus TPPO yang melibatkan perempuan sebagai korban.
          </p>

          <p>
            Bentuk eksploitasi yang terjadi sangat beragam, mulai dari kerja paksa, eksploitasi seksual, penjualan organ, pengantin pesanan, hingga perekrutan sebagai kurir narkotika lintas negara.
          </p>

          <p>
            Komnas Perempuan juga mencatat bahwa modus TPPO semakin berkembang dan kompleks, termasuk dengan memanfaatkan teknologi digital.
          </p>

          <p>
            Dalam beberapa tahun terakhir, muncul modus baru seperti pemaksaan menjadi operator judi online dan pelaku penipuan digital (scammer).
          </p>

          <p>
            Perekrutan korban sering dilakukan melalui media sosial, aplikasi pesan instan, dan situs lowongan kerja palsu.
          </p>

          <p>
            Selain itu, ditemukan adanya keterkaitan antara TPPO dengan penyelundupan narkotika lintas negara, yang semakin memperburuk situasi korban.
          </p>

          <p>
            Komnas Perempuan menegaskan bahwa TPPO tidak bisa dilepaskan dari persoalan kemiskinan struktural dan ketimpangan relasi kuasa dalam masyarakat.
          </p>

          <p>
            Komisioner Komnas Perempuan menekankan bahwa negara harus memberikan respons yang adaptif terhadap perkembangan modus kejahatan ini.
          </p>

          {/* GAMBAR TAMBAHAN */}
          <img
            src="/assets/artikel8_2.jpg"
            alt="Diskriminasi Gender"
            className="readmore-image"
          />

          <p>
            Komnas Perempuan juga menyoroti maraknya kriminalisasi terhadap korban TPPO, di mana korban justru dipersalahkan, dideportasi, atau dihukum akibat situasi eksploitasi yang mereka alami.
          </p>

          <p>
            Padahal, berbagai instrumen hak asasi manusia internasional menegaskan bahwa korban harus dilindungi, bukan dihukum.
          </p>

          <p>
            Selain itu, regulasi yang ada dinilai belum sepenuhnya mampu mengakomodasi perkembangan modus TPPO yang semakin kompleks.
          </p>

          <p>
            Oleh karena itu, diperlukan pembaruan kebijakan serta pendekatan yang lebih berfokus pada pemulihan dan perlindungan korban.
          </p>

          <p>
            Komnas Perempuan juga merekomendasikan upaya pencegahan melalui penguatan regulasi ketenagakerjaan, perlindungan sosial, pendidikan, serta literasi digital bagi masyarakat.
          </p>

          <p>
            Penanganan TPPO harus berbasis pada pengalaman korban dan pemenuhan hak mereka, sehingga tidak hanya berfokus pada penindakan pelaku, tetapi juga pemulihan yang bermartabat.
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

export default Artikel8;