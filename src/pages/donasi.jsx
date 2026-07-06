import React, {useState} from "react";

import { Link, useNavigate} from "react-router-dom";
import axios from "axios";

import {
  FaHeart,
  FaArrowRight,
} from "react-icons/fa";
import "./css/style.css";
import "./css/donasi.css";

const Donasi = () => {

  const [nominal, setNominal] = useState(50000);
  const [program, setProgram] = useState("Pendidikan & Literasi");
  const [metode, setMetode] = useState("BCA");
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState("");
  const [anonim, setAnonim] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handlePayment = async () => {

    if (!nama) {
      alert("Nama belum diisi.");
      return;
    }

    if (!token) {
      alert("Silakan login terlebih dahulu.");
      navigate("/login");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/donations",
        {
          amount: nominal,
          payment_method: metode,
          program: program,
          name: nama,
          email: email,
          message: pesan,
          anonymous: anonim,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(res.data);

      navigate(`/konfirmasiDonasi/${res.data.donationId}`);

    } catch (err) {

      console.error(err);

      console.log(err.response);

      console.log(err.response?.data);

      alert(
        err.response?.data?.message || "Gagal membuat donasi"
      );

    }

  };

  return (
    <div className="donasi-page">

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
              <a href="/program" className="dropdown-toggle nav-link">Program
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon"/>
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

      {/* ================= HERO ================= */}

      <section className="donasi-hero">

        <div className="donasi-hero-left">

          <span className="donasi-hero-label">
            💖 Bersama Ciptakan Perubahan
          </span>

          <h1>
            Wujudkan
            <br />
            <span>Kesetaraan, Beri Dampak Nyata!</span>
          </h1>

          <p>
            Setiap donasi yang Anda berikan membantu
            mendukung program pendidikan, pemberdayaan
            perempuan, advokasi kebijakan, serta
            perlindungan bagi perempuan dan anak agar
            memperoleh kesempatan yang setara.
          </p>

          <div className="donasi-hero-update">

            <div className="donasi-update-icon">
              <FaHeart />
            </div>

            <div>
              <small>Donasi Terkumpul</small>
              <h4>500+ Donatur Berpartisipasi</h4>
            </div>

          </div>

          <div className="donasi-hero-buttons">

            <Link
              to="/donasi-form"
              className="donasi-btn-primary"
            >
              <FaHeart />
              Donasi Sekarang
              <FaArrowRight />
            </Link>

            <Link
              to="/laporan"
              className="donasi-btn-secondary"
            >
              Lihat Laporan
            </Link>

          </div>

        </div>

        <div className="donasi-hero-right">

          <img
            src="/assets/hero-donasi.png"
            alt="Donasi Gender Equal"
          />

        </div>

      </section>

      {/* ================= DONATION SECTION ================= */}

      <section className="donasi-section">

        <div className="donasi-container">

          {/* ================= LEFT ================= */}

          <div className="donasi-left">


            {/* ===== PILIH NOMINAL ===== */}

            <div className="donasi-card">

              <div className="donasi-card-title">

                <div className="donasi-number">
                  1
                </div>
                <h3>Pilih Nominal Donasi</h3>

              </div>

              <div className="donasi-nominal-grid">
                <button
                className={`donasi-nominal-btn ${
                nominal === 25000 ? "donasi-active" : ""
                }`}
                onClick={() => setNominal(25000)}
                >
                Rp25.000
                </button>

                <button
                className={`donasi-nominal-btn ${
                nominal === 50000 ? "donasi-active" : ""
                }`}
                onClick={() => setNominal(50000)}
                >
                Rp50.000
                </button>

                <button
                className={`donasi-nominal-btn ${
                nominal === 100000 ? "donasi-active" : ""
                }`}
                onClick={() => setNominal(100000)}
                >
                Rp100.000
                </button>

                <button
                className={`donasi-nominal-btn ${
                nominal === 250000 ? "donasi-active" : ""
                }`}
                onClick={() => setNominal(250000)}
                >
                Rp250.000
                </button>

                <button
                className={`donasi-nominal-btn ${
                nominal === 500000 ? "donasi-active" : ""
                }`}
                onClick={() => setNominal(500000)}
                >
                Rp500.000
                </button>

                <button
                className={`donasi-nominal-btn ${
                nominal === 1000000 ? "donasi-active" : ""
                }`}
                onClick={() => setNominal(1000000)}
                >
                Rp1.000.000
                </button>

              </div>

              <div className="donasi-input-box">
                <label>
                  Atau masukkan nominal lain
                </label>

                <div className="donasi-input-wrapper">
                  <input
                  type="number"
                  value={nominal}
                  onChange={(e)=>setNominal(Number(e.target.value))}
                  placeholder="Masukkan nominal"
                  />
                  <span>Rp</span>
                </div>
              </div>
            </div>

            {/* ================= PILIH PROGRAM ================= */}

            <div className="donasi-card">

              <div className="donasi-card-title">

                <div className="donasi-number">
                  2
                </div>

                <h3>Donasi Ditujukan Untuk</h3>

              </div>

              <div className="donasi-program-list">
                <label className="donasi-program-item">
                  <input
                  type="radio"
                  name="program"
                  checked={program==="Pendidikan & Literasi"}
                  onChange={()=>setProgram("Pendidikan & Literasi")}
                  />

                  <div className="donasi-program-content">
                    <h4>Pendidikan & Literasi</h4>
                    <p>
                      Mendukung akses pendidikan yang setara
                      melalui pelatihan, workshop, seminar,
                      dan penyediaan materi edukasi.
                    </p>
                  </div>
                </label>

                <label className="donasi-program-item">
                  <input
                  type="radio"
                  name="program"
                  checked={program==="Advokasi & Kebijakan"}
                  onChange={()=>setProgram("Advokasi & Kebijakan")}
                  />

                  <div className="donasi-program-content">
                    <h4>Advokasi & Kebijakan</h4>
                    <p>
                      Mendukung kegiatan advokasi kebijakan,
                      bantuan hukum, dan kampanye kesetaraan
                      gender di berbagai daerah.
                    </p>
                  </div>
                </label>

                <label className="donasi-program-item">
                  <input
                  type="radio"
                  name="program"
                  checked={program==="Pemberdayaan Ekonomi"}
                  onChange={()=>setProgram("Pemberdayaan Ekonomi")}
                  />

                  <div className="donasi-program-content">
                    <h4>Pemberdayaan Ekonomi</h4>
                    <p>
                      Membantu perempuan memperoleh pelatihan
                      kewirausahaan, peningkatan keterampilan,
                      serta akses ekonomi yang inklusif.
                    </p>
                  </div>
                </label>

                <label className="donasi-program-item">
                    <input
                    type="radio"
                    name="program"
                    checked={program==="Perlindungan Perempuan & Anak"}
                    onChange={()=>setProgram("Perlindungan Perempuan & Anak")}
                    />

                  <div className="donasi-program-content">
                    <h4>Perlindungan Perempuan & Anak</h4>
                    <p>
                      Mendukung layanan pendampingan,
                      perlindungan korban kekerasan,
                      dan penyediaan ruang aman.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* ================= DATA DONATUR ================= */}

            <div className="donasi-card">

              <div className="donasi-card-title">

                <div className="donasi-number">
                  3
                </div>

                <h3>Data Donatur</h3>

              </div>

              <form className="donasi-form">
                <div className="donasi-form-group">
                  <label>
                    Nama Lengkap
                  </label>

                  <input
                  type="text"
                  value={nama}
                  onChange={(e)=>setNama(e.target.value)}
                  placeholder="Masukkan nama"
                  />
                </div>

                <div className="donasi-form-group">
                  <label>
                    Email
                  </label>

                  <input
                  type="text"
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  placeholder="Masukkan Email"
                  />
                </div>

                <div className="donasi-form-group">
                  <label>
                    Pesan (Opsional)
                  </label>

                  <textarea
                    rows="4"
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                    placeholder="Tulis pesan atau dukungan Anda..."
                  ></textarea>
                </div>

                <label className="donasi-checkbox">
                <input
                type="checkbox"
                checked={anonim}
                onChange={()=>setAnonim(!anonim)}
                />

                  <span>
                    Donasi sebagai Anonim
                  </span>
                </label>

              </form>
            </div>

            {/* ================= METODE PEMBAYARAN ================= */}

            <div className="donasi-card">

              <div className="donasi-card-title">

                <div className="donasi-number">
                  4
                </div>

                <h3>Pilih Metode Pembayaran</h3>

              </div>

              {/* Transfer Bank */}

              <div className="donasi-payment-section">
                <h4>Transfer Bank</h4>

                <div className="donasi-payment-grid">
                  <button
                  className={`donasi-payment-item ${
                  metode==="BCA" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("BCA")}
                  >
                  BCA
                  </button>

                  <button
                  className={`donasi-payment-item ${
                  metode==="Mandiri" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("Mandiri")}
                  >
                  Mandiri
                  </button>

                  <button
                  className={`donasi-payment-item ${
                  metode==="BNI" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("BNI")}
                  >
                  BNI
                  </button>

                  <button
                  className={`donasi-payment-item ${
                  metode==="BRI" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("BRI")}
                  >
                  BRI
                  </button>
                </div>
              </div>

              {/* E-Wallet */}

              <div className="donasi-payment-section">

                <h4>E-Wallet</h4>

                <div className="donasi-payment-grid">
                  <button
                  className={`donasi-payment-item ${
                  metode==="GoPay" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("GoPay")}
                  >
                  GoPay
                  </button>

                  <button
                  className={`donasi-payment-item ${
                  metode==="OVO" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("OVO")}
                  >
                  OVO
                  </button>

                  <button
                  className={`donasi-payment-item ${
                  metode==="DANA" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("DANA")}
                  >
                  DANA
                  </button>

                  <button
                  className={`donasi-payment-item ${
                  metode==="LinkAja" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("LinkAja")}
                  >
                  LinkAja
                  </button>

                </div>
              </div>

              {/* QRIS */}

              <div className="donasi-payment-section">

                <h4>Lainnya</h4>

                <div className="donasi-payment-grid">
                  <button
                  className={`donasi-payment-item ${
                  metode==="QRIS" ? "donasi-active" : ""
                  }`}
                  onClick={()=>setMetode("QRIS")}
                  >
                  QRIS
                  </button>
                </div>
              </div>

              <div className="donasi-payment-info">
                🛡️ Donasi Anda aman dan terlindungi.
                <br />
                Kami tidak menyimpan data pembayaran Anda.
              </div>

            </div>
          </div>

          {/* ================= RIGHT ================= */}

          <div className="donasi-right">

            {/* ================= RINGKASAN DONASI ================= */}

            <div className="donasi-summary-card">
              
              <div className="donasi-summary-title">

                <div className="donasi-summary-icon">
                  📋
                </div>

                <h3>Ringkasan Donasi</h3>

              </div>

              <div className="donasi-summary-body">

                <div className="donasi-summary-row">
                  <span>Donatur</span>
                  <strong>
                  {anonim ? "Anonim" : nama || "-"}
                  </strong>
                </div>

                <div className="donasi-summary-row">
                  <span>Nominal</span>
                  <strong>
                  {nominal.toLocaleString("id-ID",{
                  style:"currency",
                  currency:"IDR"
                  })}
                  </strong>
                </div>

                <div className="donasi-summary-row">
                  <span>Program</span>
                  <strong>{program}</strong>
                </div>

                <div className="donasi-summary-row">
                  <span>Metode</span>
                  <strong>{metode}</strong>
                </div>

                <hr/>

                <div className="donasi-summary-total">
                  <span>Total</span>
                  <h2>
                  {nominal.toLocaleString("id-ID",{
                  style:"currency",
                  currency:"IDR"
                  })}
                  </h2>
                </div>

                <button
                  className="donasi-payment-btn"
                  onClick={handlePayment}
                >
                  Lanjutkan Pembayaran
                </button>

                <div className="donasi-summary-info">
                  🛡️ Transaksi aman dan terpercaya
                </div>

              </div>

            </div>

            {/* ================= DONASI TERBARU ================= */}

            <div className="donasi-card donasi-latest-card">

              <div className="donasi-card-title">

                <div className="donasi-blue-icon">
                  🕒
                </div>

                <h3>Donasi Terbaru</h3>

              </div>

              <div className="donasi-latest-list">

                <div className="donasi-latest-item">

                  <div>
                    <h4>Anonim</h4>
                    <span>2 menit lalu</span>
                  </div>

                  <strong>Rp100.000</strong>

                </div>

                <div className="donasi-latest-item">

                  <div>
                    <h4>Budi S.</h4>
                    <span>30 menit lalu</span>
                  </div>

                  <strong>Rp250.000</strong>

                </div>

                <div className="donasi-latest-item">

                  <div>
                    <h4>Komunitas Peduli</h4>
                    <span>1 jam lalu</span>
                  </div>

                  <strong>Rp500.000</strong>

                </div>

                <div className="donasi-latest-item">

                  <div>
                    <h4>Siti A.</h4>
                    <span>2 jam lalu</span>
                  </div>

                  <strong>Rp75.000</strong>

                </div>

                <div className="donasi-latest-item">

                  <div>
                    <h4>Anonim</h4>
                    <span>3 jam lalu</span>
                  </div>

                  <strong>Rp25.000</strong>

                </div>

              </div>

            </div>

             {/* ================= TRANSPARANSI ================= */}
            <div className="donasi-card donasi-transparency-card">

              <div className="donasi-card-title">

                <div className="donasi-red-icon">
                  🛡️
                </div>

                <h3>Transparansi Dana</h3>

              </div>
              
              <p className="donasi-transparency-text">
                Donasi Anda akan dikelola secara transparan,
                akuntabel, dan bertanggung jawab.
              </p>

              <p className="donasi-transparency-text">
                Seluruh penggunaan dana akan dipublikasikan
                melalui halaman laporan sehingga setiap
                donatur dapat melihat perkembangan program
                secara terbuka.
              </p>

              <button className="donasi-outline-btn">
                Lihat Laporan Program →
              </button>
            </div>

          </div>

        </div>

      </section>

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

    </div>
  );
};

export default Donasi;