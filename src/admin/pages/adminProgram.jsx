import React, { useState } from "react";

import AdminLayout from "../components/adminLayout";

import "../styles/admin.css";
import "../styles/adminProgram.css";

export default function AdminProgram() {

  const [programs, setPrograms] = useState([
    {
      id: 1,
      title: "Pelatihan Kepemimpinan Wanita",
      description:
        "Mengembangkan potensi kepemimpinan dan keterampilan manajerial bagi perempuan di berbagai sektor.",
    },
    {
      id: 2,
      title: "Edukasi Kesetaraan di Sekolah",
      description:
        "Program untuk menanamkan nilai-nilai kesetaraan gender sejak dini di lingkungan pendidikan.",
    },
    {
      id: 3,
      title: "Advokasi Anti-Diskriminasi",
      description:
        "Mendukung korban diskriminasi dan mengadvokasi kebijakan yang pro-kesetaraan gender.",
    },
    {
      id: 4,
      title: "Mentorship Karir Inklusif",
      description:
        "Menghubungkan mentor profesional dengan individu dari berbagai latar belakang gender.",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const filteredPrograms = programs.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setPrograms(
        programs.map((p) =>
          p.id === editId ? { ...p, ...formData } : p
        )
      );
      setEditId(null);
    } else {
      const newProgram = {
        id: Date.now(),
        ...formData,
      };
      setPrograms([...programs, newProgram]);
    }

    setFormData({ title: "", description: "" });
    setShowForm(false);
  };

  const handleEdit = (program) => {
    setFormData({
      title: program.title,
      description: program.description,
    });
    setEditId(program.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus program ini?")) {
      setPrograms(programs.filter((p) => p.id !== id));
    }
  };

  return (

    <AdminLayout title="Program">

      <h2>Data Program</h2>

      <div className="admin-content">

        {/* HEADER */}
        <div className="program-header-admin">

          <div className="program-actions">

            <input
              type="text"
              placeholder="Cari program..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="program-search"
            />

            <button
              className="btn-add"
              onClick={() => {
                setShowForm(true);
                setEditId(null);
                setFormData({ title: "", description: "" });
              }}
            >
              + Tambah Program
            </button>

          </div>

        </div>

        {/* TABLE */}
        <table className="admin-table">

          <thead>
            <tr>
              <th>No</th>
              <th>Judul Program</th>
              <th>Deskripsi</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>

            {filteredPrograms.map((program, index) => (
              <tr key={program.id}>
                <td>{index + 1}</td>
                <td>{program.title}</td>
                <td>{program.description}</td>
                <td>

                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(program)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(program.id)}
                  >
                    Hapus
                  </button>

                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* MODAL FORM */}
      {showForm && (

        <div className="modal-overlay">

          <div className="modal-form">

            <h3>{editId ? "Edit Program" : "Tambah Program"}</h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="title"
                placeholder="Judul Program"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <textarea
                name="description"
                placeholder="Deskripsi Program"
                value={formData.description}
                onChange={handleChange}
                required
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