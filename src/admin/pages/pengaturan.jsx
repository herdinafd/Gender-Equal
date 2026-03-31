import { useState } from "react";

import "../styles/admin.css";
import "../styles/pengaturan.css";

import AdminLayout from "../components/adminLayout";

export default function Pengaturan() {

  const [websiteName, setWebsiteName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Pengaturan berhasil disimpan!");

    // nanti bisa dihubungkan ke backend
    console.log({
      websiteName,
      adminEmail
    });
  };

  return (

    <AdminLayout>

      <div className="admin-content">

        <h2>Pengaturan Website</h2>

        <form className="pengaturan-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Nama Website</label>
            <input
              type="text"
              placeholder="Masukkan nama website"
              value={websiteName}
              onChange={(e)=>setWebsiteName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Admin</label>
            <input
              type="email"
              placeholder="Masukkan email admin"
              value={adminEmail}
              onChange={(e)=>setAdminEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-save">
            Simpan Pengaturan
          </button>

        </form>

      </div>

    </AdminLayout>

  )

}