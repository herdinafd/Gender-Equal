import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./components/adminLayout";

import AdminDashboard from "./pages/adminDashboard";
import AdminDonasi from "./pages/adminDonasi";
import AdminProgram from "./pages/adminProgram";
import AdminTestimoni from "./pages/adminTestimoni";
import AdminLaporan from "./pages/adminLaporan";
import AdminTentangkami from "./pages/adminTentangkami";
import AdminEdukasi from "./pages/adminEdukasi";
import AdminPengguna from "./pages/adminPengguna";
import Pengaturan from "./pages/pengaturan";

export default function AdminApp() {
  return (
    <Router>

      <Routes>
        
        {/* redirect root */}
        <Route path="/" element={<Navigate to="/admin/dashboard" />} />

        <Route path="/admin" element={<AdminLayout />}>

          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="donasi" element={<AdminDonasi />} />
          <Route path="program" element={<AdminProgram />} />
          <Route path="testimoni" element={<AdminTestimoni />} />
          <Route path="laporan" element={<AdminLaporan />} />
          <Route path="tentangkami" element={<AdminTentangkami />} />
          <Route path="edukasi" element={<AdminEdukasi />} />
          <Route path="pengguna" element={<AdminPengguna />} />
          <Route path="pengaturan" element={<Pengaturan />} />

        </Route>

      </Routes>

    </Router>
  );
}