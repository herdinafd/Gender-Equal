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
import "./pages/css/artikel.css";
import "./pages/css/edukasiPendidikan.css";
import "./pages/css/edukasiKesetaraan.css";
import "./pages/css/edukasiKekerasan.css";
import "./pages/css/edukasiPolitik.css";
import "./pages/css/programPelatihan.css";
import "./pages/css/programEdukasi.css";
import "./pages/css/programAdvokasi.css";
import "./pages/css/programMentorship.css";
import "./pages/css/konfirmasiDonasi.css";
import "./pages/css/pembayaranLoading.css";
import "./pages/css/donasiBerhasil.css";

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

import QuizStart from "./pages/quizStart";
import QuizQuestion from "./pages/quizQuestion";
import QuizResult from "./pages/quizResult";

import Artikel1 from "./pages/artikel1";
import Artikel2 from "./pages/artikel2";
import Artikel3 from "./pages/artikel3";
import Artikel4 from "./pages/artikel4";
import Artikel5 from "./pages/artikel5";
import Artikel6 from "./pages/artikel6";
import Artikel7 from "./pages/artikel7";
import Artikel8 from "./pages/artikel8";
import Artikel9 from "./pages/artikel9";
import Artikel10 from "./pages/artikel10";
import Artikel11 from "./pages/artikel11";
import Artikel12 from "./pages/artikel12";

import EdukasiPendidikan from "./pages/edukasiPendidikan";
import EdukasiKesetaraan from "./pages/edukasiKesetaraan";
import EdukasiKekerasan from "./pages/edukasiKekerasan";
import EdukasiPolitik from "./pages/edukasiPolitik";

import ProgramPelatihan from "./pages/programPelatihan";
import ProgramEdukasi from "./pages/programEdukasi";
import ProgramAdvokasi from "./pages/programAdvokasi";
import ProgramMentorship from "./pages/programMentorship";

import KonfirmasiDonasi from "./pages/konfirmasiDonasi";
import PembayaranLoading from "./pages/pembayaranLoading";
import DonasiBerhasil from "./pages/donasiBerhasil";
import RiwayatDonasi from "./pages/riwayatDonasi";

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

          <Route path="/quiz-start" element={<QuizStart />} />
          <Route path="/quiz-question" element={<QuizQuestion />} />
          <Route path="/quiz-result" element={<QuizResult />} />

          <Route path="/artikel1" element={<Artikel1 />} />
          <Route path="/artikel2" element={<Artikel2 />} />
          <Route path="/artikel3" element={<Artikel3 />} />
          <Route path="/artikel4" element={<Artikel4 />} />
          <Route path="/artikel5" element={<Artikel5 />} />
          <Route path="/artikel6" element={<Artikel6 />} />
          <Route path="/artikel7" element={<Artikel7 />} />
          <Route path="/artikel8" element={<Artikel8 />} />
          <Route path="/artikel9" element={<Artikel9 />} />
          <Route path="/artikel10" element={<Artikel10 />} />
          <Route path="/artikel11" element={<Artikel11 />} />
          <Route path="/artikel12" element={<Artikel12 />} />

          <Route path="/pendidikan" element={<EdukasiPendidikan />} />
          <Route path="/Kesetaraan" element={<EdukasiKesetaraan />} />
          <Route path="/Kekerasan" element={<EdukasiKekerasan />} />
          <Route path="/Politik" element={<EdukasiPolitik />} />

          <Route path="/programPelatihan" element={<ProgramPelatihan />} />   
          <Route path="/programEdukasi" element={<ProgramEdukasi />} />    
          <Route path="/programAdvokasi" element={<ProgramAdvokasi />} />  
          <Route path="/programMentorship" element={<ProgramMentorship />} />

          <Route path="/konfirmasiDonasi/:id" element={<KonfirmasiDonasi />} /> 
          <Route path="/pembayaranLoading/:id" element={<PembayaranLoading />} />
          <Route path="/donasiBerhasil/:id" element={<DonasiBerhasil />} />
          <Route path="/riwayatDonasi/:id" element={<RiwayatDonasi />} />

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
