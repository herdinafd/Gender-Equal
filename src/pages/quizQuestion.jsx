import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./css/quizQuestion.css";

const questions = [
  {
    question: "Apa yang dimaksud dengan kesetaraan gender?",
    options: [
      "A. Perempuan lebih unggul",
      "B. Laki-laki lebih dominan",
      "C. Kesempatan yang sama bagi semua gender",
      "D. Hanya untuk perempuan"
    ],
    answer: 2
  },
  {
    question: "Apa tujuan utama kesetaraan gender?",
    options: [
      "A. Dominasi satu gender",
      "B. Keadilan sosial",
      "C. Membatasi perempuan",
      "D. Menghapus laki-laki"
    ],
    answer: 1
  },
  {
    question: "Apa bentuk diskriminasi gender?",
    options: [
      "A. Kesempatan kerja sama",
      "B. Upah berbeda untuk pekerjaan sama",
      "C. Pendidikan merata",
      "D. Hak setara"
    ],
    answer: 1
  },
  {
    question: "Kesetaraan gender penting karena?",
    options: [
      "A. Mengurangi konflik",
      "B. Meningkatkan ekonomi",
      "C. Adil untuk semua",
      "D. Semua benar"
    ],
    answer: 3
  },
  {
    question: "Apa itu stereotip gender?",
    options: [
      "A. Pandangan netral",
      "B. Persepsi tetap terhadap gender",
      "C. Kesempatan sama",
      "D. Hukum negara"
    ],
    answer: 1
  },
  {
    question: "Hak pendidikan berlaku untuk?",
    options: [
      "A. Laki-laki saja",
      "B. Perempuan saja",
      "C. Semua gender",
      "D. Anak saja"
    ],
    answer: 2
  },
  {
    question: "Contoh kesetaraan di kerja?",
    options: [
      "A. Upah sama",
      "B. Diskriminasi",
      "C. Tidak promosi perempuan",
      "D. Bias gender"
    ],
    answer: 0
  },
  {
    question: "Apa itu patriarki?",
    options: [
      "A. Sistem netral",
      "B. Dominasi laki-laki",
      "C. Kesetaraan",
      "D. Hukum"
    ],
    answer: 1
  },
  {
    question: "Kesetaraan gender di politik?",
    options: [
      "A. Perempuan dilarang",
      "B. Kesempatan sama",
      "C. Laki-laki dominan",
      "D. Tidak penting"
    ],
    answer: 1
  },
  {
    question: "Peran pendidikan dalam gender?",
    options: [
      "A. Memperkuat stereotip",
      "B. Menghapus bias",
      "C. Membatasi",
      "D. Tidak berpengaruh"
    ],
    answer: 1
  },
  {
    question:
      "Apa yang dimaksud dengan kesetaraan gender dalam akses kesehatan?",
    options: [
      "A. Hanya perempuan yang mendapat layanan",
      "B. Semua gender mendapat akses layanan kesehatan yang sama",
      "C. Laki-laki lebih diutamakan",
      "D. Anak-anak saja yang dilayani"
    ],
    answer: 1
  },
  {
    question: "Apa peran media dalam kesetaraan gender?",
    options: [
      "A. Memperkuat stereotip",
      "B. Menyebarkan diskriminasi",
      "C. Memberikan edukasi dan kesadaran",
      "D. Mengabaikan isu gender"
    ],
    answer: 2
  },
  {
    question: "Apa yang dimaksud dengan kesenjangan gender (gender gap)?",
    options: [
      "A. Perbedaan biologis",
      "B. Perbedaan kesempatan antara gender",
      "C. Kesamaan hak",
      "D. Tidak ada perbedaan"
    ],
    answer: 1
  },
  {
    question: "Apa dampak negatif dari stereotip gender?",
    options: [
      "A. Meningkatkan keadilan",
      "B. Membatasi potensi individu",
      "C. Memberi peluang sama",
      "D. Tidak berpengaruh"
    ],
    answer: 1
  },
  {
    question: "Apa yang dimaksud dengan inklusi gender?",
    options: [
      "A. Mengutamakan satu gender",
      "B. Mengabaikan perbedaan",
      "C. Melibatkan semua gender secara adil",
      "D. Membatasi akses"
    ],
    answer: 2
  },
  {
    question:
      "Mengapa penting melibatkan perempuan dalam pengambilan keputusan?",
    options: [
      "A. Agar terlihat adil saja",
      "B. Karena kewajiban hukum",
      "C. Untuk perspektif yang lebih beragam",
      "D. Tidak penting"
    ],
    answer: 2
  },
  {
    question:
      "Apa contoh tindakan mendukung kesetaraan gender di sekolah?",
    options: [
      "A. Membatasi kegiatan perempuan",
      "B. Memberi kesempatan yang sama dalam belajar",
      "C. Memisahkan aktivitas berdasarkan gender",
      "D. Mengutamakan laki-laki"
    ],
    answer: 1
  },
  {
    question: "Apa itu pelecehan berbasis gender?",
    options: [
      "A. Candaan biasa",
      "B. Perilaku tidak sopan umum",
      "C. Tindakan tidak pantas karena gender",
      "D. Kritik biasa"
    ],
    answer: 2
  },
  {
    question: "Bagaimana cara mengurangi diskriminasi gender?",
    options: [
      "A. Membiarkan saja",
      "B. Menutup mata",
      "C. Edukasi dan kesadaran masyarakat",
      "D. Membatasi hak"
    ],
    answer: 2
  },
  {
    question: "Apa yang dimaksud dengan keadilan gender?",
    options: [
      "A. Semua diperlakukan sama tanpa kondisi",
      "B. Memberi perlakuan sesuai kebutuhan untuk mencapai kesetaraan",
      "C. Mengutamakan laki-laki",
      "D. Mengabaikan perempuan"
    ],
    answer: 1
  }
];

