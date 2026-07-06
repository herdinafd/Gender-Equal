import React, { useEffect, useState } from "react";
import axios from "axios";
import "./css/edukasiPolitik.css";
import "./css/style.css";
import "./css/edukasi.css";

export default function EdukasiPolitik() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/edukasi-detail/4")
      .then((res) => setData(res.data))
      .catch(() => {
        setData({
          title: "Partisipasi Politik & Kepemimpinan",
          pengertian:
            "Partisipasi politik adalah keterlibatan masyarakat dalam proses pemerintahan.",
          fakta: "Representasi perempuan masih di bawah target ideal.",
          stats: [
            { label: "Parlemen Indonesia", value: 21 },
            { label: "Target Ideal", value: 30 }
          ]
        });
      });
  }, []);

  // ✅ FIX ANIMASI REACT (WAJIB)
  useEffect(() => {
    if (!data) return;

    const elements = document.querySelectorAll(".fade-in");

    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("show");
      }, index * 150);
    });
  }, [data]);

  if (!data) return <div className="loading">Loading...</div>;

  return (
    <>
      {/* NAVBAR */}
      <header className="main-header">
        <div className="logo">
          <img src="/assets/logo-gambar.png" className="logo-img" alt="logo" />
          <img src="/assets/logo-nama.png" className="logo-text" alt="logo text" />
        </div>

        <div className="nav-wrapper">
          <nav>
            <a href="/dashboard" className="nav-link">Beranda</a>
            <a href="/tentangkami" className="nav-link">Tentang Kami</a>
            <a href="/edukasi" className="nav-link active">Edukasi</a>

            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link">
                Program
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="expand" />
              </a>
              <div className="dropdown-menu">
                <a href="/testimoni">Testimoni</a>
                <a href="/laporan">Laporan</a>
                <a href="/donasi">Donasi</a>
                <a href="/user">User</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* MAIN */}
      <div className="politik-container">

        {/* HERO */}
        <section className="hero fade-in">
          <h1>🏛️ {data.title}</h1>
          <p>Perempuan berhak memimpin dan menentukan masa depan bangsa</p>
        </section>

        {/* CHART (simple progress) */}
        <section className="section fade-in">
          <h2 className="section-title">📊 Statistik Representasi</h2>

          <div className="stats-grid">
            {data.stats.map((item, i) => (
              <div className="progress-card" key={i}>
                <p className="label">{item.label}</p>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.value}%` }}
                  >
                    {item.value}%
                  </div>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* PENGERTIAN */}
        <section className="section fade-in">
          <h2 className="section-title">📘 Pengertian</h2>
          <p className="section-text">{data.pengertian}</p>
        </section>

        {/* MASALAH */}
        <section className="section highlight fade-in">
          <h2 className="section-title">⚠️ Tantangan</h2>
          <ul className="list">
            <li>Minim perempuan di politik</li>
            <li>Stereotip gender</li>
            <li>Akses pendidikan rendah</li>
          </ul>
        </section>

        {/* TOKOH */}
        <section className="section fade-in">
          <h2 className="section-title">🌟 Tokoh Perempuan</h2>

          <div className="card-container">
            <div className="card">
              <img src="/assets/megawati.jpg" alt="Megawati" />
              <h3>Megawati</h3>
            </div>

            <div className="card">
              <img src="/assets/sri-mulyani.jpg" alt="Sri Mulyani" />
              <h3>Sri Mulyani</h3>
            </div>

            <div className="card">
              <img src="/assets/risma.jpg" alt="Risma" />
              <h3>Risma</h3>
            </div>
          </div>
        </section>

        {/* VIDEO */}
        <section className="section fade-in">
          <h2 className="section-title">🎥 Edukasi</h2>
          <div className="video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/kZlXWp6vFdE"
              title="Video edukasi"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* CTA */}
        <section className="cta fade-in">
          <h2>Dukung Kepemimpinan Setara</h2>
          <button>✨ Dukung Sekarang</button>
        </section>

      </div>

      {/* FOOTER */}
      <footer className="main-footer">
        <div className="socials-container">
          <img src="/assets/icons-facebook.png" className="social-icon" alt="fb" />
          <img src="/assets/icons-instagram.png" className="social-icon" alt="ig" />
          <img src="/assets/icons-twitter.png" className="social-icon" alt="tw" />
          <img src="/assets/icons-youtube.png" className="social-icon" alt="yt" />
        </div>

        <div className="footer-links-container">
          <a href="/tentangkami">Tentang Kami</a>
          <a href="#">FAQ</a>
          <a href="#">Hubungi Kami</a>
        </div>

        <p>&copy; 2025 GenderEqual</p>
      </footer>
    </>
  );
}