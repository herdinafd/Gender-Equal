import React from "react";
import "./css/style.css";
import "./css/terimakasih.css";

function Terimakasih() {
  return (
    <main className="thankyou-wrapper">
      <div className="thankyou-card">
        <img
          src="/assets/thankyou.png"
          alt="Ilustrasi Terima Kasih"
          className="thankyou-img"
        />
        <h1>Terima Kasih telah Bergabung!</h1>
        <p>
          Partisipasimu sangat berarti dalam menciptakan dunia yang lebih
          setara.
        </p>
        <p>
          Kami akan segera menghubungimu melalui email untuk informasi
          selanjutnya.
        </p>
        <a href="/dashboard" className="btn-back">
          Kembali ke Beranda
        </a>
      </div>
    </main>
  );
}

export default Terimakasih;