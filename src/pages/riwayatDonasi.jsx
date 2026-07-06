import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  FaHistory,
  FaArrowLeft,
  FaReceipt,
  FaCheckCircle,
  FaClock,
  FaMoneyBillWave,
} from "react-icons/fa";

import "./css/style.css";
import "./css/riwayatDonasi.css";

export default function RiwayatDonasi() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    getHistory();
  }, []);

  const getHistory = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/donations/history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDonations(res.data.donations);

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Gagal mengambil riwayat donasi."
      );

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div className="history-loading">
        Memuat riwayat donasi...
      </div>
    );

  }

  return (

    <div className="history-page">

      <div className="history-card">

        <div className="history-header">

          <button
            className="btn-back"
            onClick={() => navigate("/dashboard")}
          >
            <FaArrowLeft />
            Kembali
          </button>

          <h1>
            <FaHistory />
            Riwayat Donasi
          </h1>

        </div>

        {donations.length === 0 ? (

          <div className="history-empty">

            <h3>Belum ada riwayat donasi.</h3>

          </div>

        ) : (

          donations.map((item) => (

            <div
              className="history-item"
              key={item.id}
            >

              <div className="history-left">

                <FaReceipt className="history-icon" />

                <div>

                  <h3>{item.donation_code}</h3>

                  <p>

                    {new Date(item.created_at).toLocaleDateString(
                      "id-ID",
                      {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      }
                    )}

                  </p>

                </div>

              </div>

              <div className="history-right">

                <div className="history-row">

                  <FaMoneyBillWave />

                  <strong>

                    {Number(item.amount).toLocaleString(
                      "id-ID",
                      {
                        style: "currency",
                        currency: "IDR",
                      }
                    )}

                  </strong>

                </div>

                <div className="history-row">

                  {item.status === "success" ? (
                    <>
                      <FaCheckCircle color="green" />
                      <span>Berhasil</span>
                    </>
                  ) : (
                    <>
                      <FaClock color="orange" />
                      <span>Pending</span>
                    </>
                  )}

                </div>

                <div className="history-row">

                  <strong>
                    {item.payment_method}
                  </strong>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  );

}