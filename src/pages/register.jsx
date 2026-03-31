import React, { useEffect, useState } from "react";
import axios from "axios"; // === DITAMBAHKAN ===
import "./css/register.css";
import "./css/style.css";

function Register() {

  // === STATE ROLE (DITAMBAHKAN) ===
  const [role, setRole] = useState("user");

  useEffect(() => {
    // Tambahkan class ke body ketika halaman register aktif
    document.body.classList.add("register-page");
    // Hapus class ketika user keluar dari halaman register
    return () => {
      document.body.classList.remove("register-page");
    };
  }, []);

  // === HANDLE REGISTER TERHUBUNG KE BACKEND ===
  const handleSubmit = async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

      // === KIRIM DATA KE BACKEND ===
      await axios.post("http://localhost:5000/api/auth/register", {
        name: name,
        email: email,
        password: password,
        role: role
      });

      // Simpan data user ke localStorage
      const userData = {
        name: name,
        email: email,
        role: role,
        joined: new Date().toLocaleDateString("id-ID"),
        storiesCount: 0,
        likesCount: 0,
        photo: "/assets/profile-default.png",
      };

      localStorage.setItem("userData", JSON.stringify(userData));

      alert("Registrasi berhasil! Selamat datang, " + name + " 🎉");

      window.location.href = "/dashboard";

    } catch (error) {
      console.log(error);
      alert("Register gagal!");
    }
  };

  return (
    <>
      {/* ========== REGISTER SECTION ========== */}
      <main className="register-section">
        <div className="register-form">
          <a href="/dashboard" className="back-arrow">
            ←
          </a>
          <h2>Register</h2>

          <form id="registerForm" onSubmit={handleSubmit}>
            <div className="input-group">
              <input id="name" type="text" placeholder="Name" required />
            </div>

            <div className="input-group">
              <input id="email" type="email" placeholder="Email" required />
            </div>

            {/* === DROPDOWN ROLE === */}
            <div className="input-group">
              <select value={role} onChange={(e) => setRole(e.target.value)} required>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="input-group">
              <input id="password" type="password" placeholder="Password" required />
            </div>

            <div className="terms">
              <label>
                <input type="checkbox" required /> I agree to the terms of
                services and privacy policy
              </label>
            </div>

            <button className="form-register-btn" type="submit">
              Register
            </button>

            <div className="login-link">
              Already have an account? <a href="/login">Login</a>
            </div>
          </form>
        </div>

        <div className="register-image">
          <img
            src="/assets/sign up.jpeg"
            alt="Gender Equality Illustration"
          />
        </div>
      </main>
    </>
  );
}

export default Register;