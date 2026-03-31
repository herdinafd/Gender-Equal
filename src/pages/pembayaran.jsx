import React, { useState, useEffect } from 'react';
import { useLocation } from "react-router-dom";
import "./css/pembayaran.css";
import "./css/style.css";

const Pembayaran = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const nominalDonasiQuery = queryParams.get('nominal'); // Misal: "Rp250.000"

  // State untuk nominal donasi
  const [nominalDonasi, setNominalDonasi] = useState(0);
  // State untuk biaya administrasi
  const [biayaAdmin, setBiayaAdmin] = useState(0);
  // State untuk metode pembayaran
  const [metodePembayaran, setMetodePembayaran] = useState('');
  // State untuk data donatur
  const [dataDonatur, setDataDonatur] = useState({
    nama: '',
    email: '',
    telepon: '',
    anonim: false,
  });

  // Parsing nominal donasi dari query parameter
  useEffect(() => {
    if(nominalDonasiQuery){
      const angka = parseInt(nominalDonasiQuery.replace(/\D/g, '')); // Ambil angka saja
      setNominalDonasi(angka);
    }
  }, [nominalDonasiQuery]);

  // Set biaya admin berdasarkan metode pembayaran
  useEffect(() => {
    switch(metodePembayaran){
      case 'BCA Virtual Account':
      case 'Mandiri Virtual Account':
      case 'BNI Virtual Account':
        setBiayaAdmin(2000);
        break;
      case 'GoPay':
      case 'DANA':
      case 'OVO':
      case 'LinkAja':
        setBiayaAdmin(1000);
        break;
      case 'Kartu Kredit / Debit (Visa/Master)':
        setBiayaAdmin(5000);
        break;
      default:
        setBiayaAdmin(0);
    }
  }, [metodePembayaran]);

  const totalBayar = nominalDonasi + biayaAdmin;

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const ubahInput = (e) => {
    const { name, value, type, checked } = e.target;
    setDataDonatur(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const prosesPembayaran = (e) => {
    e.preventDefault();
    alert(`Anda akan melanjutkan pembayaran sebesar ${formatRupiah(totalBayar)} melalui ${metodePembayaran}`);
    console.log("Memproses pembayaran untuk:", dataDonatur.nama, "dengan metode:", metodePembayaran);
  };

  const opsiPembayaran = [
    { tipe: 'bank', nama: 'BCA Virtual Account', logo: 'BCA' },
    { tipe: 'bank', nama: 'Mandiri Virtual Account', logo: 'Mandiri' },
    { tipe: 'bank', nama: 'BNI Virtual Account', logo: 'BNI' },
    { tipe: 'e-wallet', nama: 'GoPay', logo: 'GoPay' },
    { tipe: 'e-wallet', nama: 'DANA', logo: 'DANA' },
    { tipe: 'e-wallet', nama: 'OVO', logo: 'OVO' },
    { tipe: 'e-wallet', nama: 'LinkAja', logo: 'LinkAja' },
    { tipe: 'kartu', nama: 'Kartu Kredit / Debit (Visa/Master)', logo: 'CC' },
  ];

  return (
    <div className="kontainer-pembayaran">
      {/* Header */}
      <header className="header-pembayaran">
        <h1 className="judul-utama">Pembayaran</h1>
      </header>

      <form className="layout-form-pembayaran" onSubmit={prosesPembayaran}>
        {/* Kolom Kiri */}
        <div className="kolom-pembayaran kiri">
          {/* Data Donatur */}
          <section className="bagian-data-donatur">
            <h2 className="judul-bagian">1. Data Donatur</h2>
            <div className="grup-input">
              <label htmlFor="nama">Nama Lengkap</label>
              <input type="text" id="nama" name="nama" placeholder="Masukkan nama lengkap" value={dataDonatur.nama} onChange={ubahInput} required disabled={dataDonatur.anonim} />
            </div>
            <div className="grup-input">
              <label htmlFor="email">Email Aktif</label>
              <input type="email" id="email" name="email" placeholder="Masukkan email aktif" value={dataDonatur.email} onChange={ubahInput} required />
            </div>
            <div className="grup-input">
              <label htmlFor="telepon">Nomor Telepon</label>
              <input type="tel" id="telepon" name="telepon" placeholder="Masukkan nomor telepon (opsional)" value={dataDonatur.telepon} onChange={ubahInput} />
            </div>
            <div className="grup-checkbox">
              <input type="checkbox" id="anonim" name="anonim" checked={dataDonatur.anonim} onChange={ubahInput} />
              <label htmlFor="anonim">Donasi sebagai *Anonim*</label>
            </div>
          </section>

          {/* Metode Pembayaran */}
          <section className="bagian-metode-pembayaran">
            <h2 className="judul-bagian">2. Pilih Metode Pembayaran</h2>
            <div className="grid-metode-pembayaran">
              {opsiPembayaran.map((opsi, index) => (
                <div
                  key={index}
                  className={`kartu-metode ${metodePembayaran === opsi.nama ? 'terpilih' : ''}`}
                  onClick={() => setMetodePembayaran(opsi.nama)}
                >
                  <div className="logo-metode">{opsi.logo}</div>
                  <span className="nama-metode">{opsi.nama}</span>
                </div>
              ))}
            </div>
            <p className="info-keamanan">Semua transaksi dijamin aman dan terenkripsi.</p>
          </section>

          <button type="submit" className="tombol-lanjutkan" disabled={!metodePembayaran || !dataDonatur.email}>
            Bayar Sekarang {formatRupiah(totalBayar)}
          </button>
        </div>

        {/* Kolom Kanan */}
        <aside className="kolom-pembayaran kanan">
          <section className="bagian-ringkasan-donasi">
            <h2 className="judul-ringkasan">Ringkasan Donasi</h2>
            <div className="detail-ringkasan">
              <div className="item-ringkasan">
                <span className="label">Jumlah Donasi Anda :</span>
                <span className="nilai">{formatRupiah(nominalDonasi)}</span>
              </div>
              <div className="item-ringkasan">
                <span className="label">Biaya Administrasi :</span>
                <span className="nilai">{formatRupiah(biayaAdmin)}</span>
              </div>
              <div className="pemisah"></div>
              <div className="item-ringkasan total">
                <span className="label total-label">Total Pembayaran :</span>
                <span className="nilai total-nilai">{formatRupiah(totalBayar)}</span>
              </div>
            </div>
            <div className="kotak-dampak">
              <p>✨Donasi {formatRupiah(nominalDonasi)} ini akan membantu mendanai program kesetaraan gender di komunitas.</p>
            </div>
          </section>
        </aside>
      </form>
    </div>
  );
};

export default Pembayaran;