import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "./css/tuliscerita.css";
import "./css/style.css";

const TulisCerita = () => {
  const [name, setNama] = useState("");
  const [gender, setGender] = useState("");
  const [message, setCerita] = useState("");
  const [loading, setLoading] = useState(false);


  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (message.length < 10) {
      alert("Cerita minimal 10 karakter.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Silakan login terlebih dahulu.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/testimonials",
        {
          name,
          gender,
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Response:", response.data);

      alert("Terima kasih! Ceritamu berhasil dibagikan.");

      setNama("");
      setGender("");
      setCerita("");

      navigate("/testimoni");
    } catch (error) {
      console.error("Status:", error.response?.status);
      console.error("Response:", error.response?.data);
      console.error(error);

      alert(
        error.response?.data?.message || "Gagal mengirim cerita."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="tuliscerita-container">
      <div className="cerita-header">
        <h1>Bagikan Ceritamu</h1>

        <p>
          Ceritamu dapat menginspirasi orang lain untuk mendukung
          kesetaraan gender.
        </p>
      </div>

      <form
        className="tuliscerita-form"
        onSubmit={handleSubmit}
      >
        <label>Nama Kamu</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Masukkan nama kamu"
          required
        />

        <label>Gender</label>
                
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          required
        >
          <option value="">
            -- Pilih Gender --
          </option>

          <option value="female">
            Perempuan
          </option>

          <option value="male">
            Laki-laki
          </option>
        </select>

        <label>Ceritamu</label>

        <textarea
          value={message}
          onChange={(e) => setCerita(e.target.value)}
          placeholder="Tuliskan pengalaman atau pendapatmu tentang kesetaraan gender..."
          maxLength={500}
          required
        />

        <small className="char-count">
          {message.length}/500 karakter
        </small>

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? "Mengirim..." : "Submit"}
        </button>
      </form>
    </section>
  );
};

export default TulisCerita;