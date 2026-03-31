import { useState } from "react";

import AdminLayout from "../components/adminLayout";

import "../styles/admin.css";
import "../styles/adminDashboard.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboard() {

  /* =========================
     HERO STATE
  ========================= */
  const [heroTitle, setHeroTitle] = useState("Bersama Wujudkan Dunia yang Setara");

  const [heroDesc, setHeroDesc] = useState(
    "Kami percaya bahwa setiap individu, tanpa memandang gender, berhak mendapatkan kesempatan yang sama dalam pendidikan, pekerjaan, dan kehidupan sosial."
  );

  const [heroImage, setHeroImage] = useState("/assets/gender-equality-1.png");

  const [heroBtn, setHeroBtn] = useState("READ MORE →"); // ✅ TAMBAHAN

  /* =========================
     HIGHLIGHT STATE
  ========================= */
  const [highlightTitle, setHighlightTitle] = useState(
    "Kesetaraan Bukan Pilihan, Tapi Kebutuhan"
  );

  const [highlightImage, setHighlightImage] = useState(""); // ✅ AKTIF DIPAKAI

  const [btn1, setBtn1] = useState("Pelajari Gender Equality");
  const [btn2, setBtn2] = useState("Gabung Komunitas");

  /* =========================
     FOOTER STATE
  ========================= */
  const [footer, setFooter] = useState({
    facebook: "#",
    instagram: "#",
    twitter: "#",
    youtube: "#",
    copyright: "© 2025 GenderEqual"
  });

  const handleFooterChange = (e) => {
    setFooter({ ...footer, [e.target.name]: e.target.value });
  };

  /* =========================
     SIMPAN PERUBAHAN
  ========================= */
  const simpanPerubahan = () => {
    const data = {
      heroTitle,
      heroDesc,
      heroImage,
      heroBtn, // ✅ TAMBAHAN
      highlightTitle,
      highlightImage, // ✅ TAMBAHAN
      btn1,
      btn2,
      footer
    };

    localStorage.setItem("dashboardContent", JSON.stringify(data));

    alert("Perubahan berhasil disimpan!");
  };

  return (
    <AdminLayout title="Dashboard">

      <h2>Pengaturan Halaman Dashboard</h2>

      <div className="admin-content">

        {/* =========================
           FORM EDIT
        ========================= */}
        <div className="dashboard-form">

          <h3>Hero Section</h3>

          <div className="form-group">
            <label>Judul Hero</label>
            <input
              type="text"
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Hero</label>
            <textarea
              value={heroDesc}
              onChange={(e) => setHeroDesc(e.target.value)}
            />
          </div>

          {/* 🔥 UPLOAD HERO IMAGE */}
          <div className="form-group">
            <label>Upload Gambar Hero</label>
            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                const reader = new FileReader();

                reader.onloadend = () => {
                  setHeroImage(reader.result);
                };

                if (file) {
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>

          {/* ✅ BUTTON HERO */}
          <div className="form-group">
            <label>Text Button Hero</label>
            <input
              type="text"
              value={heroBtn}
              onChange={(e) => setHeroBtn(e.target.value)}
            />
          </div>

          <h3>Highlight Section</h3>

          <div className="form-group">
            <label>Judul Highlight</label>
            <input
              type="text"
              value={highlightTitle}
              onChange={(e) => setHighlightTitle(e.target.value)}
            />
          </div>

          {/* 🔥 UPLOAD HIGHLIGHT IMAGE */}
          <div className="form-group">
            <label>Upload Gambar Highlight</label>
            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                const reader = new FileReader();

                reader.onloadend = () => {
                  setHighlightImage(reader.result);
                };

                if (file) {
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>

          <div className="form-group">
            <label>Button 1</label>
            <input
              type="text"
              value={btn1}
              onChange={(e) => setBtn1(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Button 2</label>
            <input
              type="text"
              value={btn2}
              onChange={(e) => setBtn2(e.target.value)}
            />
          </div>

          <h3>Footer</h3>

          <input
            type="text"
            name="facebook"
            value={footer.facebook}
            onChange={handleFooterChange}
          />

          <input
            type="text"
            name="instagram"
            value={footer.instagram}
            onChange={handleFooterChange}
          />

          <input
            type="text"
            name="twitter"
            value={footer.twitter}
            onChange={handleFooterChange}
          />

          <input
            type="text"
            name="youtube"
            value={footer.youtube}
            onChange={handleFooterChange}
          />

          <input
            type="text"
            name="copyright"
            value={footer.copyright}
            onChange={handleFooterChange}
          />

          <button className="btn-simpan" onClick={simpanPerubahan}>
            Simpan Perubahan
          </button>

        </div>

        {/* =========================
           PREVIEW
        ========================= */}
        <div className="preview-section">

          <h3>Preview Dashboard User</h3>

          <div className="preview-hero">
            <h2>{heroTitle}</h2>
            <p>{heroDesc}</p>
            <img src={heroImage} alt="" width="200" />
            <button className="preview-btn">{heroBtn}</button> {/* ✅ */}
          </div>

          <div className="preview-highlight">
            <h3>{highlightTitle}</h3>

            {/* ✅ PREVIEW GAMBAR HIGHLIGHT */}
            {highlightImage && <img src={highlightImage} alt="" width="200" />}

            <div className="preview-buttons">
              <button>{btn1}</button>
              <button>{btn2}</button>
            </div>
          </div>

          <div className="preview-footer">
            <p>FB: {footer.facebook}</p>
            <p>IG: {footer.instagram}</p>
            <p>TW: {footer.twitter}</p>
            <p>YT: {footer.youtube}</p>
            <p>{footer.copyright}</p>
          </div>

        </div>

      </div>

    </AdminLayout>
  );
}