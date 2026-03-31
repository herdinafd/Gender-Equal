import React from "react";
import "./css/program.css";
import "./css/style.css";

function Program() {
  const programsData = [
    {
      title: "Pelatihan Kepemimpinan Wanita",
      description:
        "Mengembangkan potensi kepemimpinan dan keterampilan manajerial bagi perempuan di berbagai sektor.",
    },
    {
      title: "Edukasi Kesetaraan di Sekolah",
      description:
        "Program untuk menanamkan nilai-nilai kesetaraan gender sejak dini di lingkungan pendidikan.",
    },
    {
      title: "Advokasi Anti-Diskriminasi",
      description:
        "Mendukung korban diskriminasi dan mengadvokasi kebijakan yang pro-kesetaraan gender.",
    },
    {
      title: "Mentorship Karir Inklusif",
      description:
        "Menghubungkan mentor profesional dengan individu dari berbagai latar belakang gender.",
    },
  ];

  // === Komponen Card Program (juga di luar return) ===
  const ProgramCard = ({ title, description }) => (
    <div className="program-card">
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <button
          className="card-button"
          onClick={() => alert(`Melihat detail: ${title}`)}
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* ========== NAVBAR ========== */}
      <header className="main-header">
        <div className="logo">
          <img src="/assets/logo-gambar.png" alt="Logo Icon" className="logo-img"/>
          <img src="/assets/logo-nama.png" alt="Logo Nama"className="logo-text"/>
        </div>
        <div className="nav-wrapper">
          <nav>
            <a href="/dashboard" className="nav-link">Beranda</a>
            <a href="/tentangkami" className="nav-link">Tentang Kami</a>
            <a href="/edukasi" className="nav-link">Edukasi</a>
            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link active">Program
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon"/>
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

      {/* ========== HALAMAN PROGRAM ========== */}
      <main className="program-page">
        <header className="program-header">
          <h1 className="page-title">Program Unggulan Kami</h1>
          <p className="page-subtitle">
            Aksi nyata untuk mewujudkan dunia yang setara.
          </p>
        </header>

        <section className="program-grid">
          {programsData.map((program, index) => (
            <ProgramCard
              key={index}
              title={program.title}
              description={program.description}
            />
          ))}
        </section>
      </main>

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

        <p className="copyright-text">&copy; 2025 GenderEqual</p>
      </footer>
    </>
  );
}

export default Program;