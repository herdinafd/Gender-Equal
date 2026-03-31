import React from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaBullseye, FaHeart, FaHandsHelping, FaLightbulb } from "react-icons/fa";
import "./css/tentangkami.css";
import "./css/style.css";

const TentangKami = () => {
  const navigate = useNavigate(); // ✅ Hook di level atas

  const handleDaftarClick = () => {
    navigate("/gabung"); // ✅ Arahkan ke halaman gabung
  };

  const coreValues = [
    { icon: FaHeart, title: "Inklusivitas", description: "Merangkul setiap identitas dan latar belakang tanpa kecuali." },
    { icon: FaHandsHelping, title: "Keberanian", description: "Berani menyuarakan keadilan dan melawan diskriminasi." },
    { icon: FaLightbulb, title: "Edukasi", description: "Menyebarkan pengetahuan sebagai kunci perubahan berkelanjutan." },
  ];

  const teamMembers = [
    { name: "A. Wibowo", role: "Pendiri & Direktur", avatar: "avatar-pria.png" },
    { name: "S. Dewi", role: "Kepala Program", avatar: "avatar-wanita.png" },
    { name: "M. Nanda", role: "Koordinator Komunitas", avatar: "avatar-lain.png" },
  ];

  return (
    <>
      {/* ========== NAVBAR (dari versi lama) ========== */}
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
            <a href="/dashboard" className="nav-link">Beranda</a>
            <a href="/tentangkami" className="nav-link active">Tentang Kami</a>
            <a href="/edukasi" className="nav-link">Edukasi</a>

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
                <a href="/testimoni" className="nav-link">Testimoni</a>
                <a href="/laporan" className="nav-link">Laporan</a>
                <a href="/donasi" className="nav-link">Donasi</a> 
                <a href="/user" className="nav-link">User</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* ========== SECTION: PROLOG ========== */}
      <div className="tentang-kami-page">
        <section className="section-prolog">
          <h1 className="page-main-title">TENTANG KAMI</h1>
          <div className="prolog-content">
            <div className="prolog-illustration">
              <img
                src="/assets/gender-equality-3.png"
                alt="Ilustrasi Kesetaraan Gender"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
            <div className="prolog-text">
              <p>
                <b>GENDER EQUAL</b> adalah platform yang berkomitmen mendorong
                kesetaraan gender di berbagai aspek kehidupan. Website ini menjadi
                ruang edukatif, inspiratif, dan suportif bagi siapa pun yang ingin
                memahami dan mendukung kesetaraan antar semua identitas gender.
              </p>
              <p>
                Kami percaya kesetaraan gender adalah isu kemanusiaan. Melalui
                informasi, cerita inspiratif, dan ruang dialog inklusif, kami
                bertujuan menghapus stigma dan memperkuat penghormatan terhadap
                hak dan potensi setiap individu. 
                <b>Bersama, kita wujudkan dunia yang adil dan setara.</b>
              </p>
            </div>
          </div>
        </section>
      </div>

        {/* ========== SECTION: VISI & MISI ========== */}
        <section className="section-vision-mission">
          <div className="vm-card vision">
            <FaEye className="vm-icon" />
            <h2>Visi</h2>
            <p>
              Menjadi platform terdepan yang menginspirasi perubahan sosial menuju
              masyarakat Indonesia yang sepenuhnya setara dan inklusif bagi semua gender.
            </p>
          </div>
          <div className="vm-card mission">
            <FaBullseye className="vm-icon" />
            <h2>Misi</h2>
            <ol>
              <li>Menyediakan sumber daya edukasi yang mudah diakses dan faktual.</li>
              <li>Memfasilitasi ruang berbagi cerita dan pengalaman secara aman.</li>
              <li>Mendukung advokasi kebijakan publik yang pro-kesetaraan.</li>
            </ol>
          </div>
        </section>

        {/* ========== SECTION: CALL TO ACTION ========== */}
        <section className="section-cta">
          <h2>Siap Ambil Bagian?</h2>
          <p>
            Perubahan dimulai dari langkah kecil. Bergabunglah dengan komunitas kami hari ini!
          </p>

        {/* Tombol seperti di dashboard */}
        <a href="/gabung" className="btn-action">
          Daftar Sekarang
        </a>
        </section>

      {/* ========== FOOTER (dari versi lama, disatukan agar konsisten) ========== */}
      <footer className="main-footer">
        <div className="socials-container">
          <a href="#">
            <img src="/assets/icons-facebook.png" alt="Facebook" className="social-icon" />
          </a>
          <a href="#">
            <img src="/assets/icons-instagram.png" alt="Instagram" className="social-icon" />
          </a>
          <a href="#">
            <img src="/assets/icons-twitter.png" alt="Twitter" className="social-icon" />
          </a>
          <a href="#">
            <img src="/assets/icons-youtube.png" alt="YouTube" className="social-icon" />
          </a>
        </div>

        <div className="footer-links-container">
          <a href="/tentangkami">Tentang Kami</a>
          <a href="#">FAQ</a>
          <a href="#">Hubungi Kami</a>
        </div>

        <p className="copyright-text">&copy; 2025 GenderEqual</p>
      </footer>
    </>
  );
};

export default TentangKami;