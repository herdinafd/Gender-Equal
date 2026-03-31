import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminApp from "./admin/App";

/* ===============================
   CSS USER 
================================ */
import "./pages/css/dashboard.css";
import "./pages/css/register.css";
import "./pages/css/login.css";
import "./pages/css/tentangkami.css";
import "./pages/css/edukasi.css";
import "./pages/css/tokohperempuan.css";
import "./pages/css/partisipasi.css";
import "./pages/css/readmore.css";
import "./pages/css/pelajari.css";
import "./pages/css/gabung.css";
import "./pages/css/terimakasih.css";
import "./pages/css/program.css";
import "./pages/css/testimoni.css";
import "./pages/css/laporan.css";
import "./pages/css/donasi.css";
import "./pages/css/bacadetail.css";
import "./pages/css/pembayaran.css";
import "./pages/css/tuliscerita.css";
import "./pages/css/user.css";
import "./pages/css/style.css";

/* ===============================
   CSS ADMIN 
================================ */
import "./admin/styles/admin.css";
import "./admin/styles/adminDashboard.css";
import "./admin/styles/adminDonasi.css";
import "./admin/styles/adminEdukasi.css";
import "./admin/styles/adminLaporan.css";
import "./admin/styles/adminPengguna.css";
import "./admin/styles/adminProgram.css";
import "./admin/styles/adminTentangkami.css";
import "./admin/styles/adminTestimoni.css";
import "./admin/styles/pengaturan.css";

/* ===============================
   USER PAGE
================================ */
import Dashboard from "./pages/dashboard";
import Register from "./pages/register";
import Login from "./pages/login";
import TentangKami from "./pages/tentangkami";
import Edukasi from "./pages/edukasi";
import TokohPerempuan from "./pages/tokohperempuan";
import Partisipasi from "./pages/partisipasi";
import ReadMore from "./pages/readmore";
import Pelajari from "./pages/pelajari";
import Gabung from "./pages/gabung";
import TerimaKasih from "./pages/terimakasih";
import Program from "./pages/program";
import Testimoni from "./pages/testimoni";
import Laporan from "./pages/laporan";
import Donasi from "./pages/donasi";
import BacaDetail from "./pages/bacadetail";
import Pembayaran from "./pages/pembayaran";
import TulisCerita from "./pages/tuliscerita";
import User from "./pages/user";
import Navbar from "./pages/navbar";

/* ===============================
   ADMIN PAGE
================================ */
import AdminDashboard from "./admin/pages/adminDashboard";
import AdminDonasi from "./admin/pages/adminDonasi";
import AdminEdukasi from "./admin/pages/adminEdukasi";
import AdminLaporan from "./admin/pages/adminLaporan";
import AdminPengguna from "./admin/pages/adminPengguna";
import AdminProgram from "./admin/pages/adminProgram";
import AdminTentangkami from "./admin/pages/adminTentangkami";
import AdminTestimoni from "./admin/pages/adminTestimoni";
import Pengaturan from "./admin/pages/pengaturan";

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/tentangkami" element={<TentangKami />} />
          <Route path="/edukasi" element={<Edukasi />} />
          <Route path="/tokohperempuan" element={<TokohPerempuan />} />
          <Route path="/partisipasi" element={<Partisipasi />} />
          <Route path="/readmore" element={< ReadMore />} />
          <Route path="/pelajari" element={<Pelajari />} />
          <Route path="/gabung" element={<Gabung />} />
          <Route path="/terimakasih" element={<TerimaKasih />} />
          <Route path="/program" element={<Program />} />
          <Route path="/testimoni" element={<Testimoni />} />
          <Route path="/laporan" element={<Laporan />} />
          <Route path="/donasi" element={<Donasi />} />
          <Route path="/pembayaran" element={<Pembayaran />} />
          <Route path="/bacadetail" element={<BacaDetail />} />
          <Route path="/tuliscerita" element={<TulisCerita />} />
          <Route path="/user" element={<User />} />
          <Route path="/navbar" element={<Navbar />} />

          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/pengguna" element={<AdminPengguna />} />
          <Route path="/admin/donasi" element={<AdminDonasi />} />
          <Route path="/admin/program" element={<AdminProgram />} />
          <Route path="/admin/testimoni" element={<AdminTestimoni />} />
          <Route path="/admin/edukasi" element={<AdminEdukasi />} />
          <Route path="/admin/laporan" element={<AdminLaporan />} />
          <Route path="/admin/tentangkami" element={<AdminTentangkami />} />
          <Route path="/pengaturan" element={<Pengaturan />} />

          <Route path="/admin/*" element={<AdminApp />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
