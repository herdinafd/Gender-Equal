import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  FaSpinner,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";

import "./css/style.css";
import "./css/pembayaranLoading.css";

export default function PembayaranLoading() {

  const navigate = useNavigate();

  const { id } = useParams();

  const [error, setError] = useState("");

  /* ==========================================================
      SIMULASI PEMBAYARAN
  ========================================================== */

  useEffect(() => {

    const processPayment = async () => {

      try {

        // Simulasi loading 2,5 detik
        await new Promise((resolve) =>
          setTimeout(resolve, 2500)
        );

        // Ambil token login
        const token = localStorage.getItem("token");

        // Update status donasi menjadi success
        await axios.put(
          `http://localhost:5000/api/donations/${id}/pay`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // Jika berhasil pindah ke halaman sukses
        navigate(`/donasiBerhasil/${id}`);

      } catch (err) {

        /* ==========================================================
            DEBUG ERROR
        ========================================================== */

        console.log("========== PAYMENT ERROR ==========");

        console.log(err);

        console.log("Response : ", err.response);

        console.log("Status   : ", err.response?.status);

        console.log("Data     : ", err.response?.data);

        console.log("===================================");

        setError(
          err.response?.data?.message ||
          "Terjadi kesalahan saat memproses pembayaran."
        );

      }

    };

    processPayment();

  }, [id, navigate]);

  /* ==========================================================
      ERROR
  ========================================================== */

  if (error) {

    return (

      <div className="payment-loading-page">

        <div className="payment-loading-card">

          <h2>
            ❌ Pembayaran Gagal
          </h2>

          <p>{error}</p>

          <button
            className="payment-back-btn"
            onClick={() => navigate("/donasi")}
          >
            Kembali ke Donasi
          </button>

        </div>

      </div>

    );

  }

  /* ==========================================================
      UI LOADING
  ========================================================== */

  return (

    <div className="payment-loading-page">

      <div className="payment-loading-card">

        {/* ================= ICON ================= */}

        <div className="payment-loading-spinner">

          <FaSpinner />

        </div>

        {/* ================= TITLE ================= */}

        <h1>

          Sedang Memproses Pembayaran...

        </h1>

        <p>

          Mohon tunggu beberapa saat.

          <br />

          Kami sedang memverifikasi transaksi Anda
          agar pembayaran dapat diproses dengan aman.

        </p>

        {/* ================= INFO ================= */}

        <div className="payment-loading-info">

          <div className="payment-info-item">

            <FaLock />

            <span>

              Transaksi Aman

            </span>

          </div>

          <div className="payment-info-item">

            <FaCheckCircle />

            <span>

              Data Terenkripsi

            </span>

          </div>

        </div>

        {/* ================= PROGRESS ================= */}

        <div className="payment-loading-bar">

          <div className="payment-loading-progress"></div>

        </div>

        {/* ================= FOOTER ================= */}

        <small>

          Jangan menutup halaman ini...

        </small>

      </div>

    </div>

  );

}