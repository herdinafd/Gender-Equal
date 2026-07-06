import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import "./css/style.css";
import "./css/konfirmasiDonasi.css";

export default function KonfirmasiDonasi() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [donation, setDonation] = useState(null);

  const [loading, setLoading] = useState(true);

  const [processing, setProcessing] = useState(false);

  /* =====================================
      GET DONATION
  ===================================== */

  useEffect(() => {

    fetchDonation();

  }, [id]);

  const fetchDonation = async () => {

    const token = localStorage.getItem("token");

    if (!token) {

      alert("Silakan login terlebih dahulu.");

      navigate("/login");

      return;

    }

    try {

      const res = await axios.get(
        `http://localhost:5000/api/donations/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDonation(res.data.donation);

    } catch (err) {

      console.error(err);

      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
        "Data donasi tidak ditemukan."
      );

      navigate("/donasi");

    } finally {

      setLoading(false);

    }

  };

  /* =====================================
      HANDLE PAY
  ===================================== */

  const handlePay = async () => {

    const token = localStorage.getItem("token");

    if (!token) {

      alert("Silakan login terlebih dahulu.");

      navigate("/login");

      return;

    }

    try {

      setProcessing(true);

      await axios.put(
        `http://localhost:5000/api/donations/${id}/pay`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate(`/pembayaranLoading/${id}`);

    } catch (err) {

      console.error(err);

      alert(
        err.response?.data?.message ||
        "Gagal memproses pembayaran."
      );

      setProcessing(false);

    }

  };

  /* =====================================
      LOADING
  ===================================== */

  if (loading) {

    return (

      <div className="konfirmasi-loading">

        Memuat data donasi...

      </div>

    );

  }

  /* =====================================
      PAGE
  ===================================== */

  return (

    <div className="konfirmasi-page">

      <div className="konfirmasi-card">

        {/* ================= HEADER ================= */}

        <div className="konfirmasi-header">

          <h1>Konfirmasi Donasi</h1>

          <p>
            Periksa kembali informasi donasi Anda sebelum
            melanjutkan pembayaran.
          </p>

        </div>

        {/* ================= BODY ================= */}

        <div className="konfirmasi-body">

          <div className="konfirmasi-row">

            <span>Nama Donatur</span>

            <strong>{donation?.name || "-"}</strong>

          </div>

          <div className="konfirmasi-row">

            <span>Email</span>

            <strong>{donation?.email || "-"}</strong>

          </div>

          <div className="konfirmasi-row">

            <span>Kode Donasi</span>

            <strong>{donation?.donation_code}</strong>

          </div>

          <div className="konfirmasi-row">

            <span>Metode Pembayaran</span>

            <strong>{donation?.payment_method}</strong>

          </div>

          <div className="konfirmasi-row">

            <span>Status</span>

            <strong
              className={
                donation?.status === "success"
                  ? "success"
                  : "pending"
              }
            >
              {
                donation?.status === "success"
                  ? "Berhasil"
                  : "Pending"
              }
            </strong>

          </div>

          <div className="konfirmasi-row">

            <span>Tanggal Donasi</span>

            <strong>

              {
                donation?.created_at
                  ? new Date(
                      donation.created_at
                    ).toLocaleDateString(
                      "id-ID",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )
                  : "-"
              }

            </strong>

          </div>

          <hr />

          <div className="konfirmasi-total">

            <span>Total Pembayaran</span>

            <h2>

              {
                Number(
                  donation?.amount || 0
                ).toLocaleString(
                  "id-ID",
                  {
                    style: "currency",
                    currency: "IDR",
                  }
                )
              }

            </h2>

          </div>

        </div>

        {/* ================= FOOTER ================= */}

        <div className="konfirmasi-footer">

          <button
            className="btn-kembali"
            onClick={() => navigate("/donasi")}
          >
            ← Kembali
          </button>

          <button
            className="btn-bayar"
            onClick={handlePay}
            disabled={processing}
          >
            {
              processing
                ? "Memproses..."
                : "Bayar Sekarang"
            }
          </button>

        </div>

      </div>

    </div>

  );

}