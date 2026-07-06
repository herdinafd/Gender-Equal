import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import {
  FaCheckCircle,
  FaHistory,
  FaHome,
  FaReceipt,
  FaCalendarAlt,
  FaMoneyBillWave,
} from "react-icons/fa";

import "./css/donasiBerhasil.css";

const DonasiBerhasil = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [donation, setDonation] = useState(null);

  useEffect(() => {

    getDonation();

  }, [id]);

  const getDonation = async () => {

    try {

      const token = localStorage.getItem("token");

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

      console.log("ERROR");

      console.log(err);

      console.log(err.response);

      console.log(err.response?.status);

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

  if (loading) {

    return (
      <div className="success-loading">
        Memuat data donasi...
      </div>
    );

  }

  if (!donation) {

    return (
      <div className="success-loading">
        Data donasi tidak ditemukan.
      </div>
    );

  }

  return (

    <div className="success-page">

      <div className="success-card">

        <div className="success-icon">
          <FaCheckCircle />
        </div>

        <h1>Terima Kasih!</h1>

        <p>
          Donasi Anda berhasil diproses.
          <br />
          Terima kasih telah ikut mendukung
          terwujudnya kesetaraan gender.
        </p>

        <div className="success-information">

          <div className="success-item">

            <FaReceipt />

            <div>

              <span>Kode Donasi</span>

              <strong>
                {donation.donation_code}
              </strong>

            </div>

          </div>

          <div className="success-item">

            <FaMoneyBillWave />

            <div>

              <span>Nominal</span>

              <strong>

                {Number(donation.amount).toLocaleString(
                  "id-ID",
                  {
                    style: "currency",
                    currency: "IDR",
                  }
                )}

              </strong>

            </div>

          </div>

          <div className="success-item">

            <FaCalendarAlt />

            <div>

              <span>Tanggal</span>

              <strong>

                {new Date(
                  donation.created_at
                ).toLocaleDateString(
                  "id-ID",
                  {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  }
                )}

              </strong>

            </div>

          </div>

          <div className="success-item">

            <FaCheckCircle className="success-status-icon" />

            <div>

              <span>Status</span>

              <strong>

                {donation.status === "success"
                  ? "Berhasil"
                  : donation.status}

              </strong>

            </div>

          </div>

        </div>

        <div className="success-buttons">

          <button
            className="btn-history"
            onClick={() => navigate("/riwayatDonasi")}
          >

            <FaHistory />

            Lihat Riwayat Donasi

          </button>

          <button
            className="btn-home"
            onClick={() => navigate("/dashboard")}
          >

            <FaHome />

            Kembali ke Beranda

          </button>

        </div>

      </div>

    </div>

  );

};

export default DonasiBerhasil;