import React from "react";
import { Link } from "react-router-dom";
import { 
  FaBalanceScale,
  FaComments,
  FaHandsHelping,
  FaBullhorn,
  FaFemale,
  FaUserGraduate,
  FaUsers,
  FaClipboardCheck,
  FaCheckCircle,
  FaPhoneAlt,
  FaBuilding,
 } from "react-icons/fa";
import "./css/style.css";
import "./css/programAdvokasi.css";

const ProgramAdvokasi = () => {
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

      {/* ================= CONTENT ================ */}
      <div className="program-advokasi">

      {/* ================= HERO ================= */}

      <section className="program-advokasi-hero">

        <div className="program-advokasi-hero-left">

          <span className="program-advokasi-hero-label">
            Program • Advokasi Anti-Diskriminasi
          </span>

          <h1>
            Advokasi
            <br />
            <span>Anti-Diskriminasi</span>
            <br />
            untuk Semua
          </h1>

          <p>
            Memberikan dukungan, pendampingan hukum, konsultasi,
            serta edukasi bagi individu yang mengalami diskriminasi
            agar memperoleh hak yang setara, perlindungan, dan
            keadilan dalam kehidupan bermasyarakat.
          </p>

          {/* Highlight Card */}

          <div className="program-advokasi-hero-update">

            <div className="program-advokasi-update-icon">
              <FaBalanceScale />
            </div>

            <div>

              <small>Program Advokasi</small>

              <h4>Pendampingan & Konsultasi Profesional</h4>

            </div>

          </div>

          {/* Buttons */}

          <div className="program-advokasi-hero-buttons">

            <Link to="/laporan">
              <button className="program-advokasi-btn-primary">
                Laporkan Kasus
              </button>
            </Link>

            <button className="program-advokasi-btn-secondary">
              Konsultasi Sekarang
            </button>

          </div>

        </div>

        <div className="program-advokasi-hero-right">

          <img
            src="/assets/advokasii.png"
            alt="Program Advokasi Anti Diskriminasi"
          />

        </div>

      </section>

      {/* ================= LAYANAN ================= */}

      <section className="advokasi-layanan">

        <div className="advokasi-layanan-title">

          <span className="advokasi-layanan-label">
            Layanan Program
          </span>

          <h2>
            Pendampingan
            <br />
            <span>Untuk Semua Korban</span>
          </h2>

          <p>
            Program Advokasi Anti-Diskriminasi menyediakan berbagai
            layanan pendampingan, konsultasi, edukasi hukum,
            serta kampanye sosial untuk membantu masyarakat
            memperoleh hak yang setara dan perlindungan yang layak.
          </p>

        </div>

        <div className="advokasi-layanan-grid">

          {/* CARD 1 */}

          <div className="advokasi-layanan-card">

            <div className="advokasi-layanan-icon pink">
              <FaComments />
            </div>

            <h4>
              Konsultasi
            </h4>

            <p>
              Memberikan layanan konsultasi mengenai
              diskriminasi, kekerasan, maupun ketidakadilan
              yang dialami korban.
            </p>

          </div>

          {/* CARD 2 */}

          <div className="advokasi-layanan-card">

            <div className="advokasi-layanan-icon blue">
              <FaHandsHelping />
            </div>

            <h4>
              Pendampingan
            </h4>

            <p>
              Mendampingi korban selama proses
              penyelesaian kasus agar memperoleh
              perlindungan dan keadilan.
            </p>

          </div>

          {/* CARD 3 */}

          <div className="advokasi-layanan-card">

            <div className="advokasi-layanan-icon pink">
              <FaBalanceScale />
            </div>

            <h4>
              Edukasi Hukum
            </h4>

            <p>
              Memberikan pemahaman mengenai
              hak-hak korban, perlindungan hukum,
              serta prosedur penyelesaian kasus.
            </p>

          </div>

          {/* CARD 4 */}

          <div className="advokasi-layanan-card">

            <div className="advokasi-layanan-icon blue">
              <FaBullhorn />
            </div>

            <h4>
              Kampanye Sosial
            </h4>

            <p>
              Mengajak masyarakat menciptakan
              lingkungan yang aman, inklusif,
              dan bebas diskriminasi.
            </p>

          </div>

        </div>

      </section>

      {/* ================= SASARAN PROGRAM ================= */}

      <section className="advokasi-sasaran">

        <div className="advokasi-sasaran-title">

          <span className="advokasi-sasaran-label">
            Sasaran Program
          </span>

          <h2>
            Program Ditujukan
            <br />
            <span>Untuk Berbagai Kalangan</span>
          </h2>

          <p>
            Program Advokasi Anti-Diskriminasi hadir untuk memberikan
            perlindungan, pendampingan, serta edukasi kepada berbagai
            kelompok masyarakat yang membutuhkan dukungan dalam
            memperoleh hak yang setara dan keadilan.
          </p>

        </div>

        <div className="advokasi-sasaran-grid">

          {/* Perempuan */}

          <div className="advokasi-sasaran-card">

            <div className="advokasi-sasaran-icon pink">
              <FaFemale />
            </div>

            <h4>Perempuan</h4>

            <span>Women</span>

          </div>

          {/* Remaja */}

          <div className="advokasi-sasaran-card">

            <div className="advokasi-sasaran-icon blue">
              <FaUserGraduate />
            </div>

            <h4>Remaja</h4>

            <span>Youth</span>

          </div>

          {/* Kelompok Rentan */}

          <div className="advokasi-sasaran-card">

            <div className="advokasi-sasaran-icon pink">
              <FaHandsHelping />
            </div>

            <h4>Kelompok Rentan</h4>

            <span>Vulnerable Group</span>

          </div>

          {/* Masyarakat */}

          <div className="advokasi-sasaran-card">

            <div className="advokasi-sasaran-icon blue">
              <FaUsers />
            </div>

            <h4>Masyarakat Umum</h4>

            <span>Public</span>

          </div>

        </div>

      </section>

      {/* ================= ALUR PENDAMPINGAN ================= */}

      <section className="advokasi-timeline">

        <div className="advokasi-timeline-title">

          <span className="advokasi-timeline-label">
            Alur Pendampingan
          </span>

          <h2>
            Tahapan
            <br />
            <span>Pendampingan Kasus</span>
          </h2>

          <p>
            Setiap laporan akan diproses melalui tahapan yang
            transparan, profesional, serta mengutamakan keamanan,
            kerahasiaan, dan keadilan bagi seluruh korban.
          </p>

        </div>

        <div className="advokasi-timeline-wrapper">

          {/* STEP 1 */}

          <div className="advokasi-timeline-card">

            <div className="advokasi-timeline-number">
              01
            </div>

            <div className="advokasi-timeline-icon pink">
              <FaClipboardCheck />
            </div>

            <h4>Pelaporan Kasus</h4>

            <p>
              Korban atau pelapor menyampaikan kronologi
              kejadian melalui sistem pelaporan
              Gender Equal.
            </p>

          </div>

          <div className="advokasi-timeline-line"></div>

          {/* STEP 2 */}

          <div className="advokasi-timeline-card">

            <div className="advokasi-timeline-number">
              02
            </div>

            <div className="advokasi-timeline-icon blue">
              <FaComments />
            </div>

            <h4>Konsultasi Awal</h4>

            <p>
              Tim melakukan konsultasi untuk memahami
              kondisi korban serta menentukan
              langkah penanganan.
            </p>

          </div>

          <div className="advokasi-timeline-line"></div>

          {/* STEP 3 */}

          <div className="advokasi-timeline-card">

            <div className="advokasi-timeline-number">
              03
            </div>

            <div className="advokasi-timeline-icon pink">
              <FaHandsHelping />
            </div>

            <h4>Pendampingan</h4>

            <p>
              Korban memperoleh pendampingan,
              edukasi hukum, serta dukungan
              selama proses penyelesaian.
            </p>

          </div>

          <div className="advokasi-timeline-line"></div>

          {/* STEP 4 */}

          <div className="advokasi-timeline-card">

            <div className="advokasi-timeline-number">
              04
            </div>

            <div className="advokasi-timeline-icon blue">
              <FaCheckCircle />
            </div>

            <h4>Penyelesaian Kasus</h4>

            <p>
              Kasus diselesaikan sesuai prosedur
              dengan mengutamakan perlindungan,
              keadilan, dan hak korban.
            </p>

          </div>

        </div>

      </section>

      {/* BENTUK DUKUNGAN */}
      <section className="advokasi-dukungan">

        <div className="advokasi-dukungan-title">

          <span className="advokasi-dukungan-label">
            Bentuk Dukungan
          </span>

          <h2>
            Dukungan yang
            <br />
            <span>Kami Berikan</span>
          </h2>

          <p>
            Gender Equal menyediakan berbagai bentuk dukungan
            yang profesional, aman, dan mudah diakses untuk
            membantu korban memperoleh perlindungan,
            pendampingan, serta pemahaman mengenai hak-haknya.
          </p>

        </div>

        <div className="advokasi-dukungan-grid">

          {/* CARD 1 */}

          <div className="advokasi-dukungan-card">

            <div className="advokasi-dukungan-icon pink">
              <FaPhoneAlt />
            </div>

            <h4>Konsultasi Online</h4>

            <span>Layanan Digital</span>

          </div>

          {/* CARD 2 */}

          <div className="advokasi-dukungan-card">

            <div className="advokasi-dukungan-icon blue">
              <FaBuilding />
            </div>

            <h4>Pendampingan Langsung</h4>

            <span>Tatap Muka</span>

          </div>

          {/* CARD 3 */}

          <div className="advokasi-dukungan-card">

            <div className="advokasi-dukungan-icon pink">
              <FaBalanceScale />
            </div>

            <h4>Edukasi Hukum</h4>

            <span>Legal Education</span>

          </div>

          {/* CARD 4 */}

          <div className="advokasi-dukungan-card">

            <div className="advokasi-dukungan-icon blue">
              <FaBullhorn />
            </div>

            <h4>Kampanye Sosial</h4>

            <span>Awareness</span>

          </div>

        </div>

      </section>

      {/* ================= DOKUMENTASI ================= */}

      <section className="advokasi-dokumentasi">

        <div className="advokasi-dokumentasi-title">

          <span className="advokasi-dokumentasi-label">
            Dokumentasi Program
          </span>

          <h2>
            Momen
            <br />
            <span>Advokasi Bersama</span>
          </h2>

          <p>
            Dokumentasi berbagai kegiatan Program Advokasi
            Anti-Diskriminasi yang menunjukkan proses konsultasi,
            pendampingan, edukasi hukum, serta kampanye sosial
            dalam menciptakan masyarakat yang aman, inklusif,
            dan bebas diskriminasi.
          </p>

        </div>

        <div className="advokasi-dokumentasi-grid">

          <div className="advokasi-dokumentasi-card">

            <img
              src="/assets/program/advokasi1.jpg"
              alt="Dokumentasi Advokasi 1"
            />

          </div>

          <div className="advokasi-dokumentasi-card">

            <img
              src="/assets/program/advokasi2.jpg"
              alt="Dokumentasi Advokasi 2"
            />

          </div>

          <div className="advokasi-dokumentasi-card">

            <img
              src="/assets/program/advokasi3.jpg"
              alt="Dokumentasi Advokasi 3"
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

    </div>

    </>
  );
};

export default ProgramAdvokasi;