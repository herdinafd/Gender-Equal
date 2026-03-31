import React, { useEffect, useState } from "react";
import axios from "axios";

import AdminLayout from "../components/adminLayout";

import "../styles/admin.css";
import "../styles/adminTestimoni.css";

export default function AdminTestimoni() {

  const [testimonials, setTestimonials] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    quote: "",
    avatar: ""
  });

  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  /* ===== DATA DEFAULT JIKA API KOSONG ===== */

  const testimonialsData = [
    {
      name: "Ayu S.",
      quote:
        "Berkat program mentorship, saya lebih percaya diri dalam meniti karir di bidang yang didominasi laki-laki.",
      avatar: "/assets/avatar-wanita.jpeg",
    },
    {
      name: "Budi H.",
      quote:
        "Edukasi yang diberikan membuka mata saya tentang pentingnya peran setara di rumah dan pekerjaan.",
      avatar: "/assets/avatar-pria.jpeg",
    },
    {
      name: "Citra D.",
      quote:
        "Situs ini adalah sumber inspirasi dan dukungan yang luar biasa untuk perjuangan kesetaraan gender.",
      avatar: "/assets/avatar-wanita.jpeg",
    },
    {
      name: "Dewi R.",
      quote:
        "Melalui komunitas ini, saya menemukan semangat dan jaringan dukungan yang membantu saya berkembang.",
      avatar: "/assets/avatar-wanita.jpeg",
    },
  ];

  /* ===== AMBIL DATA DARI API ===== */

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/testimonials")
      .then((res) => {
        if (res.data.length > 0) {
          setTestimonials(res.data);
        } else {
          setTestimonials(testimonialsData);
        }
      })
      .catch(() => {
        setTestimonials(testimonialsData);
      });
  }, []);

  /* ===== FILTER SEARCH ===== */

  const filtered = testimonials.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ===== HANDLE INPUT ===== */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* ===== TAMBAH / EDIT ===== */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setTestimonials(
        testimonials.map((t) =>
          t.id === editId ? { ...t, ...formData } : t
        )
      );
    } else {
      const newData = {
        id: Date.now(),
        ...formData
      };

      setTestimonials([...testimonials, newData]);
    }

    setFormData({ name: "", quote: "", avatar: "" });
    setEditId(null);
    setShowForm(false);
  };

  /* ===== EDIT ===== */

  const handleEdit = (data) => {
    setFormData({
      name: data.name,
      quote: data.quote || data.message,
      avatar: data.avatar
    });

    setEditId(data.id);
    setShowForm(true);
  };

  /* ===== DELETE ===== */

  const handleDelete = (id) => {
    if (window.confirm("Hapus testimoni ini?")) {
      setTestimonials(testimonials.filter((t) => t.id !== id));
    }
  };

  return (

    <AdminLayout title="Testimoni">

      <h2>Data Testimoni</h2>

      <div className="admin-content">

        {/* HEADER */}
        <div className="admin-testimoni-header">

          <div className="admin-actions">

            <input
              type="text"
              placeholder="Cari nama..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />

            <button
              className="btn-add"
              onClick={() => setShowForm(true)}
            >
              + Tambah Testimoni
            </button>

          </div>

        </div>

        {/* TABLE */}

        <table className="admin-table">

          <thead>
            <tr>
              <th>No</th>
              <th>Avatar</th>
              <th>Nama</th>
              <th>Testimoni</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>

            {filtered.map((t, index) => (
              <tr key={index}>

                <td>{index + 1}</td>

                <td>
                  <img
                    src={t.avatar || "/assets/default-avatar.png"}
                    className="avatar-preview"
                    alt={t.name}
                  />
                </td>

                <td>{t.name}</td>

                <td>{t.quote || t.message}</td>

                <td>

                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(t)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(t.id)}
                  >
                    Hapus
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* ===== MODAL FORM ===== */}

      {showForm && (

        <div className="modal-overlay">

          <div className="modal-form">

            <h3>{editId ? "Edit Testimoni" : "Tambah Testimoni"}</h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Nama"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <textarea
                name="quote"
                placeholder="Isi testimoni"
                value={formData.quote}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="avatar"
                placeholder="URL Avatar"
                value={formData.avatar}
                onChange={handleChange}
              />

              <div className="modal-buttons">

                <button type="submit" className="btn-save">
                  Simpan
                </button>

                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowForm(false)}
                >
                  Batal
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </AdminLayout>

  );
}