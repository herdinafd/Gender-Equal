import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/tuliscerita.css";
import "./css/style.css";
import axios from "axios"; // ✅ TAMBAHAN UNTUK API

const TulisCerita = () => {
  const [nama, setNama] = useState("");
  const [cerita, setCerita] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => { // ✅ diubah menjadi async
    e.preventDefault();

    try {
      // ✅ KIRIM DATA KE BACKEND
      await axios.post("http://localhost:5000/api/testimonials", {
        title: nama,
        content: cerita
      });

      alert(`Terima kasih ${nama}! Ceritamu telah dikirim.`);
      navigate("/testimoni");

    } catch (error) {
      console.error("Gagal mengirim cerita:", error);
      alert("Terjadi kesalahan saat mengirim cerita.");
    }
  };

  return (
    <section className="tuliscerita-container">
      <h2>Bagikan Ceritamu ✍️</h2>
      <p>Bagikan pengalaman positifmu tentang kesetaraan gender kepada dunia.</p>

      <form className="-formtuliscerita" onSubmit={handleSubmit}>
        <label>Nama Kamu</label>
        <input
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Masukkan nama kamu"
          required
        />

        <label>Ceritamu</label>
        <textarea
          value={cerita}
          onChange={(e) => setCerita(e.target.value)}
          placeholder="Tuliskan pengalaman kamu di sini..."
          required
        ></textarea>

        <button type="submit" className="submit-btn">
          Kirim Cerita
        </button>
      </form>
    </section>
  );
};

export default TulisCerita;