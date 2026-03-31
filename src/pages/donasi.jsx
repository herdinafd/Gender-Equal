import React from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios"; // === DITAMBAHKAN ===
import "./css/donasi.css";
import "./css/style.css";

// Data dummy donasi terkini & donatur besar
const donasiTerkini = [
  { nama: "Anonim", jumlah: "Rp50.000", waktu: "1 jam lalu" },
  { nama: "Budi S.", jumlah: "Rp100.000", waktu: "5 jam lalu" },
  { nama: "Team L.", jumlah: "Rp250.000", waktu: "1 hari lalu" },
  { nama: "Komunitas Peduli", jumlah: "Rp500.000", waktu: "2 hari lalu" },
];

const donaturKhusus = [
  { nama: "Yayasan XYZ", jumlah: "Rp50.000.000" },
  { nama: "PT Sejahtera", jumlah: "Rp100.000.000" },
  { nama: "Anonim", jumlah: "Rp5.000.000" },
];

const metodePembayaran = ["BCA", "Mandiri", "BNI", "BRI", "Gopay", "OVO", "Dana", "LinkAja", "Visa"];

// Komponen kartu donasi cepat
const KartuDonasi = ({ nominal, deskripsi, dipilih, onClick }) => (
  <div
    className={`kartu-donasi ${dipilih ? "aktif" : ""}`}
    onClick={onClick}
  >
    <h3>{nominal}</h3>
    <p>{deskripsi}</p>
  </div>
);

function Donasi() {
  const navigate = useNavigate();
  const [pilihan, setPilihan] = React.useState("Rp100.000");
  const [nominalKhusus, setNominalKhusus] = React.useState("");

  // === HANDLE DONASI (DITAMBAHKAN KONEKSI BACKEND) ===
  const handleDonasi = async () => {

    const nominalFinal = nominalKhusus
      ? `Rp${parseInt(nominalKhusus).toLocaleString('id-ID')}`
      : pilihan;

    try {

      // === AMBIL TOKEN LOGIN ===
      const token = localStorage.getItem("token");

      // === UBAH NOMINAL MENJADI ANGKA ===
      const amount = nominalKhusus
        ? parseInt(nominalKhusus)
        : parseInt(pilihan.replace(/[^\d]/g, ""));

      const message = "Donasi untuk program kesetaraan gender";

      // === KIRIM DONASI KE BACKEND ===
      await axios.post(
        "http://localhost:5000/api/donations",
        {
          amount,
          message
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      // === REDIRECT KE HALAMAN PEMBAYARAN ===
      navigate(`/pembayaran?nominal=${nominalFinal}`);

    } catch (error) {
      console.log(error);
      alert("Gagal mengirim donasi. Silakan coba lagi.");
    }
  };

  return (
    <>
      <div className="donasi-page">
        {/* ========== HEADER / NAVBAR ========== */}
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
                <a href="/program" className="dropdown-toggle nav-link">Program
                  <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon" />
                </a>
                <div className="dropdown-menu">
                  <a href="/testimoni" className="nav-link">Testimoni</a>
                  <a href="/laporan" className="nav-link">Laporan</a>
                  <a href="/donasi" className="nav-link active">Donasi</a>
                  <a href="/user" className="nav-link">User</a>
                </div>
              </div>
            </nav>
          </div>
        </header>
        
        {/* ========== HERO SECTION ========== */}
        <section className="hero-donasi">
            <img src="/assets/donasi.jpg" alt="Ilustrasi Donasi" className="hero-img" />
            <div className="overlay-hero">
                <h1>Wujudkan Kesetaraan, Beri Dampak Nyata!</h1>
                <p>Setiap rupiah Anda membantu menjalankan program pendidikan, advokasi kebijakan, dan dukungan untuk perempuan & anak yang membutuhkan.</p>
            </div>
        </section>

        {/* ===== Konten Utama ===== */}
        <main className="konten-donasi">
          {/* Kiri: Form Donasi */}
          <div className="kolom-kiri">
            <h2>Pilih Jumlah Donasi</h2>
            <div className="deretan-kartu">
              <KartuDonasi
                nominal="Rp50.000"
                deskripsi="Dukungan Edukasi Dasar"
                dipilih={pilihan === "Rp50.000"}
                onClick={() => setPilihan("Rp50.000")}
              />
              <KartuDonasi
                nominal="Rp100.000"
                deskripsi="Dukungan Advokasi"
                dipilih={pilihan === "Rp100.000"}
                onClick={() => setPilihan("Rp100.000")}
              />
              <KartuDonasi
                nominal="Rp250.000"
                deskripsi="Dukungan Program Penuh"
                dipilih={pilihan === "Rp250.000"}
                onClick={() => setPilihan("Rp250.000")}
              />
            </div>

            <div className="form-nominal">
              <label htmlFor="nominalKhusus">Atau masukkan nominal lain:</label>
              <input
                type="number"
                id="nominalKhusus"
                placeholder="Contoh: 50000"
                value={nominalKhusus}
                onChange={(e) => setNominalKhusus(e.target.value)}
              />
            </div>

            <div className="pilihan-program">
              <label>
                Donasi ini ditujukan untuk{" "}
                <select>
                  <option>Pendidikan & Literasi</option>
                  <option>Advokasi Kebijakan</option>
                  <option>Dukungan Korban</option>
                  <option>Program Umum</option>
                </select>
              </label>
            </div>

            <button onClick={handleDonasi} className="btn-donasi">
              Lanjutkan ke Pembayaran
            </button>

            <div className="jaminan">
              <p>💡 Donasi Anda akan dikelola secara <strong>transparan</strong> dan <strong>bertanggung jawab</strong> oleh Yayasan Kesetaraan Gender.</p>
            </div>
          </div>

          {/* Kanan: Statistik & Donatur */}
          <aside className="kolom-kanan">
            <div className="widget">
              <h3>Donasi Terkini</h3>
              <ul>
                {donasiTerkini.map((d, i) => (
                  <li key={i}>
                    <span className="nama">{d.nama}</span>
                    <span className="jumlah">{d.jumlah}</span>
                    <span className="waktu">{d.waktu}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="widget">
              <h3>Donatur Khusus</h3>
              <ul>
                {donaturKhusus.map((d, i) => (
                  <li key={i}>
                    <span className="nama">{d.nama}</span>
                    <span className="jumlah">{d.jumlah}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="widget metode">
              <h3>Metode Pembayaran</h3>
              <div className="logo-pembayaran">
                {metodePembayaran.map((m, i) => (
                  <span key={i} className="logo-metode">{m}</span>
                ))}
              </div>
            </div>
          </aside>
        </main>
      </div>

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
}

export default Donasi;