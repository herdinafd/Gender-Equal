import React, { useEffect, useState } from "react"; 
import "./css/dashboard.css"; 
import "./css/style.css"; 

function Dashboard() { 

  /* =========================
     STATE CONTENT (LENGKAP)
  ========================= */
  const [content, setContent] = useState({
    heroTitle: "",
    heroDesc: "",
    heroImage: "",

    highlightTitle: "",
    highlightImage: "",
    btn1: "",
    btn2: "",

    footer: {
      facebook: "",
      instagram: "",
      twitter: "",
      youtube: "",
      copyright: ""
    }
  });

  /* =========================
     AMBIL DATA DARI LOCALSTORAGE (FIXED)
  ========================= */
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("dashboardContent"));

    if (data) {
      setContent({
        heroTitle: data.heroTitle || "",
        heroDesc: data.heroDesc || "",
        heroImage: data.heroImage || "",

        highlightTitle: data.highlightTitle || "",
        highlightImage: data.highlightImage || "",
        btn1: data.btn1 || "",
        btn2: data.btn2 || "",

        footer: {
          facebook: data.footer?.facebook || "#",
          instagram: data.footer?.instagram || "#",
          twitter: data.footer?.twitter || "#",
          youtube: data.footer?.youtube || "#",
          copyright: data.footer?.copyright || "© 2025"
        }
      });
    }
  }, []);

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
        <a href="/dashboard" className="nav-link active">Beranda</a> 
        <a href="/tentangkami" className="nav-link">Tentang Kami</a> 
        <a href="/edukasi" className="nav-link">Edukasi</a> 
        <div className="dropdown"> 
          <a href="/program" className="dropdown-toggle nav-link"> Program 
            <img src="/assets/icons-expand-arrow.png" class="nav-icon" alt="Expand Icon" /> 
          </a> 
          <div className="dropdown-menu"> 
            <a href="/testimoni" className="nav-link">Testimoni</a> 
            <a href="/laporan" className="nav-link">Laporan</a> 
            <a href="/donasi" className="nav-link">Donasi</a>
            <a href="/user" className="nav-link">User</a>
          </div> 
        </div> 
        <a href="/register" className="register-btn bold">Register</a> 
      </nav> 
    </div> 
  </header> 
  
  {/* ========== HERO SECTION ========== */} 
  <section className="hero-section"> 
    <div className="hero-content"> 
      <div className="text-content"> 

        <h2>{content.heroTitle}</h2> 
        <p>{content.heroDesc}</p> 

        <a href="/readmore" className="read-more-btn"> READ MORE → </a> 
      </div> 

      <div className="hero-img-container"> 
        <img src={content.heroImage} alt="" className="hero-illustration" /> 
      </div> 

    </div> 
  </section> 
    
  {/* ========== HIGHLIGHT SECTION ========== */} 
  <section className="highlight-section"> 
    <div className="highlight-content"> 
      <div className="highlight-img-container"> 
        <img src={content.highlightImage} alt="" className="highlight-illustration" /> 
      </div> 
      <div className="highlight-text-container"> 

        <h3 className="highlight-title">
          {content.highlightTitle}
        </h3> 

        <div className="button-group-highlight"> 

          <a href="/pelajari" className="btn-action"> 
            <img src="/assets/icons-teaching.png" className="btn-icon" alt="" /> 
            {content.btn1}
          </a> 

          <a href="/gabung" className="btn-action"> 
            <img src="/assets/icons-handshake-heart.png" className="btn-icon" alt="" /> 
            {content.btn2}
          </a> 

        </div> 
      </div> 
    </div> 
  </section> 
  
  {/* ========== FOOTER SECTION ========== */} 
  <footer className="main-footer"> 
    <div className="socials-container"> 

      <a href={content.footer.facebook}>
        <img src="/assets/icons-facebook.png" alt="" className="social-icon" />
      </a> 

      <a href={content.footer.instagram}>
        <img src="/assets/icons-instagram.png" alt="" className="social-icon" />
      </a> 

      <a href={content.footer.twitter}>
        <img src="/assets/icons-twitter.png" alt="" className="social-icon" />
      </a> 

      <a href={content.footer.youtube}>
        <img src="/assets/icons-youtube.png" alt="" className="social-icon" />
      </a> 

    </div> 

    <div className="footer-links-container"> 
      <a href="/tentangkami">Tentang Kami</a> 
      <a href="#">FAQ</a> 
      <a href="#">Hubungi Kami</a> 
    </div> 
    
    <p className="copyright-text">
      {content.footer.copyright}
    </p> 

  </footer> 
  </> 

); 

} 

export default Dashboard;