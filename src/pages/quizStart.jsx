import React from "react";
import { useNavigate } from "react-router-dom";
import "./css/quizStart.css";

export default function QuizStart() {
  const navigate = useNavigate();

  return (
    <div className="quiz-bg">
      <div className="quiz-card start-card">

        <h2 className="quiz-title">
          💬 Gender Equality Quiz
        </h2>

        <p className="quiz-desc">
          Uji pemahaman kamu tentang kesetaraan gender dan lihat
          seberapa jauh kamu sudah memahami isu ini.
        </p>

        <div className="quiz-info">
          <div className="info-item">✔ 5 Pertanyaan</div>
          <div className="info-item">✔ Pilihan Ganda</div>
          <div className="info-item active">
            ✔ Kesempatan yang sama bagi semua gender
          </div>
        </div>
 
        <button
          className="quiz-main-btn"
          onClick={() => navigate("/quiz-question")}
        >
          Mulai Quiz 🚀
        </button>

      </div>
    </div>
  );
}