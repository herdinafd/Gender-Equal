import { useState, useEffect } from "react";
import axios from "axios";

import AdminLayout from "../components/adminLayout";
import "../styles/admin.css";
import "../styles/adminDashboard.css";

import {
    FaUsers,
    FaDonate,
    FaNewspaper,
    FaImage,
    FaSlidersH,
    FaBullhorn,
    FaStar,
    FaLink,
    FaSave,
    FaCalendarAlt,
    FaChartBar,
    FaComments,  
    FaHistory,
    FaUserPlus,
    FaCheckCircle,
} from "react-icons/fa";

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

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AdminDashboard() {

  const API = "http://localhost:5000/api";

  /* =========================
     STATE DASHBOARD CONTENT
  ========================= */
  const [content, setContent] = useState({
    hero_title: "",
    hero_desc: "",
    hero_image: "",
    highlight_title: "",
    highlight_image: "",
    btn1: "",
    btn2: "",

    quiz_title: "",
    quiz_button: "",
    preview_title: "",
    preview_button: "",
    cta_title: "",
    cta_desc: "",

    facebook: "",
    instagram: "",
    twitter: "",
    youtube: "",
    copyright: ""
  });

  const [stats, setStats] = useState({
    users: 0,
    donasi: 0,
    artikel: 0,
    testimoni: 0
  });

  /* =========================
     LOAD DATA
  ========================= */
  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(`${API}/dashboard`);

      setContent(res.data.content);
      setStats(res.data.stats);

    } catch (err) {
      console.log(err);
    }
  };

  /* =========================
     UPDATE CONTENT
  ========================= */
  const updateContent = async () => {
    try {
      await axios.put(`${API}/dashboard`, content);
      alert("Berhasil disimpan!");
      fetchDashboard();
    } catch (err) {
      console.log(err);
    }
  };

  /* =========================
   UPDATE HERO
  ========================= */
  const updateHero = async () => {
    try {
      await axios.put(`${API}/dashboard/hero`, {
        hero_title: content.hero_title,
        hero_desc: content.hero_desc,
        hero_image: content.hero_image
      });

      alert("Hero berhasil disimpan!");
    } catch (err) {
      console.log(err);
    }
  };

  /* =========================
    UPDATE PREVIEW
  ========================= */
  const updatePreview = async () => {
    await axios.put(`${API}/dashboard/preview`, {
      preview_title: content.preview_title,
      preview_button: content.preview_button
    });
    alert("Preview updated!");
  };

  /* =========================
    UPDATE CTA FULL
  ========================= */
  const updateCTAFull = async () => {
    await axios.put(`${API}/dashboard/cta-full`, {
      cta_title: content.cta_title,
      cta_desc: content.cta_desc,
      btn1: content.btn1,
      btn2: content.btn2
    });
    alert("CTA updated!");
  };

  /* =========================
    UPDATE CTA
  ========================= */
  const updateCTA = async () => {
    try {
      await axios.put(`${API}/dashboard/cta`, {
        btn1: content.btn1,
        btn2: content.btn2
      });

      alert("CTA berhasil disimpan!");
    } catch (err) {
      console.log(err);
    }
  };

  /* =========================
    UPDATE HIGHLIGHT
  ========================= */
  const updateHighlight = async () => {
    try {
      await axios.put(`${API}/dashboard/highlight`, {
        highlight_title: content.highlight_title,
        highlight_image: content.highlight_image,
        btn1: content.btn1,
        btn2: content.btn2
      });

      alert("Highlight berhasil disimpan!");
    } catch (err) {
      console.log(err);
    }
  };

  /* =========================
    UPDATE FOOTER
  ========================= */
  const updateFooter = async () => {
    try {
      await axios.put(`${API}/dashboard/footer`, {
        facebook: content.facebook,
        instagram: content.instagram,
        twitter: content.twitter,
        youtube: content.youtube,
        copyright: content.copyright
      });

      alert("Footer berhasil disimpan!");
    } catch (err) {
      console.log(err);
    }
  };

  /* =========================
    UPDATE BANNER
  ========================= */
  const updateBanner = async () => {
      try {
          await axios.put(`${API}/dashboard/banner`, {
              banner_title: content.banner_title,
              banner_desc: content.banner_desc,
              banner_image: content.banner_image,
          });

          alert("Banner berhasil disimpan!");
      } catch (err) {
          console.log(err);
      }
  };

  /* =========================
    UPDATE CAROUSEL
  ========================= */
  const updateCarousel = async () => {
      try{
          await axios.put(`${API}/dashboard/carousel`,{
              carousel_title:content.carousel_title,
              carousel_desc:content.carousel_desc,
              carousel_image:content.carousel_image
          });
          alert("Carousel berhasil disimpan!");
      }catch(err){
          console.log(err);
      }
  };

  const chartData = {

      labels:["User","Donasi","Artikel", "Testimoni"],

      datasets:[{

          label:"Jumlah",

          data:[
              stats.users,
              stats.donasi,
              stats.artikel,
              stats.testimoni,
          ],

          borderRadius:8,

          backgroundColor:[
              "#ec4899",
              "#8b5cf6",
              "#f59e0b",
              "#4CAF50",
          ],

          borderSkipped:false,

          maxBarThickness:60

      }]

  }

  /* =========================
     CHART OPTIONS
  ========================= */
  const chartOptions = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

        legend: {
            display: false
        }

    },

    scales: {

        x: {

            grid: {
                display: false
            }

        },

        y: {

            beginAtZero: true,

            ticks: {

                stepSize: 1

            }

        }

    }

};

