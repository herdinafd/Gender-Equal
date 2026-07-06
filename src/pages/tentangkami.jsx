import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaEye,
  FaBullseye,
  FaHeart,
  FaHandsHelping,
  FaLightbulb,
  FaUsers,
} from "react-icons/fa";

import "./css/tentangkami.css";
import "./css/style.css";

const TentangKami = () => {
  const navigate = useNavigate();

  const handleDaftarClick = () => {
    navigate("/gabung");
  };

  const coreValues = [
    {
      icon: FaHeart,
      title: "Inklusivitas",
      description:
        "Merangkul setiap identitas dan latar belakang tanpa kecuali.",
    },
    {
      icon: FaHandsHelping,
      title: "Keberanian",
      description:
        "Berani menyuarakan keadilan dan melawan diskriminasi.",
    },
    {
      icon: FaLightbulb,
      title: "Edukasi",
      description:
        "Menyebarkan pengetahuan sebagai kunci perubahan berkelanjutan.",
    },
  ];

  const teamMembers = [
    {
      name: "A. Wibowo",
      role: "Pendiri & Direktur",
      avatar: "avatar-pria.png",
    },
    {
      name: "S. Dewi",
      role: "Kepala Program",
      avatar: "avatar-wanita.png",
    },
    {
      name: "M. Nanda",
      role: "Koordinator Komunitas",
      avatar: "avatar-lain.png",
    },
  ];

  return (
    <>
      {/* ================= NAVBAR ================= */}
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

            <a href="/tentangkami" className="nav-link active">
              Tentang Kami
            </a>

            <a href="/edukasi" className="nav-link">
              Edukasi
            </a>

            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link">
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

      <section className="tk-hero">

        <div className="tk-hero-left">

          <span className="tk-hero-label">
            Tentang Kami • Gender Equal
          </span>

          <h1>
            Kesetaraan Gender
            <br />
            <span>Untuk Dunia yang Lebih Baik</span>
          </h1>

          <p>
            Gender Equal hadir sebagai platform edukasi,
            pemberdayaan, dan kolaborasi untuk membangun
            masyarakat yang lebih adil, inklusif, dan
            setara bagi seluruh perempuan maupun laki-laki
            tanpa diskriminasi.
          </p>

          <div className="tk-hero-update">

            <div className="tk-update-icon">
              <FaUsers />
            </div>

            <div>
              <small>Komunitas Gender Equal</small>
              <h4>1000+ Anggota Aktif</h4>
            </div>

          </div>

          <div className="tk-hero-buttons">

            <button
              className="tk-btn-primary"
              onClick={handleDaftarClick}
            >
              Bergabung Sekarang
            </button>

            <a
              href="#visi"
              className="tk-btn-secondary"
            >
              Pelajari Lebih Lanjut
            </a>

          </div>

        </div>

        <div className="tk-hero-right">

          <img
            src="/assets/gender-equality4.png"
            alt="Hero Gender Equal"
          />

        </div>

      </section>

      {/* ================= NILAI-NILAI ================= */}

      <section className="tentangkami-nilai">

        {/* ===== TITLE ===== */}

        <div className="tentangkami-nilai-title">

          <h2>
            Nilai yang
            <br />
            <span>Kami Junjung Bersama</span>
          </h2>

          <p>
            Seluruh aktivitas Gender Equal dibangun berdasarkan
            nilai-nilai yang mendorong terciptanya masyarakat
            yang inklusif, adil, aman, serta menghargai hak dan
            martabat setiap individu tanpa diskriminasi.
          </p>

        </div>

        {/* ===== GRID ===== */}

        <div className="tentangkami-nilai-grid">

          {coreValues.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                className="tentangkami-nilai-card"
                key={index}
              >

                {/* ICON */}

                <div
                  className={`tentangkami-nilai-icon ${
                    index % 2 === 0 ? "pink" : "blue"
                  }`}
                >

                  <Icon />

                </div>

                {/* CONTENT */}

                <h4>
                  {item.title}
                </h4>

                <p>
                  {item.description}
                </p>

              </div>

            );

          })}

        </div>

      </section>

      {/* ================= VISI & MISI ================= */}

      <section className="tentangkami-visimisi">

        {/* ===== TITLE ===== */}

        <div className="tentangkami-visimisi-title">

          <span className="tentangkami-visimisi-label">
            Visi & Misi
          </span>

          <h2>
            Komitmen Kami
            <br />
            <span>Mewujudkan Kesetaraan Gender</span>
          </h2>

          <p>
            Seluruh langkah Gender Equal berlandaskan visi yang
            jelas serta misi yang berorientasi pada edukasi,
            pemberdayaan, advokasi, dan kolaborasi demi
            terciptanya masyarakat yang inklusif, aman,
            serta bebas dari diskriminasi.
          </p>

        </div>

        {/* ===== CONTENT ===== */}

        <div className="tentangkami-visimisi-grid">

          {/* ================= VISI ================= */}

          <div className="tentangkami-visimisi-card">

            <div className="tentangkami-visimisi-icon pink">
              <FaEye />
            </div>

            <span className="tentangkami-visimisi-subtitle">
              Visi
            </span>

            <h3>
              Menjadi Platform Edukasi
              <br />
              Kesetaraan Gender Terdepan
            </h3>

            <p>
              Menjadi platform terpercaya yang mampu
              menginspirasi perubahan sosial menuju
              masyarakat Indonesia yang adil,
              setara, inklusif, serta menghargai
              setiap individu tanpa diskriminasi.
            </p>

          </div>

          {/* ================= MISI ================= */}

          <div className="tentangkami-visimisi-card">

            <div className="tentangkami-visimisi-icon blue">
              <FaBullseye />
            </div>

            <span className="tentangkami-visimisi-subtitle">
              Misi
            </span>

            <h3>
              Langkah Nyata
              <br />
              Menuju Perubahan
            </h3>

            <ul className="tentangkami-visimisi-list">

              <li>
                Menyediakan informasi dan edukasi
                yang mudah dipahami serta berbasis
                fakta mengenai kesetaraan gender.
              </li>

              <li>
                Menghadirkan ruang berbagi pengalaman
                yang aman, inklusif, dan suportif
                bagi seluruh masyarakat.
              </li>

              <li>
                Mendukung program pemberdayaan,
                pelatihan, mentorship, dan advokasi
                untuk meningkatkan kualitas hidup.
              </li>

              <li>
                Membangun kolaborasi dengan berbagai
                pihak guna menciptakan perubahan sosial
                yang berkelanjutan.
              </li>

            </ul>

          </div>

        </div>

      </section>

      {/* ================= DAMPAK ================= */}

      <section className="tentangkami-dampak">

        {/* ===== TITLE ===== */}

        <div className="tentangkami-dampak-title">

          <h2>
            Perubahan yang
            <br />
            <span>Ingin Kami Wujudkan</span>
          </h2>

          <p>
            Gender Equal hadir untuk memberikan dampak nyata melalui
            edukasi, pemberdayaan, advokasi, dan kolaborasi sehingga
            tercipta masyarakat yang lebih inklusif, adil, aman,
            serta menghargai setiap individu tanpa diskriminasi.
          </p>

        </div>

        {/* ===== GRID ===== */}

        <div className="tentangkami-dampak-grid">

          {/* CARD 1 */}

          <div className="tentangkami-dampak-card">

            <div className="tentangkami-dampak-icon pink">
              <FaHeart />
            </div>

            <h4>
              Edukasi Masyarakat
            </h4>

            <p>
              Meningkatkan pemahaman masyarakat mengenai
              pentingnya kesetaraan gender sebagai bagian
              dari hak asasi dan pembangunan berkelanjutan.
            </p>

          </div>

          {/* CARD 2 */}

          <div className="tentangkami-dampak-card">

            <div className="tentangkami-dampak-icon blue">
              <FaHandsHelping />
            </div>

            <h4>
              Mengurangi Diskriminasi
            </h4>

            <p>
              Mengurangi stereotip, stigma,
              dan berbagai bentuk diskriminasi
              berbasis gender di berbagai lingkungan.
            </p>

          </div>

          {/* CARD 3 */}

          <div className="tentangkami-dampak-card">

            <div className="tentangkami-dampak-icon pink">
              <FaLightbulb />
            </div>

            <h4>
              Budaya Empati
            </h4>
            
            <p>
              Menumbuhkan budaya saling menghargai,
              menghormati keberagaman,
              serta membangun empati dalam kehidupan sosial.
            </p>

          </div>

          {/* CARD 4 */}

          <div className="tentangkami-dampak-card">

            <div className="tentangkami-dampak-icon blue">
              <FaBullseye />
            </div>

            <h4>
              Lingkungan Inklusif
            </h4>

            <p>
              Mendukung terciptanya lingkungan
              yang aman, inklusif,
              setara, dan bebas dari diskriminasi
              bagi seluruh masyarakat.
            </p>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}
      <section className="tk-section-cta">
        <h2>Siap Ambil Bagian?</h2>

        <p>
          Perubahan dimulai dari langkah kecil.
          Bergabunglah dengan komunitas kami hari ini!
        </p>

        <a
          href="/gabung"
          className="tk-btn-action"
        >
          Daftar Sekarang
        </a>
      </section>

      {/* ================= FOOTER ================= */}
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
          <a href="/tentangkami">
            Tentang Kami
          </a>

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

export default TentangKami;