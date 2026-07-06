import React from "react";
import { 
  FaSchool,
  FaBalanceScale,
  FaHandshake,
  FaShieldAlt,
  FaChild,
  FaBookReader,
  FaUserGraduate,
  FaUniversity,
  FaBookOpen,
  FaGraduationCap,
  FaHandsHelping,
  FaChalkboardTeacher,
  FaUsers,
  FaGamepad,
 } from "react-icons/fa";
import "./css/style.css";
import "./css/programEdukasi.css";

const ProgramEdukasi = () => {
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
      <div className="program-edukasi">

        {/* ================= HERO ================= */}

        <section className="program-edukasi-hero">

          <div className="program-edukasi-hero-left">

            <span className="program-edukasi-hero-label">
              Program • Edukasi Kesetaraan
            </span>

            <h1>
              Edukasi
              <br />
              <span>Kesetaraan Gender</span>
              <br />
              di Sekolah
            </h1>

            <p>
              Menanamkan nilai-nilai kesetaraan gender sejak dini melalui
              pembelajaran interaktif, pelatihan guru, serta kegiatan
              kolaboratif agar tercipta lingkungan sekolah yang aman,
              inklusif, dan bebas diskriminasi.
            </p>

            <div className="program-edukasi-hero-update">

              <div className="program-edukasi-update-icon">
                <FaSchool />
              </div>

              <div>

                <small>Program Edukasi</small>

                <h4>5000+ Peserta dari 150 Sekolah</h4>

              </div>

            </div>

            <div className="program-edukasi-hero-buttons">

              <button className="program-edukasi-btn-primary">
                Daftar Sekarang
              </button>

              <button className="program-edukasi-btn-secondary">
                Hubungi Kami
              </button>

            </div>

          </div>

          <div className="program-edukasi-hero-right">

            <img
              src="/assets/edukasii.png"
              alt="Program Edukasi Gender Equal"
            />

          </div>

        </section>

        {/* ================= TUJUAN ================= */}

        <section className="program-edukasi-tujuan">

          <div className="program-edukasi-tujuan-title">

            <span className="program-edukasi-tujuan-label">
              Tujuan Program
            </span>

            <h2>
              Membangun Sekolah
              <br />
              <span>Yang Aman dan Inklusif</span>
            </h2>

            <p>
              Program Edukasi Kesetaraan Gender dirancang untuk
              menanamkan nilai-nilai kesetaraan, saling menghormati,
              serta membentuk lingkungan belajar yang aman,
              inklusif, dan bebas dari diskriminasi maupun bullying.
            </p>

          </div>

          <div className="program-edukasi-tujuan-grid">

            {/* CARD 1 */}

            <div className="program-edukasi-tujuan-card">

              <div className="program-edukasi-tujuan-icon pink">
                <FaBalanceScale />
              </div>

              <h4>
                Kesetaraan Gender
              </h4>

              <p>
                Menanamkan pemahaman mengenai hak, kesempatan,
                dan perlakuan yang setara bagi semua siswa
                tanpa membedakan gender.
              </p>

            </div>

            {/* CARD 2 */}

            <div className="program-edukasi-tujuan-card">

              <div className="program-edukasi-tujuan-icon blue">
                <FaHandshake />
              </div>

              <h4>
                Saling Menghormati
              </h4>

              <p>
                Mendorong budaya saling menghargai,
                menghormati perbedaan, dan membangun
                kerja sama yang positif di sekolah.
              </p>

            </div>

            {/* CARD 3 */}

            <div className="program-edukasi-tujuan-card">

              <div className="program-edukasi-tujuan-icon pink">
                <FaShieldAlt />
              </div>

              <h4>
                Anti Bullying
              </h4>

              <p>
                Mencegah tindakan bullying,
                kekerasan, dan diskriminasi
                melalui edukasi sejak usia dini.
              </p>

            </div>

            {/* CARD 4 */}

            <div className="program-edukasi-tujuan-card">

              <div className="program-edukasi-tujuan-icon blue">
                <FaSchool />
              </div>

              <h4>
                Sekolah Inklusif
              </h4>

              <p>
                Mewujudkan lingkungan sekolah
                yang aman, nyaman, inklusif,
                dan ramah bagi seluruh peserta didik.
              </p>

            </div>

          </div>

        </section>

        {/* ================= TARGET PESERTA ================= */}

        <section className="edukasi-target">

          <div className="edukasi-target-title">

            <span className="edukasi-target-label">
              Target Peserta
            </span>

            <h2>
              Program Terbuka Untuk
              <br />
              <span>Semua Jenjang Pendidikan</span>
            </h2>

            <p>
              Program Edukasi Kesetaraan Gender dirancang agar dapat
              diterapkan pada berbagai jenjang pendidikan guna
              membangun lingkungan belajar yang aman, inklusif,
              dan saling menghargai.
            </p>

          </div>

          <div className="edukasi-target-grid">

            {/* SD */}

            <div className="edukasi-target-card">

              <div className="edukasi-target-icon pink">
                <FaSchool />
              </div>

              <h4>Sekolah Dasar</h4>

              <span>SD</span>

            </div>

            {/* SMP */}

            <div className="edukasi-target-card">

              <div className="edukasi-target-icon blue">
                <FaBookOpen />
              </div>

              <h4>Sekolah Menengah Pertama</h4>

              <span>SMP</span>

            </div>

            {/* SMA */}

            <div className="edukasi-target-card">

              <div className="edukasi-target-icon pink">
                <FaGraduationCap />
              </div>

              <h4>Sekolah Menengah Atas</h4>

              <span>SMA</span>

            </div>

            {/* PT */}

            <div className="edukasi-target-card">

              <div className="edukasi-target-icon blue">
                <FaUniversity />
              </div>

              <h4>Perguruan Tinggi</h4>

              <span>Mahasiswa</span>

            </div>

          </div>

        </section>

        {/* ================= MATERI PEMBELAJARAN ================= */}

        <section className="edukasi-materi">

          <div className="edukasi-materi-title">

            <span className="edukasi-materi-label">
              Materi Pembelajaran
            </span>

            <h2>
              Kurikulum Edukasi
              <br />
              <span>Kesetaraan Gender</span>
            </h2>

            <p>
              Materi disusun secara bertahap agar peserta memahami
              konsep kesetaraan gender, menghargai perbedaan,
              serta mampu menciptakan lingkungan sekolah yang aman
              dan inklusif.
            </p>

          </div>

          <div className="edukasi-materi-timeline">

            {/* Materi 1 */}

            <div className="edukasi-materi-card">

              <div className="edukasi-materi-number">
                01
              </div>

              <div className="edukasi-materi-icon pink">
                <FaBookOpen />
              </div>

              <h4>Pengertian Gender</h4>

              <p>
                Memahami konsep gender,
                perbedaan gender dan jenis kelamin,
                serta peran dalam kehidupan.
              </p>

            </div>

            <div className="edukasi-materi-line"></div>

            {/* Materi 2 */}

            <div className="edukasi-materi-card">

              <div className="edukasi-materi-number">
                02
              </div>

              <div className="edukasi-materi-icon blue">
                <FaBalanceScale />
              </div>

              <h4>Kesetaraan Gender</h4>

              <p>
                Memahami hak, kesempatan,
                serta perlakuan yang setara
                bagi seluruh peserta didik.
              </p>

            </div>

            <div className="edukasi-materi-line"></div>

            {/* Materi 3 */}

            <div className="edukasi-materi-card">

              <div className="edukasi-materi-number">
                03
              </div>

              <div className="edukasi-materi-icon pink">
                <FaHandsHelping />
              </div>

              <h4>Anti Bullying</h4>

              <p>
                Mengenali bentuk bullying,
                dampaknya,
                dan cara mencegahnya
                di lingkungan sekolah.
              </p>

            </div>

            <div className="edukasi-materi-line"></div>

            {/* Materi 4 */}

            <div className="edukasi-materi-card">

              <div className="edukasi-materi-number">
                04
              </div>

              <div className="edukasi-materi-icon blue">
                <FaShieldAlt />
              </div>

              <h4>Anti Kekerasan</h4>

              <p>
                Menanamkan budaya saling
                menghormati serta menciptakan
                sekolah yang aman
                bagi semua.
              </p>

            </div>

          </div>

        </section>

        {/* ================= METODE PEMBELAJARAN ================= */}

        <section className="edukasi-metode">

          <div className="edukasi-metode-title">

            <span className="edukasi-metode-label">
              Metode Pembelajaran
            </span>

            <h2>
              Belajar Dengan
              <br />
              <span>Metode Interaktif</span>
            </h2>

            <p>
              Program Edukasi Kesetaraan Gender menggunakan berbagai
              metode pembelajaran yang menyenangkan, kolaboratif,
              dan mudah dipahami agar peserta lebih aktif
              selama proses belajar berlangsung.
            </p>

          </div>

          <div className="edukasi-metode-grid">

            {/* Seminar */}

            <div className="edukasi-metode-card">

              <div className="edukasi-metode-icon pink">
                <FaChalkboardTeacher />
              </div>

              <h4>Seminar Edukatif</h4>

              <p>
                Penyampaian materi secara interaktif bersama
                narasumber untuk memperkenalkan konsep
                kesetaraan gender.
              </p>

            </div>

            {/* Diskusi */}

            <div className="edukasi-metode-card">

              <div className="edukasi-metode-icon blue">
                <FaUsers />
              </div>

              <h4>Diskusi Kelompok</h4>

              <p>
                Peserta berdiskusi, bertukar pendapat,
                serta belajar menghargai sudut pandang
                yang berbeda.
              </p>

            </div>

            {/* Game */}

            <div className="edukasi-metode-card">

              <div className="edukasi-metode-icon pink">
                <FaGamepad />
              </div>

              <h4>Game Edukatif</h4>

              <p>
                Aktivitas permainan yang dirancang
                untuk meningkatkan pemahaman peserta
                secara menyenangkan.
              </p>

            </div>

            {/* Studi Kasus */}

            <div className="edukasi-metode-card">

              <div className="edukasi-metode-icon blue">
                <FaBookReader />
              </div>

              <h4>Studi Kasus</h4>

              <p>
                Menganalisis berbagai kasus nyata
                sehingga peserta mampu menerapkan
                solusi secara tepat.
              </p>

            </div>

          </div>

        </section>

        {/* ================= DOKUMENTASI ================= */}

        <section className="edukasi-dokumentasi">

          <div className="edukasi-dokumentasi-title">

            <span className="edukasi-dokumentasi-label">
              Dokumentasi Program
            </span>

            <h2>
              Momen
              <br />
              <span>Edukasi Bersama</span>
            </h2>

            <p>
              Beberapa dokumentasi kegiatan Program Edukasi
              Kesetaraan Gender yang menunjukkan proses belajar,
              diskusi, kolaborasi, serta terciptanya lingkungan
              sekolah yang aman, inklusif, dan saling menghargai.
            </p>

          </div>

          <div className="edukasi-dokumentasi-grid">

            <div className="edukasi-dokumentasi-card">

              <img
                src="/assets/program/edukasi1.jpg"
                alt="Dokumentasi Edukasi 1"
              />

            </div>

            <div className="edukasi-dokumentasi-card">

              <img
                src="/assets/program/edukasi2.jpg"
                alt="Dokumentasi Edukasi 2"
              />

            </div>

            <div className="edukasi-dokumentasi-card">

              <img
                src="/assets/program/edukasi3.jpg"
                alt="Dokumentasi Edukasi 3"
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

export default ProgramEdukasi;