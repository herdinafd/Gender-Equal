import React from "react";
import "./css/gabung.css";
import "./css/style.css";

function Gabung() {
  // Fungsi polling otomatis untuk mengisi textarea
  const isiTextarea = (event) => {
    const alasanValue = event.target.value;
    const textarea = document.getElementById("alasan");
    if (textarea) textarea.value = alasanValue;
  };

  return (
    <>
      {/* ========== HEADER / NAVBAR ========== */}
      <header className="main-header">
        <div className="logo">
          <img src="/assets/logo-gambar.png" alt="Logo Icon" className="logo-img" />
          <img src="/assets/logo-nama.png" alt="Logo Nama" className="logo-text"/>
        </div>
        <div className="nav-wrapper">
          <nav>
            <a href="/dashboard" className="nav-link">Beranda</a>
            <a href="/tentangkami" className="nav-link">Tentang Kami</a>
            <a href="/edukasi" className="nav-link">Edukasi</a>
            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link">Program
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

      {/* ========== MAIN CONTENT ========== */}
      <main className="gabung-komunitas-container">
        <h1>Gabung Komunitas Gender Equal</h1>
        <p>
          Bersama, kita bisa menciptakan perubahan nyata. Komunitas ini adalah
          ruang inklusif untuk belajar, berbagi, dan berkontribusi dalam
          mendorong kesetaraan gender.
        </p>

        <section className="manfaat-section">
          <h2>Kenapa Bergabung?</h2>
          <ul>
            <li>💡 Akses ke webinar dan pelatihan eksklusif</li>
            <li>🌍 Jaringan relawan dan aktivis dari seluruh Indonesia</li>
            <li>🎤 Kesempatan membagikan kisah dan terlibat dalam aksi nyata</li>
          </ul>
        </section>

        <section className="form-section">
          <h2>Daftarkan Dirimu</h2>

          <form action="/terimakasih" method="get">
            <input
              type="text"
              placeholder="Nama Lengkap"
              name="nama"
              required
            />
            <input
              type="email"
              placeholder="Email Aktif"
              name="email"
              required
            />

            {/* Polling Cepat */}
            <label htmlFor="alasan-poll">Pilih alasan bergabung:</label>
            <select id="alasan-poll" onChange={isiTextarea}>
              <option value="">-- Pilih salah satu --</option>
              <option value="Saya ingin belajar lebih banyak tentang kesetaraan gender.">
                Belajar tentang kesetaraan gender
              </option>
              <option value="Saya ingin terlibat dalam komunitas yang positif.">
                Terlibat di komunitas positif
              </option>
              <option value="Saya ingin membagikan pengalaman pribadi saya.">
                Membagikan pengalaman pribadi
              </option>
              <option value="Saya ingin berkontribusi dalam kegiatan sosial.">
                Berpartisipasi dalam kegiatan sosial
              </option>
            </select>

            <textarea
              id="alasan"
              name="alasan"
              placeholder="Mengapa kamu ingin bergabung?"
              rows="4"
              required
            ></textarea>

            <button type="submit">Gabung Sekarang</button>
          </form>
        </section>
      </main>

      {/* ========== FOOTER SECTION ========== */}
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

export default Gabung;