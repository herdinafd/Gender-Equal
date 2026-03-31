import React, { useEffect, useState } from "react";
import axios from "axios"; // === DITAMBAHKAN ===
import "./css/login.css";
import "./css/style.css";

function Login() {
  // === STATE UNTUK TOGGLE PASSWORD ===
  const [passwordVisible, setPasswordVisible] = useState(false);

  useEffect(() => {
    // Tambahkan class ke body ketika halaman login aktif
    document.body.classList.add("login-page");
    // Hapus class ketika user keluar dari halaman login
    return () => {
      document.body.classList.remove("login-page");
    };
  }, []);

  // === HANDLE LOGIN (DITAMBAHKAN KONEKSI BACKEND) ===
  const handleLogin = async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
      alert("Harap isi email dan password!");
      return;
    }

    try {

      // === LOGIN KE BACKEND ===
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      // === SIMPAN TOKEN DARI BACKEND ===
      localStorage.setItem("token", res.data.token);

      // === AMBIL DATA USER DARI LOCALSTORAGE ===
      const savedUser = JSON.parse(localStorage.getItem("userData"));

      const name = email.split("@")[0];

      const role = savedUser ? savedUser.role : "user";

      const userData = {
        name: name.charAt(0).toUpperCase() + name.slice(1),
        email: email,
        role: role,
        joined: "Oktober 2025",
        storiesCount: 5,
        likesCount: 132,
        photo: "/assets/profile-default.png",
      };

      localStorage.setItem("userData", JSON.stringify(userData));

      alert(`Selamat datang, ${userData.name}! 👋`);

      window.location.href = "/dashboard";

    } catch (error) {
      console.log(error);
      alert("Login gagal! Periksa email atau password.");
    }
  };

  const togglePassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <>
      {/* ========== LOGIN SECTION ========== */}
      <main className="main-container">
        <section className="login-section">
          <a href="/dashboard" className="back-arrow">←</a>
          <h2>Log In</h2>

          <div className="social-login">
            <button className="google-btn">
              <img src="/assets/icons-google.png" alt="Google" /> Log In With Google
            </button>
            <button className="facebook-btn">
              <img src="/assets/icons-facebook.png" alt="Facebook" /> Log In With Facebook
            </button>
          </div>

          <div className="divider"><span>OR</span></div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <i className="fas fa-envelope"></i>
              <input id="email" type="email" placeholder="Email" required />
            </div>

            <div className="input-group">
              <i className="fas fa-lock"></i>
              <input
                id="password"
                type={passwordVisible ? "text" : "password"}
                placeholder="Password"
                required
              />
              <span className="toggle-password" onClick={togglePassword}>
                <img
                  src={
                    passwordVisible
                      ? "/assets/icons-eye-off.png"
                      : "/assets/icons-eye.png"
                  }
                  alt="Toggle Password"
                  style={{
                    width: "18px",
                    height: "18px",
                    cursor: "pointer",
                  }}
                />
              </span>
            </div>

            <a href="#" className="forgot">Forgot Password?</a>

            <button type="submit" className="login-btn width-medium">
              Login
            </button>

            <p className="register-link">
              Create new account? <a href="/register">Register</a>
            </p>
          </form>
        </section>

        <div className="image-section">
          <img src="/assets/login.jpeg" alt="Login Image" />
        </div>
      </main>
    </>
  );
}

export default Login;