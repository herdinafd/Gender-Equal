import { useEffect, useState } from "react";
import axios from "axios";

import "../styles/admin.css";
import "../styles/adminLaporan.css";

import AdminLayout from "../components/adminLayout";

export default function AdminLaporan(){

  const [laporan,setLaporan] = useState([
    {
      id:1,
      title:"Laporan Tahunan Dampak Kesetaraan 2024",
      date:"15 Januari 2025",
      link:"/laporan/dampak-2024.pdf"
    },
    {
      id:2,
      title:"Analisis Kesenjangan Upah Gender 2023",
      date:"20 Mei 2024",
      link:"/laporan/kesenjangan-upah.pdf"
    }
  ]);

  const [donations,setDonations] = useState([]);

  const [judul,setJudul] = useState("");
  const [link,setLink] = useState("");

  useEffect(()=>{

    axios.get("http://localhost:5000/api/donations")
      .then(res=>{
        setDonations(res.data);
      })
      .catch(err=>{
        console.log("Gagal mengambil data donasi",err);
      });

  },[]);

  const tambahLaporan = ()=>{

    if(judul === "" || link === "") return;

    const dataBaru = {
      id: Date.now(),
      title: judul,
      date: new Date().toLocaleDateString("id-ID"),
      link: link
    };

    setLaporan([...laporan,dataBaru]);

    setJudul("");
    setLink("");
  };

  const hapusLaporan = (id)=>{
    setLaporan(laporan.filter(l => l.id !== id));
  };

  return(

    <AdminLayout title="Laporan">

      <h2>Manajemen Laporan</h2>

      {/* FORM TAMBAH LAPORAN */}

      <div className="laporan-form">

        <input
          type="text"
          placeholder="Judul Laporan..."
          value={judul}
          onChange={(e)=>setJudul(e.target.value)}
        />

        <input
          type="text"
          placeholder="Link PDF..."
          value={link}
          onChange={(e)=>setLink(e.target.value)}
        />

        <button onClick={tambahLaporan} className="btn-tambah">
          Tambah
        </button>

      </div>

      {/* TABEL LAPORAN */}

      <table className="admin-table">

        <thead>
          <tr>
            <th>Judul</th>
            <th>Tanggal</th>
            <th>Link</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>

          {laporan.map((l)=>(
            <tr key={l.id}>

              <td>{l.title}</td>
              <td>{l.date}</td>

              <td>
                <a href={l.link} target="_blank" rel="noreferrer">
                  Lihat
                </a>
              </td>

              <td>

                <button className="btn-download">
                  Download
                </button>

                <button
                  className="btn-hapus"
                  onClick={()=>hapusLaporan(l.id)}
                >
                  Hapus
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

      {/* DATA DONASI */}

      <div className="donasi-laporan">

        <h3>Data Donasi (Backend)</h3>

        <table className="admin-table">

          <thead>
            <tr>
              <th>Nominal</th>
              <th>Tanggal</th>
            </tr>
          </thead>

          <tbody>

            {donations.map((d,i)=>(
              <tr key={i}>
                <td>Rp{d.amount}</td>
                <td>
                  {new Date(d.created_at).toLocaleDateString("id-ID")}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>

  )

}