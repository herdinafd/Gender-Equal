import { useState } from "react";

import AdminLayout from "../components/adminLayout";

import "../styles/admin.css";
import "../styles/adminEdukasi.css";

export default function AdminEdukasi() {

  const [artikel, setArtikel] = useState([
    {
      id: 1,
      judul: "7 Tokoh Perempuan yang Berperan dalam KTT G20 di Bali",
      tanggal: "15 Nov 2022"
    },
    {
      id: 2,
      judul: "Partisipasi Kementerian PPPA dalam Women Economic Forum",
      tanggal: "20 Nov 2022"
    }
  ]);

  const [judul, setJudul] = useState("");

  const tambahArtikel = () => {

    if (judul === "") return;

    const dataBaru = {
      id: Date.now(),
      judul: judul,
      tanggal: new Date().toLocaleDateString()
    };

    setArtikel([...artikel, dataBaru]);
    setJudul("");
  };

  const hapusArtikel = (id) => {
    setArtikel(artikel.filter((item) => item.id !== id));
  };

  return (

    <AdminLayout title="Edukasi">

      <h2>Kelola Artikel Edukasi</h2>

      <div className="admin-content">

        <div className="edukasi-header">

          <h3>Daftar Artikel</h3>

          <div className="edukasi-form">

            <input
              type="text"
              placeholder="Judul Artikel..."
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
            />

            <button
              onClick={tambahArtikel}
              className="btn-tambah"
            >
              Tambah Artikel
            </button>

          </div>

        </div>

        <table className="admin-table">

          <thead>

            <tr>
              <th>No</th>
              <th>Judul Artikel</th>
              <th>Tanggal</th>
              <th>Aksi</th>
            </tr>

          </thead>

          <tbody>

            {artikel.map((item, index) => (

              <tr key={item.id}>

                <td>{index + 1}</td>
                <td>{item.judul}</td>
                <td>{item.tanggal}</td>

                <td>

                  <button className="btn-edit">
                    Edit
                  </button>

                  <button
                    className="btn-hapus"
                    onClick={() => hapusArtikel(item.id)}
                  >
                    Hapus
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>

  )

}