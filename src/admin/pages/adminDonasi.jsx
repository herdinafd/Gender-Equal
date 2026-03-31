import { useState } from "react";

import "../styles/admin.css";
import "../styles/adminDonasi.css";

import AdminLayout from "../components/adminLayout";

export default function AdminDonasi(){

  const [donasi, setDonasi] = useState([
    {id:1, nama:"Anonim", jumlah:"Rp50.000", waktu:"1 jam lalu"},
    {id:2, nama:"Budi S.", jumlah:"Rp100.000", waktu:"5 jam lalu"},
    {id:3, nama:"Team L.", jumlah:"Rp250.000", waktu:"1 hari lalu"},
  ]);

  const [donaturKhusus] = useState([
    {id:1, nama:"Yayasan XYZ", jumlah:"Rp50.000.000"},
    {id:2, nama:"PT Sejahtera", jumlah:"Rp100.000.000"}
  ]);

  const [metodePembayaran] = useState([
    "BCA","Mandiri","BNI","BRI","Gopay","OVO","Dana","LinkAja","Visa"
  ]);

  const hapusDonasi = (id)=>{
    setDonasi(donasi.filter((d)=>d.id !== id));
  };

  return(

    <AdminLayout title="Donasi">

      <h2>Manajemen Donasi</h2>

      {/* Statistik */}

      <div className="donasi-stats">

        <div className="stat-card">
          <h3>Total Donasi</h3>
          <p>Rp150.000.000</p>
        </div>

        <div className="stat-card">
          <h3>Total Donatur</h3>
          <p>320</p>
        </div>

        <div className="stat-card">
          <h3>Donasi Hari Ini</h3>
          <p>Rp2.500.000</p>
        </div>

      </div>

      {/* Tabel Donasi */}

      <h3>Donasi Terkini</h3>

      <table className="admin-table">

        <thead>
          <tr>
            <th>Nama</th>
            <th>Jumlah</th>
            <th>Waktu</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>

          {donasi.map((d)=>(
            <tr key={d.id}>
              <td>{d.nama}</td>
              <td>{d.jumlah}</td>
              <td>{d.waktu}</td>
              <td>
                <button className="btn-detail">Detail</button>

                <button
                  className="btn-hapus"
                  onClick={()=>hapusDonasi(d.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}

        </tbody>

      </table>

      {/* Donatur Khusus */}

      <div className="donatur-section">

        <h3>Donatur Khusus</h3>

        <table className="admin-table">

          <thead>
            <tr>
              <th>Nama</th>
              <th>Jumlah</th>
            </tr>
          </thead>

          <tbody>

            {donaturKhusus.map((d)=>(
              <tr key={d.id}>
                <td>{d.nama}</td>
                <td>{d.jumlah}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Metode Pembayaran */}

      <div className="metode-section">

        <h3>Metode Pembayaran</h3>

        <div className="metode-list">

          {metodePembayaran.map((m,i)=>(
            <span key={i} className="metode-item">
              {m}
            </span>
          ))}

        </div>

      </div>

    </AdminLayout>

  )

}