export default function QuizQuestion() {
  const navigate = useNavigate();

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(25);

  /* ================= NEXT ================= */
  const handleNext = () => {

    let newScore = score;

    if (selected === questions[current].answer) {
      newScore++;
    }

    setScore(newScore);

    // soal berikutnya
    if (current < questions.length - 1) {

      setCurrent(current + 1);
      setSelected(null);
      setTime(25);

    } else {

      localStorage.setItem(
        "quizScore",
        String(newScore)
      );

      navigate("/quiz-result");
    }
  };

  /* ================= TIMER ================= */
  useEffect(() => {

    if (time === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTime(time - 1);
    }, 1000);

    return () => clearTimeout(timer);

  }, [time]);

  /* ================= SAFETY ================= */
  if (!questions[current]) {
    return (
      <div className="quiz-bg">
        <div className="quiz-card">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="quiz-bg fade-in">
      <div className="quiz-card">

        {/* HEADER */}
        <div className="quiz-header">
          <h3>💬 Gender Equality Quiz</h3>
        </div>

        {/* PROGRESS */}
        <div className="progress-row">

          <div>
            <p>Question</p>
            <h2>
              {current + 1}/{questions.length}
            </h2>
          </div>

          <div className="timer-circle">
            {time}
          </div>

        </div>

        {/* BAR */}
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${
                ((current + 1) / questions.length) * 100
              }%`
            }}
          ></div>
        </div>

        {/* QUESTION */}
        <div className="question-box">
          {q.question}
        </div>

        {/* OPTIONS */}
        <div className="options">
          {q.options.map((opt, i) => (
            <div
              key={i}
              className={`option ${
                selected === i ? "active" : ""
              }`}
              onClick={() => setSelected(i)}
            >
              {opt}
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <button
          className="quiz-main-btn"
          onClick={handleNext}
        >
          Next →
        </button>

      </div>
    </div>
  );
}