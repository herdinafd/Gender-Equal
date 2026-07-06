import { useState, useEffect } from "react";
import { getUser, deleteUser } from "../../services/memberServices";

import "../styles/admin.css";
import "../styles/adminPengguna.css";

import AdminLayout from "../components/adminLayout";

export default function AdminPengguna() {

  const [user, setUser] = useState([]);
  const [totalUser, setTotalUser] = useState(0);

  useEffect(() => {
    loadUser();
}, []);

const loadUser = async () => {
    try {
        const res = await getUser();
        const data = res.data.data || [];
        setUser(data);
        setTotalUser(data.length);
    } catch(err){
        console.log(err);
    }
};

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User"
  });

  /* =====================
     🔥 DEBUG DI SINI (SUDAH DIPERBAIKI)
  ===================== */
  useEffect(() => {
    console.log("🚀 useEffect jalan");

    getUser()
      .then(res => {
        console.log("🔥 DATA API:", res.data);

        // ✅ FIX AMAN (hindari undefined)
        if (res.data && res.data.data) {
          setUser(res.data.data);
        } else {
          setUser([]);
        }
      })
      .catch(err => {
        console.log("❌ ERROR API:", err);
      });
  }, []);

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

      setUser(
        user.map((user) =>
          user.id === editId ? { ...user, ...formData } : user
        )
      );

    } else {

      const newUser = {
        id: Date.now(),
        ...formData
      };

      setUser([...user, newUser]);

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
      role: user.role || "User"
    });

    setEditId(user.id);
    setShowModal(true);
  };

  /* =====================
     DELETE USER
  ===================== */
  const handleDelete = async(id)=>{
      if(!window.confirm("Hapus pengguna ini?")) return;

      try{
          await deleteUser(id);
          loadUser();
      }

      catch(err){
          console.log(err);
      }
  }

  /* =====================
     SEARCH USER
  ===================== */
  const filteredUser = user.filter((user) =>
    user.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <AdminLayout title="Pengguna">

      <div className="admin-content">

        {/* HEADER */}
        <div className="pengguna-header">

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
          Total Pengguna: <b>{totalUser}</b>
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

            {filteredUser.map((user, index) => (

              <tr key={user.id}>

                <td>{index + 1}</td>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>
                  <span className={`role ${user.role?.toLowerCase() || "user"}`}>
                    {user.role || "User"}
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

      {/* MODAL */}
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