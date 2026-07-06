import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/quizResult.css";

export default function QuizResult() {
  const navigate = useNavigate();

  // 🔥 ambil skor
  const [score, setScore] = useState(0);

  useEffect(() => {
    const savedScore = localStorage.getItem("quizScore");
    if (savedScore) {
      setScore(parseInt(savedScore));
    }
  }, []);

  return (
    <div className="quiz-container">
      <div className="quiz-card">

        {/* 🎉 Confetti */}
        <div className="confetti"></div>

        {/* 🎯 Ilustrasi */}
        <div className="result-image-wrapper">
          <div className="result-circle">
            <img 
              src="/assets/result_icon.png" 
              alt="result"
              className="result-image"
            />
          </div>
        </div>

        {/* SCORE */}
        <p className="score-label">Your Score</p>
        <h1 className="score-text">{score}/20</h1>

        {/* TITLE */}
        <h2 className="result-title">Congratulations!</h2>

        {/* DESC */}
        <p className="result-desc">
          Great job! Kamu sudah memahami kesetaraan gender dengan baik.
        </p>

        {/* BUTTON */}
        <button
          className="quiz-btn-main"
          onClick={() => navigate("/dashboard")}
        >
          Back to Home
        </button>

      </div>
    </div>
  );
}