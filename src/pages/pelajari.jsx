import React from "react"; // Hapus { useState } karena tidak ada state lokal
import { edukasiData } from '../data/edukasiData';
import "./css/pelajari.css";
import "./css/style.css";

// Hapus komponen DetailModal dan logikanya

function Pelajari() {
    // Hapus logika state dan handler (activeSection, setActiveSection, toggleDetails)
    // Karena kita akan menggunakan navigasi (routing)

    // Logika yang tersisa hanya rendering JSX
    return ( 
        <>
            {/* -------------------- NAVBAR -------------------- */}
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
                            <a href="/program" className="dropdown-toggle nav-link">
                                Program
                                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon" />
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

            {/* -------------------- HERO SECTION -------------------- */}
            <section className="hero">
                <div className="hero-content">
                    <h1>Pelajari Tentang Gender Equality</h1>
                    <p>
                        Tahun 2025 adalah momentum penting untuk mendorong pemahaman dan aksi nyata terhadap
                        kesetaraan gender di Indonesia dan dunia.
                    </p>
                </div>
            </section>

            {/* -------------------- EDUKASI BOX CONTENT -------------------- */}
            <main className="edukasi-page-container">
                <section className="edukasi-box-contai                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      ner">
                    {edukasiData.map((data) => (
                        <div
                            key={data.id}
                            className="edukasi-box"
                            // Hapus onClick yang lama
                        >
                            <img
                                src={data.image}
                                alt={data.title}
                                className="edukasi-box-image"
                            />
                            {/* Tambahkan style untuk spasi (Perintah 1 sebelumnya) */}
                            <h3 className="edukasi-box-title" style={{ marginBottom: '10px' }}>{data.title}</h3>
                            <p className="edukasi-box-summary">{data.summary}</p>
                            
                            {/* UBAH ke navigasi halaman menggunakan <a> */}
                            <a 
                                // Ganti /readmore dengan path yang sesuai, tambahkan ID untuk detail
                                href={`/bacadetail?id=${data.id}`} 
                                className="edukasi-box-cta modal-trigger-btn" // Gunakan class CSS yang sama
                                style={{ 
                                    // Perintah 3: Warna pink dan tulisan putih (di CSS, tapi ditambahkan style inline untuk spasi)
                                    marginTop: 'auto', // Memastikan tombol di bawah
                                    textAlign: 'center', 
                                    textDecoration: 'none' // Tambahkan untuk <a> tag
                                }}
                            >
                                Baca Selengkapnya
                            </a>
                            
                            {/* Hapus Detail Content kondisional */}
                            
                        </div>
                    ))}
                </section>
            </main>

            {/* Hapus Render DetailModal */}

            {/* -------------------- FOOTER -------------------- */}
            <footer className="main-footer">
                <div className="socials-container">
                    <a href="#"><img src="/assets/icons-facebook.png" alt="Facebook" className="social-icon" /></a>
                    <a href="#"><img src="/assets/icons-instagram.png" alt="Instagram" className="social-icon" /></a>
                    <a href="#"><img src="/assets/icons-twitter.png" alt="Twitter" className="social-icon" /></a>
                    <a href="#"><img src="/assets/icons-youtube.png" alt="YouTube" className="social-icon" /></a>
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

export default Pelajari;