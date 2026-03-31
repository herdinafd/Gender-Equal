import { useState } from "react";

import "../styles/admin.css";
import "../styles/adminPengguna.css";

import AdminLayout from "../components/adminLayout";

export default function AdminPengguna() {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Admin",
      email: "admin@email.com",
      role: "Admin"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User"
  });

  /* =====================
     HANDLE INPUT
  ===================== */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  /* =====================
     TAMBAH / EDIT USER
  ===================== */

  const handleSubmit = (e) => {

    e.preventDefault();

    if (editId) {

      setUsers(
        users.map((user) =>
          user.id === editId ? { ...user, ...formData } : user
        )
      );

    } else {

      const newUser = {
        id: Date.now(),
        ...formData
      };

      setUsers([...users, newUser]);

    }

    setFormData({ name: "", email: "", role: "User" });
    setEditId(null);
    setShowModal(false);

  };

  /* =====================
     EDIT USER
  ===================== */

  const handleEdit = (user) => {

    setFormData({
      name: user.name,
      email: user.email,
      role: user.role
    });

    setEditId(user.id);
    setShowModal(true);

  };

  /* =====================
     DELETE USER
  ===================== */

  const handleDelete = (id) => {

    if (window.confirm("Hapus pengguna ini?")) {

      setUsers(users.filter((user) => user.id !== id));

    }

  };

  /* =====================
     SEARCH USER
  ===================== */

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <AdminLayout title="Pengguna">

      <div className="admin-content">

        {/* HEADER */}

        <div className="pengguna-header">

          <h2>Data Pengguna</h2>

          <div className="pengguna-actions">

            <input
              type="text"
              placeholder="Cari pengguna..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />

            <button
              className="btn-add"
              onClick={() => {
                setShowModal(true);
                setEditId(null);
                setFormData({ name: "", email: "", role: "User" });
              }}
            >
              + Tambah Pengguna
            </button>

          </div>

        </div>

        {/* TOTAL USER */}

        <div className="total-user">
          Total Pengguna: <b>{users.length}</b>
        </div>

        {/* TABLE */}

        <table className="admin-table">

          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Role</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>

            {filteredUsers.map((user, index) => (

              <tr key={user.id}>

                <td>{index + 1}</td>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>
                  <span className={`role ${user.role.toLowerCase()}`}>
                    {user.role}
                  </span>
                </td>

                <td>

                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(user.id)}
                  >
                    Hapus
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* ======================
         MODAL FORM
      ====================== */}

      {showModal && (

        <div className="modal-overlay">

          <div className="modal-form">

            <h3>{editId ? "Edit Pengguna" : "Tambah Pengguna"}</h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Nama"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="Admin">Admin</option>
                <option value="User">User</option>
              </select>

              <div className="modal-buttons">

                <button type="submit" className="btn-save">
                  Simpan
                </button>

                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowModal(false)}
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