return (

  <AdminLayout title="Dashboard">

    <div className="admin-content">

      {/* ======================================
          DASHBOARD HEADER
      ====================================== */}

      <div className="dashboard-header">

        <div className="dashboard-header-left">

        </div>

        <div className="dashboard-header-right">

          <div className="dashboard-date">

            <FaCalendarAlt />

            <span>

              {new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}

            </span>

          </div>

        </div>

      </div>

      {/* ======================================
          STATISTIC
      ====================================== */}

      <div className="stats-grid">

        {/* USER */}

        <div className="stat-card pink">

          <div className="stat-icon">
            <FaUsers />
          </div>

          <div className="stat-content">

            <span className="stat-title">
              Total User
            </span>

            <span className="stat-value">
              {stats.users}
            </span>

            <span className="stat-growth">
              +12% bulan ini
            </span>

          </div>

           <FaUsers className="stat-bg-icon" />

        </div>

        {/* DONASI */}

        <div className="stat-card blue">

          <div className="stat-icon">
            <FaDonate />
          </div>

          <div className="stat-content">

            <span className="stat-title">
              Total Donasi
            </span>

            <span className="stat-value">
              Rp {stats.donasi}
            </span>

            <span className="stat-growth">
              +8% bulan ini
            </span>

          </div>

          <FaDonate className="stat-bg-icon" />

        </div>

        {/* ARTIKEL */}

        <div className="stat-card orange">

          <div className="stat-icon">
            <FaNewspaper />
          </div>

          <div className="stat-content">

            <span className="stat-title">
              Artikel
            </span>

            <span className="stat-value">
              {stats.artikel}
            </span>

            <span className="stat-growth">
              +3 artikel
            </span>

          </div>

           <FaNewspaper className="stat-bg-icon" />

        </div>

        {/* TESTIMONI */}

        <div className="stat-card green">

          <div className="stat-icon">
            <FaComments />
          </div>

          <div className="stat-content">

            <span className="stat-title">
              Testimoni
            </span>

            <span className="stat-value">
              {stats.testimoni}
            </span>

            <span className="stat-growth">
              +5 minggu ini
            </span>

          </div>

          <FaComments className="stat-bg-icon" />

        </div>

      </div>

      {/* ======================================
          DASHBOARD GRID
      ====================================== */}
      <div className="dashboard-grid">

        {/* ======================================
            LEFT CONTENT
        ====================================== */}
        <div className="dashboard-left">

          {/* ======================================
              CHART
          ====================================== */}

          <div className="chart-card">

            <div className="card-header">

              <div className="card-header-left">

                <div className="card-icon purple">
                  <FaChartBar />
                </div>

                <div className="card-title">

                  <h3>
                    Statistik Website
                  </h3>

                  <p>
                    Data Website Gender Equal
                  </p>

                </div>

              </div>

              <select
                className="chart-filter"
                defaultValue="2026"
              >

                <option value="2026">
                  Tahun 2026
                </option>

                <option value="2025">
                  Tahun 2025
                </option>

                <option value="2024">
                  Tahun 2024
                </option>

              </select>

            </div>

            <div className="chart-wrapper">

              <Bar
                data={chartData}
                options={chartOptions}
              />

            </div>

          </div>

          {/* ======================================================
              HERO EDITOR
          ====================================================== */}

          <div className="dashboard-card">

              <div className="card-header">

                  <div className="card-header-left">

                      <div className="card-icon pink">
                          <FaImage />
                      </div>

                      <div>

                          <h3>Hero Section</h3>

                          <p>
                              Kelola konten utama halaman dashboard
                              Gender Equal.
                          </p>

                      </div>

                  </div>

              </div>

              <div className="card-body">

                  <div className="hero-editor">

                    <div className="dashboard-left">
                      
                      <div className="bottom-grid">
                        
                        <div className="cms-grid">

                          <div className="cms-card">

                              <div className="card-header">

                                  <div className="card-header-left">

                                      <div className="card-icon blue">
                                          <FaLink />
                                      </div>

                                      <div>

                                          <h3>CTA Button</h3>

                                          <p>
                                              Kelola tombol utama pada Hero Section
                                              halaman Dashboard.
                                          </p>

                                      </div>

                                  </div>

                              </div>

                              <div className="card-body">

                                  <div className="form-group">

                                      <label>
                                          Button Pertama
                                      </label>

                                      <input
                                          type="text"
                                          placeholder="Contoh : Donasi Sekarang"
                                          value={content.btn1}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  btn1:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  <div className="form-group">

                                      <label>
                                          Button Kedua
                                      </label>

                                      <input
                                          type="text"
                                          placeholder="Contoh : Pelajari Lebih Lanjut"
                                          value={content.btn2}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  btn2:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  <div
                                      style={{
                                          display:"flex",
                                          gap:"14px",
                                          marginTop:"10px",
                                          marginBottom:"25px",
                                          flexWrap:"wrap"
                                      }}
                                  >

                                      <button
                                          type="button"
                                          className="btn-primary"
                                          style={{
                                              flex:1
                                          }}
                                      >
                                          {content.btn1 || "Donasi Sekarang"}
                                      </button>

                                      <button
                                          type="button"
                                          className="btn-secondary"
                                          style={{
                                              flex:1
                                          }}
                                      >
                                          {content.btn2 || "Pelajari Lebih Lanjut"}
                                      </button>

                                  </div>

                                  <button
                                      className="btn-save"
                                      onClick={updateCTA}
                                  >

                                      <FaSave
                                          style={{
                                              marginRight:"8px"
                                          }}
                                      />

                                      Simpan CTA Button

                                  </button>

                              </div>

                          </div>

                          <div className="cms-card">

                              <div className="card-header">

                                  <div className="card-header-left">

                                      <div className="card-icon green">
                                          <FaLink />
                                      </div>

                                      <div>

                                          <h3>Footer Website</h3>

                                          <p>
                                              Kelola informasi media sosial dan copyright
                                              website Gender Equal.
                                          </p>

                                      </div>

                                  </div>

                              </div>

                              <div className="card-body">

                                  {/* ================= FACEBOOK ================= */}

                                  <div className="form-group">

                                      <label>Facebook</label>

                                      <input
                                          type="text"
                                          placeholder="https://facebook.com/..."
                                          value={content.facebook}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  facebook:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* ================= INSTAGRAM ================= */}

                                  <div className="form-group">

                                      <label>Instagram</label>

                                      <input
                                          type="text"
                                          placeholder="https://instagram.com/..."
                                          value={content.instagram}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  instagram:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* ================= X / TWITTER ================= */}

                                  <div className="form-group">

                                      <label>Twitter / X</label>

                                      <input
                                          type="text"
                                          placeholder="https://x.com/..."
                                          value={content.twitter}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  twitter:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* ================= YOUTUBE ================= */}

                                  <div className="form-group">

                                      <label>YouTube</label>

                                      <input
                                          type="text"
                                          placeholder="https://youtube.com/..."
                                          value={content.youtube}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  youtube:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* ================= COPYRIGHT ================= */}

                                  <div className="form-group">

                                      <label>Copyright</label>

                                      <input
                                          type="text"
                                          placeholder="© 2026 Gender Equal"
                                          value={content.copyright}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  copyright:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* ================= PREVIEW ================= */}

                                  <div
                                      style={{
                                          marginTop:"10px",
                                          marginBottom:"25px",
                                          padding:"18px",
                                          borderRadius:"16px",
                                          background:"#f8fafc",
                                          border:"1px solid #e5e7eb"
                                      }}
                                  >

                                      <h5
                                          style={{
                                              marginBottom:"15px",
                                              color:"#374151",
                                              fontSize:"15px",
                                              fontWeight:600
                                          }}
                                      >
                                          Preview Footer
                                      </h5>

                                      <div
                                          style={{
                                              display:"flex",
                                              flexDirection:"column",
                                              gap:"10px",
                                              fontSize:"14px",
                                              color:"#64748b"
                                          }}
                                      >

                                          <span>
                                              📘 {content.facebook || "Facebook"}
                                          </span>

                                          <span>
                                              📷 {content.instagram || "Instagram"}
                                          </span>

                                          <span>
                                              🐦 {content.twitter || "Twitter / X"}
                                          </span>

                                          <span>
                                              ▶️ {content.youtube || "YouTube"}
                                          </span>

                                          <hr
                                              style={{
                                                  border:"none",
                                                  borderTop:"1px solid #e5e7eb",
                                                  margin:"8px 0"
                                              }}
                                          />

                                          <strong
                                              style={{
                                                  color:"#334155"
                                              }}
                                          >
                                              {content.copyright ||
                                                  "© 2026 Gender Equal"}
                                          </strong>

                                      </div>

                                  </div>

                                  {/* ================= BUTTON ================= */}

                                  <button
                                      className="btn-save"
                                      onClick={updateFooter}
                                  >

                                      <FaSave
                                          style={{
                                              marginRight:"8px"
                                          }}
                                      />

                                      Simpan Footer

                                  </button>

                              </div>

                          </div>

                          {/* =========================================================
                              CMS CARD
                              BANNER MANAGEMENT
                          ========================================================= */}

                          <div className="cms-card">

                              <div className="card-header">

                                  <div className="card-header-left">

                                      <div className="card-icon orange">
                                          <FaImage />
                                      </div>

                                      <div>

                                          <h3>Banner Website</h3>

                                          <p>
                                              Kelola banner utama yang ditampilkan pada
                                              halaman Dashboard Gender Equal.
                                          </p>

                                      </div>

                                  </div>

                              </div>

                              <div className="card-body">

                                  {/* =========================
                                      JUDUL BANNER
                                  ========================= */}

                                  <div className="form-group">

                                      <label>Judul Banner</label>

                                      <input
                                          type="text"
                                          placeholder="Masukkan judul banner..."
                                          value={content.banner_title || ""}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  banner_title:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* =========================
                                      SUBTITLE
                                  ========================= */}

                                  <div className="form-group">

                                      <label>Deskripsi Banner</label>

                                      <textarea
                                          rows={4}
                                          placeholder="Masukkan deskripsi banner..."
                                          value={content.banner_desc || ""}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  banner_desc:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* =========================
                                      UPLOAD IMAGE
                                  ========================= */}

                                  <div className="form-group">

                                      <label>Upload Banner</label>

                                      <input
                                          type="file"
                                          accept="image/*"
                                          onChange={(e)=>{

                                              if(!e.target.files[0]) return;

                                              const reader=new FileReader();

                                              reader.onloadend=()=>{

                                                  setContent({

                                                      ...content,

                                                      banner_image:reader.result

                                                  });

                                              };

                                              reader.readAsDataURL(
                                                  e.target.files[0]
                                              );

                                          }}
                                      />

                                  </div>

                                  {/* =========================
                                      IMAGE PREVIEW
                                  ========================= */}

                                  {content.banner_image && (

                                      <div className="image-preview">

                                          <img
                                              src={content.banner_image}
                                              alt="Banner Preview"
                                          />

                                      </div>

                                  )}

                                  {/* =========================
                                      LIVE PREVIEW
                                  ========================= */}

                                  <div
                                      style={{
                                          marginTop:20,
                                          padding:20,
                                          borderRadius:18,
                                          background:"#f8fafc",
                                          border:"1px solid #e5e7eb"
                                      }}
                                  >

                                      <small
                                          style={{
                                              color:"#64748b",
                                              fontWeight:600
                                          }}
                                      >
                                          Preview Banner
                                      </small>

                                      <h4
                                          style={{
                                              marginTop:10,
                                              marginBottom:10,
                                              color:"#1e293b"
                                          }}
                                      >
                                          {content.banner_title ||
                                              "Judul Banner"}
                                      </h4>

                                      <p
                                          style={{
                                              color:"#64748b",
                                              fontSize:14,
                                              lineHeight:1.6
                                          }}
                                      >
                                          {content.banner_desc ||
                                              "Deskripsi Banner akan muncul di sini."}
                                      </p>

                                  </div>

                                  {/* =========================
                                      SAVE BUTTON
                                  ========================= */}

                                  <button
                                      className="btn-save"
                                      onClick={updateBanner}
                                  >

                                      <FaSave
                                          style={{
                                              marginRight:8
                                          }}
                                      />

                                      Simpan Banner

                                  </button>

                              </div>

                          </div>

                          {/* =========================================================
                              PART 4B-2
                              CMS CARD
                              CAROUSEL
                              (LANJUTAN)
                          ========================================================= */}

                          <div className="cms-card">

                              <div className="card-header">

                                  <div className="card-header-left">

                                      <div className="card-icon purple">
                                          <FaImage />
                                      </div>

                                      <div>

                                          <h3>Carousel Website</h3>

                                          <p>
                                              Kelola konten carousel yang ditampilkan
                                              pada halaman Dashboard Gender Equal.
                                          </p>

                                      </div>

                                  </div>

                              </div>

                              <div className="card-body">

                                  {/* =========================
                                      JUDUL
                                  ========================= */}

                                  <div className="form-group">

                                      <label>Judul Carousel</label>

                                      <input
                                          type="text"
                                          placeholder="Masukkan judul carousel..."
                                          value={content.carousel_title || ""}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  carousel_title:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* =========================
                                      DESKRIPSI
                                  ========================= */}

                                  <div className="form-group">

                                      <label>Deskripsi Carousel</label>

                                      <textarea
                                          rows={4}
                                          placeholder="Masukkan deskripsi carousel..."
                                          value={content.carousel_desc || ""}
                                          onChange={(e)=>
                                              setContent({
                                                  ...content,
                                                  carousel_desc:e.target.value
                                              })
                                          }
                                      />

                                  </div>

                                  {/* =========================
                                      GAMBAR
                                  ========================= */}

                                  <div className="form-group">

                                      <label>Upload Gambar Carousel</label>

                                      <input
                                          type="file"
                                          accept="image/*"
                                          onChange={(e)=>{

                                              if(!e.target.files[0]) return;

                                              const reader = new FileReader();

                                              reader.onloadend = ()=>{

                                                  setContent({

                                                      ...content,

                                                      carousel_image:reader.result

                                                  });

                                              };

                                              reader.readAsDataURL(
                                                  e.target.files[0]
                                              );

                                          }}
                                      />

                                  </div>

                                  {/* =========================
                                      PREVIEW IMAGE
                                  ========================= */}

                                  {content.carousel_image && (

                                      <div className="image-preview">

                                          <img
                                              src={content.carousel_image}
                                              alt="Carousel Preview"
                                          />

                                      </div>

                                  )}

                                  {/* =========================
                                      LIVE PREVIEW
                                  ========================= */}

                                  <div
                                      style={{
                                          marginTop:20,
                                          padding:20,
                                          borderRadius:18,
                                          background:"#f8fafc",
                                          border:"1px solid #e5e7eb"
                                      }}
                                  >

                                      <small
                                          style={{
                                              color:"#64748b",
                                              fontWeight:600
                                          }}
                                      >
                                          Preview Carousel
                                      </small>

                                      <h4
                                          style={{
                                              marginTop:10,
                                              marginBottom:10,
                                              color:"#1e293b"
                                          }}
                                      >
                                          {content.carousel_title ||
                                              "Judul Carousel"}
                                      </h4>

                                      <p
                                          style={{
                                              color:"#64748b",
                                              fontSize:14,
                                              lineHeight:1.6
                                          }}
                                      >
                                          {content.carousel_desc ||
                                              "Deskripsi Carousel akan muncul di sini."}
                                      </p>

                                  </div>

                                  {/* =========================
                                      SAVE
                                  ========================= */}

                                  <button
                                      className="btn-save"
                                      onClick={updateCarousel}
                                  >

                                      <FaSave
                                          style={{
                                              marginRight:8
                                          }}
                                      />

                                      Simpan Carousel

                                  </button>

                              </div>

                          </div>

                      </div>

                    </div>  

                        {/* ======================================================
                            LEFT
                        ====================================================== */}

                        <div className="bottom-left">

                            {/* ==================================================
                                PREVIEW SLIDER
                            ================================================== */}

                            <div className="dashboard-card">

                                <div className="card-header">

                                    <div className="card-header-left">

                                        <div className="card-icon purple">

                                            <FaSlidersH />

                                        </div>

                                        <div>

                                            <h3>Preview Slider</h3>

                                            <p>
                                                Kelola judul dan tombol preview.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                <div className="card-body">

                                    <div className="form-group">

                                        <label>

                                            Judul Preview

                                        </label>

                                        <input
                                            type="text"
                                            value={content.preview_title}
                                            placeholder="Masukkan judul..."
                                            onChange={(e)=>

                                                setContent({

                                                    ...content,

                                                    preview_title:e.target.value

                                                })

                                            }
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>

                                            Tombol Preview

                                        </label>

                                        <input
                                            type="text"
                                            value={content.preview_button}
                                            placeholder="Masukkan teks tombol..."
                                            onChange={(e)=>

                                                setContent({

                                                    ...content,

                                                    preview_button:e.target.value

                                                })

                                            }
                                        />

                                    </div>

                                    <button
                                        className="btn-save"
                                        onClick={updatePreview}
                                    >

                                        <FaSave />

                                        Simpan Preview

                                    </button>

                                </div>

                            </div>

                            {/* ==================================================
                                CTA SECTION
                            ================================================== */}

                            <div className="dashboard-card">

                                <div className="card-header">

                                    <div className="card-header-left">

                                        <div className="card-icon orange">

                                            <FaBullhorn />

                                        </div>

                                        <div>

                                            <h3>

                                                CTA Section

                                            </h3>

                                            <p>

                                                Kelola Call To Action dashboard.

                                            </p>

                                        </div>

                                    </div>

                                </div>

                                <div className="card-body">

                                    <div className="form-group">

                                        <label>

                                            Judul CTA

                                        </label>

                                        <input
                                            type="text"
                                            value={content.cta_title}
                                            placeholder="Masukkan judul..."
                                            onChange={(e)=>

                                                setContent({

                                                    ...content,

                                                    cta_title:e.target.value

                                                })

                                            }
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>

                                            Deskripsi CTA

                                        </label>

                                        <textarea

                                            rows={5}

                                            value={content.cta_desc}

                                            placeholder="Masukkan deskripsi..."

                                            onChange={(e)=>

                                                setContent({

                                                    ...content,

                                                    cta_desc:e.target.value

                                                })

                                            }

                                        />

                                    </div>

                                    <button

                                        className="btn-save"

                                        onClick={updateCTAFull}

                                    >

                                        <FaSave />

                                        Simpan CTA

                                    </button>

                                </div>

                            </div>

                        </div>

                        {/* ======================================================
                            RIGHT
                        ====================================================== */}

                        <div className="bottom-right">

                            {/* ==================================================
                                HIGHLIGHT
                            ================================================== */}

                            <div className="dashboard-card">

                                <div className="card-header">

                                    <div className="card-header-left">

                                        <div className="card-icon yellow">

                                            <FaStar />

                                        </div>

                                        <div>

                                            <h3>

                                                Highlight Section

                                            </h3>

                                            <p>

                                                Kelola gambar highlight website.

                                            </p>

                                        </div>

                                    </div>

                                </div>

                                <div className="card-body">

                                    <div className="form-group">

                                        <label>

                                            Judul Highlight

                                        </label>

                                        <input

                                            type="text"

                                            value={content.highlight_title}

                                            placeholder="Masukkan judul..."

                                            onChange={(e)=>

                                                setContent({

                                                    ...content,

                                                    highlight_title:e.target.value

                                                })

                                            }

                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>

                                            Upload Highlight

                                        </label>

                                        <input

                                            type="file"

                                            accept="image/*"

                                            onChange={(e)=>{

                                                if(!e.target.files[0]) return;

                                                const reader=new FileReader();

                                                reader.onloadend=()=>{

                                                    setContent({

                                                        ...content,

                                                        highlight_image:reader.result

                                                    });

                                                };

                                                reader.readAsDataURL(e.target.files[0]);

                                            }}

                                        />

                                    </div>

                                    {content.highlight_image && (

                                        <div className="image-preview">

                                            <img

                                                src={content.highlight_image}

                                                alt="Highlight"

                                            />

                                        </div>

                                    )}

                                    <button

                                        className="btn-save"

                                        onClick={updateHighlight}

                                    >

                                        <FaSave />

                                        Simpan Highlight

                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                      {/* ==========================================
                          HERO PREVIEW
                      =========================================== */}

                      <div className="hero-preview">

                          {content.hero_image ? (

                              <img
                                  src={content.hero_image}
                                  alt="Hero Preview"
                              />

                          ) : (

                              <div
                                  style={{
                                      width: "100%",
                                      textAlign: "center",
                                      color: "#94a3b8",
                                      display: "flex",
                                      flexDirection: "column",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      gap: "16px",
                                      minHeight: "360px",
                                  }}
                              >

                                  <FaImage
                                      size={70}
                                      color="#CBD5E1"
                                  />

                                  <div>

                                      <h3
                                          style={{
                                              marginBottom: 8,
                                              color: "#475569",
                                          }}
                                      >
                                          Preview Hero
                                      </h3>

                                      <p>

                                          Upload gambar untuk melihat
                                          preview Hero Section.

                                      </p>

                                  </div>

                              </div>

                          )}

                      </div>

                      {/* ==========================================
                          HERO FORM
                      =========================================== */}

                      <div className="hero-form">

                          <div className="form-group">

                              <label>
                                  Judul Hero
                              </label>

                              <input
                                  type="text"
                                  placeholder="Masukkan judul hero..."
                                  value={content.hero_title}
                                  onChange={(e) =>
                                      setContent({
                                          ...content,
                                          hero_title:
                                              e.target.value,
                                      })
                                  }
                              />

                          </div>

                          <div className="form-group">

                              <label>
                                  Deskripsi Hero
                              </label>

                              <textarea
                                  rows={6}
                                  placeholder="Masukkan deskripsi hero..."
                                  value={content.hero_desc}
                                  onChange={(e) =>
                                      setContent({
                                          ...content,
                                          hero_desc:
                                              e.target.value,
                                      })
                                  }
                              />

                          </div>

                          {/* ======================================
                              UPLOAD IMAGE
                          ====================================== */}

                          <div className="form-group">

                              <label>
                                  Upload Gambar Hero
                              </label>

                              <div className="file-upload">

                                  <div className="file-info">

                                      {content.hero_image ? (

                                          <img
                                              src={content.hero_image}
                                              alt="Hero"
                                          />

                                      ) : (

                                          <FaImage
                                              size={34}
                                              color="#8b5cf6"
                                          />

                                      )}

                                      <div>

                                          <div className="file-name">
                                              {content.hero_image
                                                  ? "hero-image.jpg"
                                                  : "Belum ada gambar"}
                                          </div>

                                          <div className="file-size">
                                              JPG • PNG • WEBP
                                          </div>

                                      </div>

                                  </div>

                                  <label
                                      htmlFor="heroUpload"
                                      className="btn-upload"
                                  >

                                      Upload

                                  </label>

                                  <input
                                      id="heroUpload"
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) => {

                                          if (!e.target.files[0])
                                              return;

                                          const reader =
                                              new FileReader();

                                          reader.onloadend = () => {

                                              setContent({
                                                  ...content,
                                                  hero_image:
                                                      reader.result,
                                              });

                                          };

                                          reader.readAsDataURL(
                                              e.target.files[0]
                                          );

                                      }}
                                  />

                              </div>

                          </div>

                          {/* ======================================
                              MINI PREVIEW
                          ====================================== */}

                          {content.hero_image && (

                              <div className="image-preview">
                                  <img
                                      src={content.hero_image}
                                      alt="Preview"
                                  />
                              </div>

                          )}

                          {/* ======================================
                              BUTTON
                          ====================================== */}

                          <button
                              className="btn-save"
                              onClick={updateHero}
                          >

                              <FaSave
                                  style={{
                                      marginRight: 8,
                                  }}
                              />

                              Simpan Hero Section

                          </button>

                      </div>

                  </div>

              </div>

          </div>
          
        </div>

        {/* =========================================================
            DASHBOARD RIGHT
        ========================================================= */}

        <div className="dashboard-right">

            {/* =====================================================
                RECENT ACTIVITY
            ===================================================== */}

            <div className="activity-card">

                {/* HEADER */}

                <div className="activity-header">

                    <div className="card-title">

                        <div className="card-icon pink">
                            <FaHistory />
                        </div>

                        <div>

                            <h3>Recent Activity</h3>

                            <p>
                                Aktivitas terbaru pada CMS Gender Equal
                            </p>

                        </div>

                    </div>

                    <span className="activity-badge">
                        Live
                    </span>

                </div>

                {/* LIST */}

                <div className="activity-list">

                    {/* ITEM 1 */}

                    <div className="activity-item">

                        <div className="activity-icon pink">

                            <FaUserPlus />

                        </div>

                        <div className="activity-content">

                            <h4>
                                Pengguna Baru
                            </h4>

                            <p>
                                Seorang pengguna baru berhasil melakukan registrasi.
                            </p>

                            <span className="activity-time">
                                5 menit yang lalu
                            </span>

                        </div>

                    </div>

                    {/* ITEM 2 */}

                    <div className="activity-item">

                        <div className="activity-icon purple">

                            <FaDonate />

                        </div>

                        <div className="activity-content">

                            <h4>
                                Donasi Masuk
                            </h4>

                            <p>

                                Donasi sebesar
                                <strong>
                                    {" "}Rp 500.000
                                </strong>
                                {" "}berhasil diterima.

                            </p>

                            <span className="activity-time">
                                20 menit yang lalu
                            </span>

                        </div>

                    </div>

                    {/* ITEM 3 */}

                    <div className="activity-item">

                        <div className="activity-icon orange">

                            <FaNewspaper />

                        </div>

                        <div className="activity-content">

                            <h4>
                                Artikel Dipublikasikan
                            </h4>

                            <p>

                                Admin menambahkan artikel edukasi baru
                                mengenai kesetaraan gender.

                            </p>

                            <span className="activity-time">
                                1 jam yang lalu
                            </span>

                        </div>

                    </div>

                    {/* ITEM 4 */}

                    <div className="activity-item">

                        <div className="activity-icon green">

                            <FaComments />

                        </div>

                        <div className="activity-content">

                            <h4>
                                Testimoni Baru
                            </h4>

                            <p>

                                Testimoni pengguna berhasil dipublikasikan.

                            </p>

                            <span className="activity-time">
                                2 jam yang lalu
                            </span>

                        </div>

                    </div>

                    {/* ITEM 5 */}

                    <div className="activity-item">

                        <div className="activity-icon blue">

                            <FaImage />

                        </div>

                        <div className="activity-content">

                            <h4>
                                Hero Banner Diperbarui
                            </h4>

                            <p>

                                Gambar hero pada halaman dashboard telah
                                diperbarui.

                            </p>

                            <span className="activity-time">
                                Hari ini
                            </span>

                        </div>

                    </div>

                    {/* ITEM 6 */}

                    <div className="activity-item">

                        <div className="activity-icon success">

                            <FaCheckCircle />

                        </div>

                        <div className="activity-content">

                            <h4>
                                Backup Database
                            </h4>

                            <p>

                                Backup otomatis berhasil dijalankan tanpa
                                kendala.

                            </p>

                            <span className="activity-time">
                                Kemarin
                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* ===== PART 5B AKAN DILETAKKAN DI SINI ===== */}

            <div className="side-card">

                <div className="card-header">

                    <div className="card-title">

                        <h3>Statistik Website</h3>

                        <p>Ringkasan performa sistem CMS</p>

                    </div>

                </div>

                <div className="card-body">

                    {/* ===== USER ===== */}

                    <div className="mini-stat">

                        <div className="mini-stat-info">

                            <span>Total User</span>

                            <strong>{stats.users}</strong>

                        </div>

                        <span className="badge success">
                            Aktif
                        </span>

                    </div>

                    <div className="progress">

                        <div
                            className="progress-bar pink"
                            style={{ width: "88%" }}
                        />

                    </div>

                    {/* ===== DONASI ===== */}

                    <div className="mini-stat">

                        <div className="mini-stat-info">

                            <span>Total Donasi</span>

                            <strong>

                                Rp {Number(stats.donasi).toLocaleString("id-ID")}

                            </strong>

                        </div>

                        <span className="badge purple">

                            Naik

                        </span>

                    </div>

                    <div className="progress">

                        <div
                            className="progress-bar purple"
                            style={{ width: "74%" }}
                        />

                    </div>

                    {/* ===== ARTIKEL ===== */}

                    <div className="mini-stat">

                        <div className="mini-stat-info">

                            <span>Artikel</span>

                            <strong>

                                {stats.artikel}

                            </strong>

                        </div>

                        <span className="badge warning">

                            Update

                        </span>

                    </div>

                    <div className="progress">

                        <div
                            className="progress-bar orange"
                            style={{ width: "65%" }}
                        />

                    </div>

                    {/* ===== TESTIMONI ===== */}

                    <div className="mini-stat">

                        <div className="mini-stat-info">

                            <span>Testimoni</span>

                            <strong>

                                {stats.testimoni}

                            </strong>

                        </div>

                        <span className="badge info">

                            Baru

                        </span>

                    </div>

                    <div className="progress">

                        <div
                            className="progress-bar green"
                            style={{ width: "82%" }}
                        />

                    </div>

                </div>

            </div>

            {/* ==========================================================
                SIDE CARD - QUICK INFO
            ========================================================== */}

            <div className="side-card">

                <div className="card-header">

                    <div className="card-title">

                        <h3>Quick Info</h3>

                        <p>Status Website Gender Equal</p>

                    </div>

                </div>

                <div className="card-body">

                    <div className="mini-stat">

                        <div className="mini-stat-info">

                            <span>Status Server</span>

                            <strong>

                                Online

                            </strong>

                        </div>

                        <span className="badge success">

                            Running

                        </span>

                    </div>

                    <div className="progress">

                        <div
                            className="progress-bar green"
                            style={{ width: "100%" }}
                        />

                    </div>

                    <div className="mini-stat">

                        <div className="mini-stat-info">

                            <span>Database</span>

                            <strong>

                                Connected

                            </strong>

                        </div>

                        <span className="badge success">

                            MySQL

                        </span>

                    </div>

                    <div className="progress">

                        <div
                            className="progress-bar blue"
                            style={{ width: "96%" }}
                        />

                    </div>

                    <div className="mini-stat">

                        <div className="mini-stat-info">

                            <span>Backend API</span>

                            <strong>

                                Express.js

                            </strong>

                        </div>

                        <span className="badge purple">

                            Active

                        </span>

                    </div>

                    <div className="progress">

                        <div
                            className="progress-bar purple"
                            style={{ width: "94%" }}
                        />

                    </div>

                    <div className="mini-stat">

                        <div className="mini-stat-info">

                            <span>Frontend</span>

                            <strong>

                                React.js

                            </strong>

                        </div>

                        <span className="badge info">

                            Stable

                        </span>

                    </div>

                    <div className="progress">

                        <div
                            className="progress-bar pink"
                            style={{ width: "98%" }}
                        />

                    </div>

                </div>

            </div>
            
            {/* ==========================================================
                DASHBOARD FOOTER
            ========================================================== */}

            <div className="dashboard-footer">

                <div className="footer-left">

                    <div className="footer-logo">

                        <FaChartBar />

                    </div>

                    <div className="footer-content">

                        <h4>Gender Equal CMS Dashboard</h4>

                        <p>
                            Content Management System untuk mengelola seluruh
                            konten Website Gender Equal.
                        </p>

                    </div>

                </div>

                <div className="footer-right">

                    <div className="footer-item">

                        <span className="footer-label">
                            Versi
                        </span>

                        <strong>
                            v1.0.0
                        </strong>

                    </div>

                    <div className="footer-divider"></div>

                    <div className="footer-item">

                        <span className="footer-label">
                            Framework
                        </span>

                        <strong>
                            React + Express
                        </strong>

                    </div>

                    <div className="footer-divider"></div>

                    <div className="footer-item">

                        <span className="footer-label">
                            Database
                        </span>

                        <strong>
                            MySQL
                        </strong>

                    </div>

                </div>

            </div>

          </div>

      </div>

    </div>

  </AdminLayout>
);

}