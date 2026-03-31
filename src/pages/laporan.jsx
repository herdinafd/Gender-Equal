import React, { useEffect, useState } from 'react';
import { FaFilePdf, FaDownload } from 'react-icons/fa';
import axios from "axios"; // ✅ TAMBAHAN
import "./css/laporan.css";
import "./css/style.css";

const LaporanItem = ({ title, date, link }) => (
  <div className="laporan-item">
    <FaFilePdf className="laporan-icon" />
    <div className="laporan-details">
      <span className="laporan-title">{title}</span>
      <span className="laporan-date">Tanggal Publikasi: {date}</span>
    </div>
    <a href={link} target="_blank" rel="noopener noreferrer" className="download-button">
      <FaDownload /> Unduh
    </a>
  </div>
);

const Laporan = () => {

  // ✅ STATE UNTUK DATA DONASI DARI BACKEND
  const [donations, setDonations] = useState([]);

  // ✅ AMBIL DATA DONASI DARI API
  useEffect(() => {
    axios.get("http://localhost:5000/api/donations")
      .then(res => {
        setDonations(res.data);
      })
      .catch(err => {
        console.log("Gagal mengambil data donasi:", err);
      });
  }, []);

  const laporanData = [
    { title: "Laporan Tahunan Dampak Kesetaraan 2024", date: "15 Januari 2025", link: "/laporan/dampak-2024.pdf" },
    { title: "Analisis Kesenjangan Upah Gender 2023", date: "20 Mei 2024", link: "/laporan/kesenjangan-upah.pdf" },
    { title: "Panduan Advokasi Kebijakan Inklusif", date: "01 Oktober 2024", link: "/laporan/panduan-advokasi.pdf" },
  ];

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
            <a href="/dashboard" className="nav-link">Beranda</a> 
            <a href="/tentangkami" className="nav-link">Tentang Kami</a> 
            <a href="/edukasi" className="nav-link">Edukasi</a> 
            <div className="dropdown"> 
              <a href="/program" className="dropdown-toggle nav-link"> Program 
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon" /> 
              </a> 
              <div className="dropdown-menu"> 
                <a href="/testimoni" className="nav-link">Testimoni</a> 
                <a href="/laporan" className="nav-link active">Laporan</a> 
                <a href="/donasi" className="nav-link">Donasi</a>
                <a href="/user" className="nav-link">User</a>
              </div> 
            </div> 
          </nav> 
        </div> 
      </header> 

      {/* ========== LAPORAN SECTION ========== */}
      <section className="laporan-page">
        <h1 className="page-title">Dokumen & Laporan</h1>
        <p className="page-subtitle">Transparansi dan hasil kerja kami.</p>

        <div className="laporan-list">

          {/* ✅ DATA DARI BACKEND */}
          {donations.length > 0 && donations.map((donasi, index) => (
            <LaporanItem
              key={index}
              title={`Donasi sebesar Rp${donasi.amount}`}
              date={new Date(donasi.created_at).toLocaleDateString("id-ID")}
              link="#"
            />
          ))}

          {/* ✅ DATA DUMMY (JIKA BACKEND BELUM ADA) */}
          {donations.length === 0 &&
            laporanData.map((laporan, index) => (
              <LaporanItem key={index} {...laporan} />
            ))
          }

        </div>
      </section>

      {/* ========== FOOTER SECTION ========== */} 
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

export default Laporan;