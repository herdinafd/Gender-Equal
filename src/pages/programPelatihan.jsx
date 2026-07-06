import React from "react";
import { 
  FaChalkboardTeacher,
  FaUserTie,
  FaStar,
  FaMicrophoneAlt,
  FaUsers,
  FaAward,
  FaBookOpen,
  FaBriefcase,
  FaQuoteLeft,
 } from "react-icons/fa";
import "./css/style.css";
import "./css/programPelatihan.css";

const ProgramPelatihan = () => {
  return (
    <>
      {/* ========== NAVBAR ========== */}
      <header className="main-header">
        <div className="logo">
          <img
            src="/assets/logo-gambar.png"
            alt="Logo Icon"
            className="logo-img"
          />
          <img
            src="/assets/logo-nama.png"
            alt="Logo Nama"
            className="logo-text"
          />
        </div>

        <div className="nav-wrapper">
          <nav>
            <a href="/dashboard" className="nav-link">
              Beranda
            </a>

            <a href="/tentangkami" className="nav-link">
              Tentang Kami
            </a>

            <a href="/edukasi" className="nav-link">
              Edukasi
            </a>

            <div className="dropdown">
              <a
                href="/program"
                className="dropdown-toggle nav-link active"
              >
                Program
                <img
                  src="/assets/icons-expand-arrow.png"
                  className="nav-icon"
                  alt="Expand Icon"
                />
              </a>

              <div className="dropdown-menu">
                <a href="/testimoni" className="nav-link">
                  Testimoni
                </a>

                <a href="/laporan" className="nav-link">
                  Laporan
                </a>

                <a href="/donasi" className="nav-link">
                  Donasi
                </a>

                <a href="/user" className="nav-link">
                  User
                </a>
              </div>

            </div>

          </nav>

        </div>

      </header>

      {/* ================= HERO ================= */}

      <section className="pelatihan-hero">

        <div className="pelatihan-hero-left">

          <span className="pelatihan-hero-label">
            Program • Pelatihan Kepemimpinan
          </span>

          <h1>
            Pelatihan
            <br />
            <span>Kepemimpinan Wanita</span>
          </h1>

          <p>
            Membangun pemimpin perempuan masa depan yang
            berdaya, percaya diri, memiliki kemampuan
            komunikasi, kepemimpinan, dan siap membawa
            perubahan positif bagi masyarakat.
          </p>

          <div className="pelatihan-hero-update">

            <div className="pelatihan-update-icon">
              <FaChalkboardTeacher />
            </div>

            <div>
              <small>Program Pelatihan</small>
              <h4>500+ Alumni Berdaya</h4>
            </div>

          </div>

          <div className="pelatihan-hero-buttons">

            <button className="pelatihan-btn-primary">
              Daftar Sekarang
            </button>

            <button className="pelatihan-btn-secondary">
              Hubungi Kami
            </button>

          </div>

        </div>

        <div className="pelatihan-hero-right">

          <img
            src="/assets/pelatihann.png"
            alt="Pelatihan Kepemimpinan Wanita"
          />

        </div>

      </section>

      {/* ================= TUJUAN ================= */}

      <section className="pelatihan-tujuan">

        <div className="pelatihan-tujuan-title">

          <span className="pelatihan-tujuan-label">
            Tujuan Program
          </span>

          <h2>
            Membangun Perempuan
            <br />
            <span>Menjadi Pemimpin Masa Depan</span>
          </h2>

          <p>
            Program ini dirancang untuk meningkatkan kompetensi,
            kepercayaan diri, komunikasi, serta kepemimpinan
            perempuan agar mampu memberikan dampak positif
            di lingkungan kerja maupun masyarakat.
          </p>

        </div>

        <div className="pelatihan-tujuan-grid">

          <div className="pelatihan-tujuan-card">

            <div className="pelatihan-tujuan-icon pink">
              <FaUserTie />
            </div>

            <h4>
              Kepemimpinan
            </h4>

            <p>
              Meningkatkan kemampuan memimpin secara profesional
              dan percaya diri.
            </p>

          </div>

          <div className="pelatihan-tujuan-card">

            <div className="pelatihan-tujuan-icon blue">
              <FaStar />
            </div>

            <h4>
              Percaya Diri
            </h4>

            <p>
              Membentuk karakter yang mandiri,
              berani mengambil keputusan,
              dan mampu berkembang.
            </p>

          </div>

          <div className="pelatihan-tujuan-card">

            <div className="pelatihan-tujuan-icon pink">
              <FaMicrophoneAlt />
            </div>

            <h4>
              Public Speaking
            </h4>

            <p>
              Mengembangkan kemampuan komunikasi,
              presentasi, dan berbicara di depan publik.
            </p>

          </div>

          <div className="pelatihan-tujuan-card">

            <div className="pelatihan-tujuan-icon blue">
              <FaUsers />
            </div>

            <h4>
              Partisipasi
            </h4>

            <p>
              Mendorong perempuan aktif berkontribusi
              dalam berbagai bidang kehidupan.
            </p>

          </div>

        </div>

      </section>

      {/* ================= MANFAAT ================= */}

      <section className="pelatihan-manfaat">

        <div className="pelatihan-manfaat-title">

          <span className="pelatihan-manfaat-label">
            Manfaat Program
          </span>

          <h2>
            Yang Akan
            <br />
            <span>Didapatkan Peserta</span>
          </h2>

          <p>
            Setiap peserta memperoleh berbagai manfaat yang
            mendukung pengembangan kemampuan, jaringan profesional,
            serta kesiapan menghadapi dunia kerja maupun organisasi.
          </p>

        </div>

        <div className="pelatihan-manfaat-grid">

          <div className="pelatihan-manfaat-card">

            <div className="pelatihan-manfaat-icon pink">
              <FaAward />
            </div>

            <h4>Sertifikat Resmi</h4>

            <p>
              Sertifikat penyelesaian program sebagai bukti
              kompetensi dan pengalaman pelatihan.
            </p>

          </div>

          <div className="pelatihan-manfaat-card">

            <div className="pelatihan-manfaat-icon blue">
              <FaBookOpen />
            </div>

            <h4>Modul Pelatihan</h4>

            <p>
              Materi pembelajaran lengkap yang dapat digunakan
              kembali setelah program selesai.
            </p>

          </div>

          <div className="pelatihan-manfaat-card">

            <div className="pelatihan-manfaat-icon pink">
              <FaUsers />
            </div>

            <h4>Networking</h4>

            <p>
              Kesempatan membangun relasi dengan peserta,
              komunitas, dan profesional dari berbagai bidang.
            </p>

          </div>

          <div className="pelatihan-manfaat-card">

            <div className="pelatihan-manfaat-icon blue">
              <FaChalkboardTeacher />
            </div>

            <h4>Mentor Profesional</h4>

            <p>
              Belajar langsung bersama mentor berpengalaman
              dalam bidang kepemimpinan dan pemberdayaan.
            </p>

          </div>

          <div className="pelatihan-manfaat-card">

            <div className="pelatihan-manfaat-icon pink">
              <FaBriefcase />
            </div>

            <h4>Konsultasi Karier</h4>

            <p>
              Mendapatkan arahan karier, pengembangan diri,
              serta peluang memperluas pengalaman profesional.
            </p>

          </div>

        </div>

      </section>

      {/* ================= TIMELINE ================= */}

      <section className="pelatihan-timeline">

        <div className="pelatihan-timeline-title">

          <span className="pelatihan-timeline-label">
            Jadwal Pelatihan
          </span>

          <h2>
            Alur
            <br />
            <span>Kegiatan Program</span>
          </h2>

          <p>
            Seluruh peserta akan mengikuti rangkaian pelatihan
            yang disusun secara bertahap mulai dari penguatan
            kepemimpinan, komunikasi hingga praktik langsung.
          </p>

        </div>

        <div className="pelatihan-timeline-wrapper">

          <div className="pelatihan-timeline-step">

            <div className="pelatihan-timeline-number">
              01
            </div>

            <span>Hari 1</span>

            <h4>Pengenalan Kepemimpinan</h4>

          </div>

          <div className="pelatihan-timeline-line"></div>

          <div className="pelatihan-timeline-step">

            <div className="pelatihan-timeline-number">
              02
            </div>

            <span>Hari 2</span>

            <h4>Public Speaking</h4>

          </div>

          <div className="pelatihan-timeline-line"></div>

          <div className="pelatihan-timeline-step">

            <div className="pelatihan-timeline-number">
              03
            </div>

            <span>Hari 3</span>

            <h4>Simulasi Manajemen Tim</h4>

          </div>

        </div>

      </section>

      {/* ================= DOKUMENTASI ================= */}

      <section className="pelatihan-dokumentasi">

        <div className="pelatihan-dokumentasi-title">

          <span className="pelatihan-dokumentasi-label">
            Dokumentasi Program
          </span>

          <h2>
            Momen
            <br />
            <span>Pelatihan Bersama</span>
          </h2>

          <p>
            Beberapa dokumentasi kegiatan Pelatihan Kepemimpinan
            Wanita yang menunjukkan proses pembelajaran,
            kolaborasi, serta pengembangan kemampuan peserta.
          </p>

        </div>

        <div className="pelatihan-dokumentasi-grid">

          <div className="pelatihan-dokumentasi-card">
            <img
              src="/assets/program/doc1.jpg"
              alt="Dokumentasi 1"
            />
          </div>

          <div className="pelatihan-dokumentasi-card">
            <img
              src="/assets/program/doc2.jpg"
              alt="Dokumentasi 2"
            />
          </div>

          <div className="pelatihan-dokumentasi-card">
            <img
              src="/assets/program/doc3.jpg"
              alt="Dokumentasi 3"
            />
          </div>

        </div>

      </section>

      {/* ========== FOOTER ========== */}
      <footer className="main-footer">
        <div className="socials-container">
          <a href="#">
            <img
              src="/assets/icons-facebook.png"
              alt="Facebook"
              className="social-icon"
            />
          </a>

          <a href="#">
            <img
              src="/assets/icons-instagram.png"
              alt="Instagram"
              className="social-icon"
            />
          </a>

          <a href="#">
            <img
              src="/assets/icons-twitter.png"
              alt="Twitter"
              className="social-icon"
            />
          </a>

          <a href="#">
            <img
              src="/assets/icons-youtube.png"
              alt="YouTube"
              className="social-icon"
            />
          </a>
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

};

export default ProgramPelatihan;