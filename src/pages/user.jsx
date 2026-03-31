import React, { useEffect, useState } from "react";
import axios from "axios"; // ✅ tambahan untuk API
import "./css/user.css";
import "./css/style.css"; // style global

const User = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    role: "",
    joined: "",
    storiesCount: 0,
    likesCount: 0,
    photo: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState("");

  useEffect(() => {

    // ✅ Ambil token jika ada login
    const token = localStorage.getItem("token");

    // ✅ Ambil data user dari backend
    axios.get("http://localhost:5000/api/users", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => {

      const user = res.data;

      const formattedUser = {
        name: user.name,
        email: user.email,
        role: user.role || "Pengguna",
        joined: user.created_at
          ? new Date(user.created_at).toLocaleDateString("id-ID")
          : "",
        storiesCount: user.storiesCount || 0,
        likesCount: user.likesCount || 0,
        photo: user.photo || "/assets/profile-default.png",
      };

      setUserData(formattedUser);
      setPreviewPhoto(formattedUser.photo);

      // simpan juga ke localStorage (backup)
      localStorage.setItem("userData", JSON.stringify(formattedUser));

    })
    .catch(() => {

      // fallback jika backend tidak tersedia
      const storedUser = JSON.parse(localStorage.getItem("userData")) || {
        name: "Dina Kartika",
        email: "dina.kartika@example.com",
        role: "Pengguna",
        joined: "12 Maret 2024",
        storiesCount: 5,
        likesCount: 132,
        photo: "/assets/profile-dina.jpg",
      };

      setUserData(storedUser);
      setPreviewPhoto(storedUser.photo);
    });

  }, []);

  // === Edit mode toggle ===
  const handleEdit = () => {
    setIsEditing(true);
  };

  // === Menyimpan perubahan ===
  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify(userData));
    setIsEditing(false);
    alert("Profil berhasil diperbarui ✅");
  };

  // === Logout ===
  const handleLogout = () => {
    const confirmLogout = window.confirm("Apakah kamu yakin ingin logout?");
    if (confirmLogout) {
      localStorage.removeItem("userData");
      localStorage.removeItem("token"); // ✅ tambahan
      alert("Kamu telah logout. Sampai jumpa lagi! 👋");
      window.location.href = "/login";
    }
  };

  // === Ubah foto profil (preview) ===
  const handlePhotoChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreviewPhoto(imageUrl);
      setUserData({ ...userData, photo: imageUrl });
    }
  };

  return (
    <section className="user-container">
      {/* === Header Profil === */}
      <div className="user-header">
        <div className="avatar-wrapper">
          <img
            src={previewPhoto || "/assets/profile-default.png"}
            alt="User Avatar"
            className="user-avatar"
          />
          {isEditing && (
            <div className="avatar-overlay">
              <label htmlFor="photo-upload" className="change-photo-text">
                Ubah Foto
              </label>
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                style={{ display: "none" }}
              />
            </div>
          )}
        </div>

        {isEditing ? (
          <>
            <input
              type="text"
              value={userData.name}
              onChange={(e) => setUserData({ ...userData, name: e.target.value })}
              className="edit-input"
              placeholder="Nama Lengkap"
            />
            <input
              type="email"
              value={userData.email}
              onChange={(e) => setUserData({ ...userData, email: e.target.value })}
              className="edit-input"
              placeholder="Email"
            />
          </>
        ) : (
          <>
            <h2>{userData.name}</h2>
            <p>{userData.email}</p>
          </>
        )}
      </div>

      {/* === Info Dasar === */}
      <div className="user-info">
        <div className="info-item">
          <h4>Peran</h4>
          <p>{userData.role}</p>
        </div>
        <div className="info-item">
          <h4>Bergabung Sejak</h4>
          <p>{userData.joined}</p>
        </div>
      </div>

      {/* === Statistik === */}
      <div className="user-stats">
        <div className="stat-card">
          <h3>{userData.storiesCount}</h3>
          <p>Cerita Dibagikan</p>
        </div>
        <div className="stat-card">
          <h3>{userData.likesCount}</h3>
          <p>Dukungan Diterima ❤️</p>
        </div>
      </div>

      {/* === Tombol Aksi === */}
      <div className="user-actions">
        {isEditing ? (
          <>
            <button className="save-btn" onClick={handleSave}>
              Simpan Perubahan
            </button>
            <button
              className="cancel-btn"
              onClick={() => setIsEditing(false)}
            >
              Batal
            </button>
          </>
        ) : (
          <>
            <button className="edit-btn" onClick={handleEdit}>
              Edit Profil
            </button>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default User;