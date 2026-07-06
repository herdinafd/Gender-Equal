import React, { useState, useEffect } from "react";
import axios from "axios";

import AdminLayout from "../components/adminLayout";

import "../styles/admin.css";
import "../styles/adminProgram.css";

export default function AdminProgram() {

  const [programs, setPrograms] = useState([]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  // =========================
  // AMBIL DATA PROGRAM
  // =========================
  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/program"
      );

      setPrograms(res.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  // =========================
  // SEARCH
  // =========================
  const filteredPrograms = programs.filter((program) =>
    program.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // TAMBAH & EDIT PROGRAM
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      if (editId) {

        await axios.put(
          `http://localhost:5000/api/program/${editId}`,
          formData
        );

        alert("Program berhasil diperbarui");

      } else {

        await axios.post(
          "http://localhost:5000/api/program",
          formData
        );

        alert("Program berhasil ditambahkan");
      }

      fetchPrograms();

      setFormData({
        title: "",
        description: "",
      });

      setEditId(null);
      setShowForm(false);

    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan");
    }
  };

  // =========================
  // EDIT
  // =========================
  const handleEdit = (program) => {
    setFormData({
      title: program.title,
      description: program.description,
    });

    setEditId(program.id);
    setShowForm(true);
  };

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Yakin ingin menghapus program ini?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `http://localhost:5000/api/program/${id}`
      );

      alert("Program berhasil dihapus");

      fetchPrograms();

    } catch (error) {
      console.error(error);
      alert("Gagal menghapus program");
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

                setFormData({
                  title: "",
                  description: "",
                });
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

            {filteredPrograms.length > 0 ? (

              filteredPrograms.map((program, index) => (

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
                      onClick={() =>
                        handleDelete(program.id)
                      }
                    >
                      Hapus
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="4">
                  Tidak ada data program
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* MODAL */}
      {showForm && (

        <div className="modal-overlay">

          <div className="modal-form">

            <h3>
              {editId
                ? "Edit Program"
                : "Tambah Program"}
            </h3>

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

                <button
                  type="submit"
                  className="btn-save"
                >
                  Simpan
                </button>

                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    setShowForm(false);
                    setEditId(null);

                    setFormData({
                      title: "",
                      description: "",
                    });
                  }}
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