import React from "react";
import { 
  FaUserGraduate,
  FaRocket,
  FaBriefcase,
  FaUserFriends,
  FaChartLine,
  FaUserTie,
  FaLaptopCode,
  FaChalkboardTeacher,
  FaBrain,
  FaFileAlt,
  FaComments,
  FaExchangeAlt,
 } from "react-icons/fa";
import "./css/style.css";
import "./css/programMentorship.css";

const ProgramMentorship = () => {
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

      {/* ========== CONTENT ========== */}
      <div className="program-mentorship">

      {/* ================= HERO ================= */}

      <section className="program-mentorship-hero">

        <div className="program-mentorship-hero-left">

          <span className="program-mentorship-hero-label">
            Program • Mentorship Karir
          </span>

          <h1>
            Mentorship
            <br />
            <span>Karir Inklusif</span>
            <br />
            untuk Masa Depan
          </h1>

          <p>
            Program pendampingan karir yang membantu peserta
            mengembangkan potensi diri, meningkatkan kepercayaan diri,
            membangun kompetensi profesional, serta mempersiapkan
            karier yang lebih inklusif dan berkelanjutan.
          </p>

          {/* Highlight Card */}

          <div className="program-mentorship-hero-update">

            <div className="program-mentorship-update-icon">
              <FaUserGraduate />
            </div>

            <div>

              <small>Program Mentorship</small>

              <h4>500+ Mentor & Profesional Berpengalaman</h4>

            </div>

          </div>

          {/* Buttons */}

          <div className="program-mentorship-hero-buttons">

            <button className="program-mentorship-btn-primary">
              Daftar Sekarang
            </button>

            <button className="program-mentorship-btn-secondary">
              Hubungi Kami
            </button>

          </div>

        </div>

        <div className="program-mentorship-hero-right">

          <img
            src="/assets/mentorshipp.png"
            alt="Program Mentorship Karir Inklusif"
          />

        </div>

      </section>

      {/* ================= TUJUAN ================= */}

      <section className="mentorship-tujuan">

        <div className="mentorship-tujuan-title">

          <span className="mentorship-tujuan-label">
            Tujuan Program
          </span>

          <h2>
            Membangun Karier
            <br />
            <span>Melalui Mentorship Inklusif</span>
          </h2>

          <p>
            Program Mentorship Karir Inklusif dirancang untuk membantu
            peserta mengembangkan potensi diri, meningkatkan kesiapan
            memasuki dunia kerja, serta membangun jaringan profesional
            melalui pendampingan bersama mentor berpengalaman.
          </p>

        </div>

        <div className="mentorship-tujuan-grid">

          {/* CARD 1 */}

          <div className="mentorship-tujuan-card">

            <div className="mentorship-tujuan-icon pink">
              <FaRocket />
            </div>

            <h4>
              Perencanaan Karier
            </h4>

            <p>
              Membantu peserta menyusun tujuan karier
              secara terarah sesuai minat,
              potensi, dan kemampuan yang dimiliki.
            </p>

          </div>

          {/* CARD 2 */}

          <div className="mentorship-tujuan-card">

            <div className="mentorship-tujuan-icon blue">
              <FaBriefcase />
            </div>

            <h4>
              Kesiapan Kerja
            </h4>

            <p>
              Meningkatkan kompetensi,
              profesionalisme, dan kesiapan
              menghadapi dunia kerja modern.
            </p>

          </div>

          {/* CARD 3 */}

          <div className="mentorship-tujuan-card">

            <div className="mentorship-tujuan-icon pink">
              <FaUserFriends />
            </div>

            <h4>
              Networking
            </h4>

            <p>
              Memperluas relasi profesional,
              memperoleh mentor,
              serta membangun kolaborasi positif.
            </p>

          </div>

          {/* CARD 4 */}

          <div className="mentorship-tujuan-card">

            <div className="mentorship-tujuan-icon blue">
              <FaChartLine />
            </div>

            <h4>
              Pengembangan Diri
            </h4>

            <p>
              Mengembangkan soft skill,
              kemampuan kepemimpinan,
              serta meningkatkan rasa percaya diri.
            </p>

          </div>

        </div>

      </section>

      {/* ================= MENTOR PROFESIONAL ================= */}

      <section className="mentorship-section">

        <div className="mentorship-section-title">

          <span className="mentorship-section-label">
            Mentor Profesional
          </span>

          <h2>
            Belajar Bersama
            <br />
            <span>Praktisi Berpengalaman</span>
          </h2>

          <p>
            Peserta akan memperoleh pendampingan langsung dari mentor
            profesional yang memiliki pengalaman di berbagai bidang
            industri, pendidikan, teknologi, bisnis, serta pengembangan
            karier untuk membantu mencapai tujuan secara lebih terarah.
          </p>

        </div>

        <div className="mentorship-section-grid">

          {/* HR */}

          <div className="mentorship-section-card">

            <div className="mentorship-section-icon pink">
              <FaUserTie />
            </div>

            <h4>HR Manager</h4>

            <span>Human Resources</span>

          </div>

          {/* Software */}

          <div className="mentorship-section-card">

            <div className="mentorship-section-icon blue">
              <FaLaptopCode />
            </div>

            <h4>Software Engineer</h4>

            <span>Technology</span>

          </div>

          {/* Entrepreneur */}

          <div className="mentorship-section-card">

            <div className="mentorship-section-icon pink">
              <FaRocket />
            </div>

            <h4>Entrepreneur</h4>

            <span>Business</span>

          </div>

          {/* Lecturer */}

          <div className="mentorship-section-card">

            <div className="mentorship-section-icon blue">
              <FaChalkboardTeacher />
            </div>

            <h4>Dosen</h4>

            <span>Education</span>

          </div>

          {/* Psychologist */}

          <div className="mentorship-section-card">

            <div className="mentorship-section-icon pink">
              <FaBrain />
            </div>

            <h4>Psikolog Karier</h4>

            <span>Career Development</span>

          </div>

        </div>

      </section>

      {/* ================= BENEFIT PROGRAM ================= */}

      <section className="mentorship-timeline">

        <div className="mentorship-timeline-title">

          <span className="mentorship-timeline-label">
            Benefit Program
          </span>

          <h2>
            Keuntungan
            <br />
            <span>Mengikuti Program Mentorship</span>
          </h2>

          <p>
            Peserta akan memperoleh berbagai manfaat yang dirancang
            untuk meningkatkan kesiapan karier, memperluas wawasan,
            serta membangun kepercayaan diri dalam menghadapi dunia
            profesional melalui pendampingan mentor berpengalaman.
          </p>

        </div>

        <div className="mentorship-timeline-wrapper">

          {/* BENEFIT 1 */}

          <div className="mentorship-timeline-card">

            <div className="mentorship-timeline-number">
              01
            </div>

            <div className="mentorship-timeline-icon pink">
              <FaUserFriends />
            </div>

            <h4>Konsultasi 1-on-1</h4>

            <p>
              Sesi konsultasi personal bersama mentor
              untuk membahas tujuan karier,
              tantangan, dan pengembangan diri.
            </p>

          </div>

          <div className="mentorship-timeline-line"></div>

          {/* BENEFIT 2 */}

          <div className="mentorship-timeline-card">

            <div className="mentorship-timeline-number">
              02
            </div>

            <div className="mentorship-timeline-icon blue">
              <FaFileAlt />
            </div>

            <h4>Review CV</h4>

            <p>
              Mendapatkan evaluasi CV secara profesional
              agar lebih menarik
              dan sesuai kebutuhan industri.
            </p>

          </div>

          <div className="mentorship-timeline-line"></div>

          {/* BENEFIT 3 */}

          <div className="mentorship-timeline-card">

            <div className="mentorship-timeline-number">
              03
            </div>

            <div className="mentorship-timeline-icon pink">
              <FaComments />
            </div>

            <h4>Simulasi Interview</h4>

            <p>
              Berlatih wawancara kerja bersama mentor
              untuk meningkatkan rasa percaya diri
              dan kemampuan komunikasi.
            </p>

          </div>

          <div className="mentorship-timeline-line"></div>

          {/* BENEFIT 4 */}

          <div className="mentorship-timeline-card">

            <div className="mentorship-timeline-number">
              04
            </div>

            <div className="mentorship-timeline-icon blue">
              <FaChartLine />
            </div>

            <h4>Career Planning</h4>

            <p>
              Menyusun strategi pengembangan karier
              yang terarah sesuai potensi,
              minat, dan tujuan masa depan.
            </p>

          </div>

        </div>

      </section>

      {/* ================= TARGET PESERTA ================= */}

      <section className="mentorship-target">

        <div className="mentorship-target-title">

          <span className="mentorship-target-label">
            Target Peserta
          </span>

          <h2>
            Program Ditujukan
            <br />
            <span>Untuk Talenta Masa Depan</span>
          </h2>

          <p>
            Program Mentorship Karir Inklusif dirancang bagi mahasiswa,
            lulusan baru, profesional muda, maupun individu yang ingin
            beralih karier agar memperoleh pendampingan, wawasan,
            dan pengalaman belajar bersama mentor profesional.
          </p>

        </div>

        <div className="mentorship-target-grid">

          {/* Mahasiswa */}

          <div className="mentorship-target-card">

            <div className="mentorship-target-icon pink">
              <FaUserGraduate />
            </div>

            <h4>Mahasiswa</h4>

            <span>University Student</span>

          </div>

          {/* Fresh Graduate */}

          <div className="mentorship-target-card">

            <div className="mentorship-target-icon blue">
              <FaBriefcase />
            </div>

            <h4>Fresh Graduate</h4>

            <span>New Graduate</span>

          </div>

          {/* Profesional */}

          <div className="mentorship-target-card">

            <div className="mentorship-target-icon pink">
              <FaChartLine />
            </div>

            <h4>Profesional Muda</h4>

            <span>Young Professional</span>

          </div>

          {/* Career Switcher */}

          <div className="mentorship-target-card">

            <div className="mentorship-target-icon blue">
              <FaExchangeAlt />
            </div>

            <h4>Career Switcher</h4>

            <span>Career Transition</span>

          </div>

        </div>

      </section>

      {/* ================= DOKUMENTASI ================= */}

      <section className="mentorship-dokumentasi">

        <div className="mentorship-dokumentasi-title">

          <span className="mentorship-dokumentasi-label">
            Dokumentasi Program
          </span>

          <h2>
            Momen
            <br />
            <span>Mentorship Bersama</span>
          </h2>

          <p>
            Dokumentasi berbagai kegiatan Program Mentorship Karir
            Inklusif yang menampilkan sesi mentoring, konsultasi,
            diskusi karier, networking, serta berbagai aktivitas
            pengembangan diri bersama mentor profesional dari
            berbagai bidang industri.
          </p>

        </div>

        <div className="mentorship-dokumentasi-grid">

          <div className="mentorship-dokumentasi-card">

            <img
              src="/assets/program/mentorship1.jpg"
              alt="Dokumentasi Mentorship 1"
            />

          </div>

          <div className="mentorship-dokumentasi-card">

            <img
              src="/assets/program/mentorship2.jpg"
              alt="Dokumentasi Mentorship 2"
            />

          </div>

          <div className="mentorship-dokumentasi-card">

            <img
              src="/assets/program/mentorship3.jpg"
              alt="Dokumentasi Mentorship 3"
            />

          </div>

        </div>

      </section>

      </div>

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

export default ProgramMentorship;