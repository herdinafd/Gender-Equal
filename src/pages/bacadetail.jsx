import React, { useEffect, useState } from "react";
import { edukasiData } from '../data/edukasiData'; // Import data yang sama
import "./css/pelajari.css"; // Menggunakan CSS yang sama untuk styling umum
import "./css/style.css"; // CSS Global

// Fungsi untuk mendapatkan query parameter dari URL
const useQuery = () => {
    // Mendapatkan bagian query dari URL (misalnya: ?id=A)
    return new URLSearchParams(window.location.search);
};

function Readmore() {
    const query = useQuery();
    const dataId = query.get('id'); // Mengambil nilai dari parameter 'id'
    
    const [edukasiDetail, setEdukasiDetail] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Logika untuk mencari data berdasarkan ID
        if (dataId) {
            const selectedData = edukasiData.find(data => data.id === dataId);
            setEdukasiDetail(selectedData);
        }
        setLoading(false);
    }, [dataId]); // Akan dijalankan saat komponen dimuat atau dataId berubah

    // Tampilkan loading/error state
    if (loading) {
        return <p className="loading-text">Memuat detail...</p>;
    }

    if (!edukasiDetail) {
        return (
            <div className="error-container">
                <h1 className="error-title">404 - Data Tidak Ditemukan</h1>
                <p>Silakan kembali ke halaman edukasi untuk memilih topik yang valid.</p>
                <a href="/edukasi" className="back-link">←</a>
            </div>
        );
    }

    // Render detail lengkap
    return (
        <>
            {/* -------------------- NAVBAR (Disalin dari Pelajari.jsx) -------------------- */}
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

            {/* -------------------- DETAIL CONTENT -------------------- */}
            <main className="detail-page-container">
                <div className="detail-content-wrapper">
                    <a href="/pelajari" className="back-button">←</a>
                    
                    <img 
                        src={edukasiDetail.image} 
                        alt={edukasiDetail.title} 
                        className="detail-main-image"
                    />

                    <h1 className="detail-page-title">{edukasiDetail.title}</h1>
                    <p className="detail-page-summary">{edukasiDetail.summary}</p>
                    
                    <div className="full-details-section">
                        {edukasiDetail.details.map((detail, index) => (
                            <div key={index} className="detail-item">
                                <h2 className="detail-subtitle">{detail.subtitle}</h2>
                                <p className="detail-text">{detail.content}</p>
                            </div> 
                        ))}
                    </div>
                </div>
            </main>
            
            {/* -------------------- FOOTER (Disalin dari Pelajari.jsx) -------------------- */}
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

export default Readmore;