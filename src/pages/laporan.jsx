import React, { useState, useNavigate } from "react";
import "./css/style.css";
import "./css/laporan.css";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

import {
  FaCalendarAlt,
  FaUsers,
  FaFemale,
  FaMale,
  FaBookOpen,
  FaHandshake,
  FaMapMarkerAlt,
  FaSearch,
  FaDownload,
  FaEye,
  FaArrowRight,
  FaQuoteLeft,
  FaPenFancy,
} from "react-icons/fa";


const statistikData = [
  {
    id: 1,
    title: "Total Program",
    value: "28",
    subtitle: "Program Aktif",
    icon: <FaBookOpen />,
  },
  {
    id: 2,
    title: "Peserta Terlibat",
    value: "4.862",
    subtitle: "Orang",
    icon: <FaUsers />,
  },
  {
    id: 3,
    title: "Wilayah Program",
    value: "18",
    subtitle: "Kota/Kabupaten",
    icon: <FaMapMarkerAlt />,
  },
  {
    id: 4,
    title: "Mitra Kolaborasi",
    value: "36",
    subtitle: "Organisasi",
    icon: <FaHandshake />,
  },
];

const pesertaProgramData = [
  {
    tahun: "2022",
    peserta: 1450,
  },
  {
    tahun: "2023",
    peserta: 2310,
  },
  {
    tahun: "2024",
    peserta: 3560,
  },
  {
    tahun: "2025",
    peserta: 4862,
  },
];

const programDistribusiData = [
  {
    name: "Pelatihan",
    value: 35,
  },
  {
    name: "Mentoring",
    value: 25,
  },
  {
    name: "Edukasi",
    value: 20,
  },
  {
    name: "Advokasi",
    value: 20,
  },
];

const COLORS = [
  "#d11b6c",
  "#2196f3",
  "#F8B400",
  "#4CAF50",
];

const dokumenPublik = [
  {
    id: 1,
    nama: "Laporan Tahunan Gender Equal",
    tahun: "2025",
    ukuran: "5.8 MB",
  },
  {
    id: 2,
    nama: "Laporan Keuangan Organisasi",
    tahun: "2025",
    ukuran: "3.2 MB",
  },
  {
    id: 3,
    nama: "Laporan Dampak Program",
    tahun: "2025",
    ukuran: "4.1 MB",
  },
  {
    id: 4,
    nama: "Panduan Transparansi & Tata Kelola",
    tahun: "2025",
    ukuran: "1.5 MB",
  },
];

const laporanTerbaru = [
  {
    id: 1,
    judul: "Laporan Tahunan 2026",
    kategori: "Tahunan",
    tahun: "2026",
    tanggal: "15 Januari 2026",
    gambar: "/assets/report1.png",
    deskripsi: "Ringkasan seluruh kegiatan organisasi selama tahun 2025.",
    file: "/laporan/tahunan2025.pdf",
  },

  {
    id: 2,
    judul: "Laporan Keuangan Semester 1",
    kategori: "Keuangan",
    tahun: "2025",
    tanggal:"19 Desember 2025",
    gambar:"/assets/report2.png",
    deskripsi: "Pendapatan dan pengeluaran semester pertama.",
    file: "/laporan/keuangan2025.pdf",
  },

  {
    id: 3,
    judul: "Laporan Program Edukasi Sekolah",
    kategori: "Program",
    tahun: "2026",
    tanggal:"5 Januari 2026",
    gambar:"/assets/report3.png",
    deskripsi: "Pelaksanaan program edukasi kesetaraan gender.",
    file: "/laporan/program2025.pdf",
  },

  {
    id: 4,
    judul: "Laporan Dampak Sosial",
    kategori: "Dampak",
    tahun: "2026",
    tanggal:"7 Maret 2026",
    gambar:"/assets/report4.png",
    deskripsi: "Analisis dampak program terhadap masyarakat.",
    file: "/laporan/dampak2025.pdf",
  },

  {
    id: 5,
    judul: "Statistik Kesetaraan Gender Indonesia",
    kategori: "Statistik",
    tahun: "2025",
    tanggal:"20 Desember 2025",
    gambar:"/assets/report5.png",
    deskripsi: "Data statistik mengenai kesetaraan gender.",
    file: "/laporan/statistik2025.pdf",
  },

  {
    id: 6,
    judul: "Laporan Tahunan 2024",
    kategori: "Tahunan",
    tahun: "2024",
    tanggal:"3 Oktober 2024",
    gambar:"/assets/report6.png",
    deskripsi: "Ringkasan kegiatan tahun 2024.",
    file: "/laporan/tahunan2024.pdf",
  },

  {
    id: 7,
    judul: "Laporan Keuangan 2026",
    kategori: "Keuangan",
    tahun: "2025",
    tanggal:"10 November 2026",
    gambar:"/assets/report7.png",
    deskripsi: "Laporan pemasukan dan pengeluaran tahun 2024.",
    file: "/laporan/keuangan2024.pdf",
  }
];

const Laporan = () => {
  
  const [search, setSearch] = useState("");
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  
  const filteredLaporan = laporanTerbaru.filter((laporan) => {

    const cocokKategori =
      kategoriAktif === "Semua" ||
      laporan.kategori === kategoriAktif;

    const keyword = search.toLowerCase();

    const cocokSearch =
      laporan.judul.toLowerCase().includes(keyword) ||
      laporan.deskripsi.toLowerCase().includes(keyword) ||
      laporan.kategori.toLowerCase().includes(keyword) ||
      laporan.tahun.includes(keyword);
    return cocokKategori && cocokSearch;
  });

  return (
    <div className="laporan-page">

      {/* ========== NAVBAR ========== */}
      <header className="main-header">
        <div className="logo">
          <img src="/assets/logo-gambar.png" alt="Logo Icon" className="logo-img"/>
          <img src="/assets/logo-nama.png" alt="Logo Nama"className="logo-text"/>
        </div>
        <div className="nav-wrapper">
          <nav>
            <a href="/dashboard" className="nav-link">Beranda</a>
            <a href="/tentangkami" className="nav-link">Tentang Kami</a>
            <a href="/edukasi" className="nav-link">Edukasi</a>
            <div className="dropdown">
              <a href="/program" className="dropdown-toggle nav-link">Program
                <img src="/assets/icons-expand-arrow.png" className="nav-icon" alt="Expand Icon"/>
              </a>
              <div className="dropdown-menu">
                <a href="/testimoni" className="nav-link">Testimoni</a>
                <a href="/laporan" className="nav-link active">Laporan</a>
                <a href="/donasi" className="nav-link">Donasi</a> 
                <a href="/user" className="nav-link">User</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="laporan-hero">
        <div className="laporan-hero-left">
          <span className="laporan-hero-label">
            Transparansi & Akuntabilitas
          </span>
          <h1>
            Transparansi Program
            <br />
            <span>& Dampak</span>
          </h1>
          <p>
            Kami berkomitmen memberikan informasi yang terbuka mengenai
            perkembangan seluruh program Gender Equal, penggunaan dana,
            serta dampak nyata yang telah dicapai dalam mendorong
            kesetaraan gender di Indonesia.
          </p>
          <div className="laporan-hero-update">
            <div className="laporan-update-icon">
              <FaCalendarAlt />
            </div>

            <div>
              <small>Update Terakhir</small>
              <h4>Juni 2026</h4>
            </div>
          </div>
        </div>

        <div className="laporan-hero-right">
          <img
            src="/assets/heroLaporan.png"
            alt="Gender Equal Hero"
          />
        </div>
      </section>


      {/* ================= SEARCH & FILTER ================= */}

      <section className="laporan-search-section">
        <div className="laporan-search-container">
          <div className="laporan-search-box">
            <FaSearch className="laporan-search-icon" />
            <input
              type="text"
              placeholder="Cari laporan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="laporan-filter-container">
            <button
            className={`laporan-filter-btn ${
            kategoriAktif==="Semua" ? "active" : ""
            }`}
            onClick={()=>setKategoriAktif("Semua")}
            >
              Semua
            </button>

            <button
            className={`laporan-filter-btn ${
            kategoriAktif==="Tahunan" ? "active" : ""
            }`}
            onClick={()=>setKategoriAktif("Tahunan")}
            >
              Tahunan
            </button>

            <button
            className={`laporan-filter-btn ${
            kategoriAktif==="Keuangan" ? "active" : ""
            }`}
            onClick={()=>setKategoriAktif("Keuangan")}
            >
              Keuangan
            </button>

            <button
            className={`laporan-filter-btn ${
            kategoriAktif==="Program" ? "active" : ""
            }`}
            onClick={()=>setKategoriAktif("Program")}
            >
              Program
            </button>

            <button
            className={`laporan-filter-btn ${
            kategoriAktif==="Dampak" ? "active" : ""
            }`}
            onClick={()=>setKategoriAktif("Dampak")}
            >
              Dampak
            </button>

            <button
            className={`laporan-filter-btn ${
            kategoriAktif==="Statistik" ? "active" : ""
            }`}
            onClick={()=>setKategoriAktif("Statistik")}
            >
              Statistik
            </button>
          </div>
        </div>
      </section>

      {/* ================= RINGKASAN STATISTIK ================= */}
      <section className="laporan-statistik-section">
        <div className="laporan-section-title">
          <span>Ringkasan Statistik</span>
          <h2>Perkembangan Program Gender Equal</h2>
          <p>
            Ringkasan capaian program, jumlah peserta,
            wilayah pelaksanaan, serta kolaborasi bersama
            berbagai organisasi dalam mendukung kesetaraan gender.
          </p>
        </div>

        <div className="laporan-statistik-grid">
          {statistikData.map((item) => (
            <div
              className="laporan-statistik-card"
              key={item.id}
            >
              <div className="laporan-statistik-icon">
                {item.icon}
              </div>
              <h2>{item.value}</h2>
              <h4>{item.title}</h4>
              <p>{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= DASHBOARD DAMPAK ================= */}
      <section className="laporan-dampak-section">
        <div className="laporan-section-title">
          <span>Dashboard Dampak</span>
          <h2>Dampak Nyata Program Gender Equal</h2>
          <p>
            Ringkasan hasil pelaksanaan program sepanjang tahun yang
            menunjukkan partisipasi masyarakat, penyelenggaraan kegiatan,
            serta perkembangan komunitas yang terus bertumbuh.
          </p>
        </div>

        <div className="laporan-dampak-grid">

          {/* ================= CARD 1 ================= */}

          <div className="laporan-dampak-card">
            <div className="laporan-dampak-header">
              <div className="laporan-dampak-icon perempuan">
                <FaFemale />
              </div>
              <span className="laporan-dampak-badge">
                +18%
              </span>
            </div>
            <h2>3.145</h2>
            <h4>Peserta Perempuan</h4>
            <p>
              Perempuan yang telah mengikuti Program Pelatihan
              Kepemimpinan, Mentorship Karir Inklusif,
              Edukasi Kesetaraan Gender,
              dan kegiatan pemberdayaan masyarakat.
            </p>
          </div>

          {/* ================= CARD 2 ================= */}

          <div className="laporan-dampak-card">
            <div className="laporan-dampak-header">
              <div className="laporan-dampak-icon laki">
                <FaMale />
              </div>
              <span className="laporan-dampak-badge">
                +12%
              </span>
            </div>
            <h2>1.717</h2>
            <h4>Peserta Laki-laki</h4>
            <p>
              Berpartisipasi dalam kampanye kesetaraan gender,
              seminar inklusif,
              pelatihan anti diskriminasi,
              serta berbagai kegiatan edukasi masyarakat.
            </p>
          </div>

          {/* ================= CARD 3 ================= */}

          <div className="laporan-dampak-card">
            <div className="laporan-dampak-header">
              <div className="laporan-dampak-icon workshop">
                <FaBookOpen />
              </div>
              <span className="laporan-dampak-badge">
                Tahun 2026
              </span>
            </div>
            <h2>89</h2>
            <h4>Workshop & Seminar</h4>
            <p>
              Workshop kepemimpinan perempuan,
              edukasi di sekolah,
              mentoring karir,
              seminar publik,
              serta pelatihan inklusif
              yang telah berhasil diselenggarakan.
            </p>
          </div>

          {/* ================= CARD 4 ================= */}

          <div className="laporan-dampak-card">
            <div className="laporan-dampak-header">
              <div className="laporan-dampak-icon komunitas">
                <FaHandshake />
              </div>
              <span className="laporan-dampak-badge">
                Aktif
              </span>
            </div>
            <h2>42</h2>
            <h4>Komunitas & Mitra</h4>
            <p>
              Komunitas lokal, organisasi,
              institusi pendidikan,
              relawan,
              dan mitra strategis yang
              terus berkolaborasi bersama
              Gender Equal dalam berbagai program.
            </p>
          </div>
        </div>
      </section>

      {/* ================= LAPORAN DATA ================= */}

      <section className="laporan-terbaru">
        <div className="laporan-section-title">
          <span>Dokumen & Laporan</span>
          <h2>Laporan Data</h2>
          <p>
            Seluruh laporan dipublikasikan sebagai bentuk transparansi
            pelaksanaan program, penggunaan dana, serta dampak nyata
            yang telah dihasilkan oleh Gender Equal.
          </p>
        </div>

        <div className="laporan-grid">

          {filteredLaporan.length > 0 ? (

            filteredLaporan.map((item) => (

              <div
                className="laporan-card"
                key={item.id}
              >

                {/* Gambar */}
                <div className="laporan-image">

                  <img
                    src={item.gambar}
                    alt={item.judul}
                  />

                  <span className="laporan-kategori">
                    {item.kategori}
                  </span>

                </div>

                {/* Isi Card */}
                <div className="laporan-content">

                  <div className="laporan-date">
                    <FaCalendarAlt />
                    <span>{item.tanggal}</span>
                  </div>

                  <h3>{item.judul}</h3>

                  <p>{item.deskripsi}</p>

                  <div className="laporan-button">

                    {/* Preview */}
                    <a
                      href={item.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="laporan-preview-btn"
                    >
                      <FaEye />
                      <span>Preview</span>
                    </a>

                    {/* Download */}
                    <a
                      href={item.file}
                      download
                      className="laporan-download-btn"
                    >
                      <FaDownload />
                      <span>Download PDF</span>
                    </a>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="laporan-empty">

              <FaSearch className="laporan-empty-icon" />

              <h3>Tidak ada laporan ditemukan</h3>

              <p>
                Maaf, laporan yang Anda cari belum tersedia.
                <br />
                Silakan gunakan kata kunci lain atau pilih kategori yang berbeda.
              </p>

            </div>

          )}

        </div>
      </section>

        {/* ================= GRAFIK PROGRAM ================= */}
        <section className="laporan-grafik-section">
          <div className="laporan-section-title">
            <span>Visualisasi Data</span>
            <h2>Statistik Program Gender Equal</h2>
            <p>
              Visualisasi perkembangan jumlah peserta dan distribusi
              pelaksanaan program sebagai bentuk transparansi
              pelaksanaan kegiatan Gender Equal.
            </p>

          </div>
          <div className="laporan-grafik-grid">

        {/* ================= BAR CHART ================= */}
          <div className="laporan-chart-card">
            <h3>Perkembangan Peserta Program</h3>
            <ResponsiveContainer
              width="100%"
              height={320}
            >
              <BarChart
                data={pesertaProgramData}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                />
                <XAxis dataKey="tahun" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="peserta"
                  fill="#d11b6c"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* ================= PIE CHART ================= */}
          <div className="laporan-chart-card">
            <h3>Distribusi Program</h3>
            <ResponsiveContainer
              width="100%"
              height={320}
            >
              <PieChart>
                <Pie
                  data={programDistribusiData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {programDistribusiData.map(
                    (entry, index) => (
                      <Cell
                        key={index}
                        fill={
                          COLORS[
                            index % COLORS.length
                          ]
                        }
                      />
                    )
                  )}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* ================= AKTIVITAS TERBARU ================= */}

      <section className="laporan-aktivitas-section">
        <div className="laporan-section-title">
          <span>Aktivitas Terbaru</span>
          <h2>Update Program Gender Equal</h2>
          <p>
            Informasi kegiatan terbaru yang telah dilaksanakan sebagai
            bagian dari upaya mendorong kesetaraan gender,
            pemberdayaan masyarakat,
            serta kolaborasi bersama berbagai mitra.
          </p>
        </div>
        <div className="laporan-timeline-wrapper">

          {/* ================= ITEM 1 ================= */}

          <div className="laporan-timeline-item">
            <div className="laporan-timeline-date">
              <h2>20</h2>
              <span>Juni 2026</span>
            </div>
            <div className="laporan-timeline-content">
              <div className="laporan-timeline-icon">
                <FaFemale />
              </div>
              <div>
                <h3>Pelatihan Kepemimpinan Perempuan</h3>
                <h5>Bandung, Jawa Barat</h5>
                <p>
                  Pelatihan kepemimpinan yang diikuti lebih dari
                  180 peserta untuk meningkatkan kemampuan
                  komunikasi, kepemimpinan, serta pengembangan
                  karier perempuan muda.
                </p>
              </div>
            </div>
          </div>

          {/* ================= ITEM 2 ================= */}

          <div className="laporan-timeline-item">
            <div className="laporan-timeline-date">
              <h2>16</h2>
              <span>Juni 2026</span>
            </div>

            <div className="laporan-timeline-content">
              <div className="laporan-timeline-icon">
                <FaBookOpen />
              </div>

              <div>
                <h3>Workshop Kesetaraan Gender</h3>
                <h5>Yogyakarta</h5>
                <p>
                  Workshop edukasi mengenai kesetaraan gender,
                  pencegahan diskriminasi,
                  serta pembangunan lingkungan pendidikan
                  yang inklusif bersama sekolah dan komunitas.
                </p>
              </div>
            </div>
          </div>

          {/* ================= ITEM 3 ================= */}

          <div className="laporan-timeline-item">
            <div className="laporan-timeline-date">
              <h2>09</h2>
              <span>Juni 2026</span>
            </div>

            <div className="laporan-timeline-content">
              <div className="laporan-timeline-icon">
                <FaHandshake />
              </div>

              <div>
                <h3>Seminar Anti Diskriminasi</h3>
                <h5>Jakarta</h5>
                <p>
                  Seminar nasional bersama organisasi,
                  akademisi,
                  serta sektor swasta mengenai pentingnya
                  menciptakan lingkungan kerja yang adil,
                  aman, dan inklusif.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="laporan-timeline-button">
          <button className="laporan-lihat-semua-btn">
            Lihat Semua Aktivitas
          </button>
        </div>
      </section>

      {/* ================= DOKUMEN PUBLIK ================= */}

      <section className="laporan-dokumen-section">
        <div className="laporan-section-title">
          <span>Dokumen Publik</span>
          <h2>Laporan & Dokumen Transparansi</h2>
          <p>
            Seluruh dokumen dipublikasikan sebagai bentuk komitmen
            Gender Equal terhadap transparansi,
            akuntabilitas,
            serta keterbukaan informasi kepada masyarakat,
            mitra, dan donor.
          </p>
        </div>

        <div className="laporan-table-wrapper">
          <table className="laporan-dokumen-table">
            <thead>
              <tr>
                <th>Dokumen</th>
                <th>Tahun</th>
                <th>Ukuran</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {dokumenPublik.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="laporan-dokumen-info">
                      <FaBookOpen className="laporan-dokumen-icon" />
                      <span>{item.nama}</span>
                    </div>
                  </td>

                  <td>{item.tahun}</td>
                  <td>{item.ukuran}</td>

                  <td>
                    <button className="laporan-download-table-btn">
                      <FaDownload />
                      <span>Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ================= KOMITMEN TRANSPARANSI ================= */}

      <section className="laporan-komitmen-section">
        <div className="laporan-komitmen-container">
          <div className="laporan-komitmen-content">
            <span className="laporan-komitmen-label">
              Transparansi & Akuntabilitas
            </span>
            <h2>
              Komitmen Kami terhadap
              <span> Transparansi Publik</span>
            </h2>
            <p>
              Gender Equal percaya bahwa transparansi merupakan fondasi
              utama dalam membangun kepercayaan masyarakat,
              mitra,
              relawan,
              serta para donor.
            </p>

            <p>
              Oleh karena itu,
              seluruh laporan program,
              laporan keuangan,
              capaian kegiatan,
              serta dampak sosial dipublikasikan secara berkala agar
              masyarakat dapat memantau perkembangan organisasi secara
              terbuka dan akuntabel.
            </p>

            <div className="laporan-komitmen-list">
              <div className="laporan-komitmen-item">
                <FaHandshake className="laporan-komitmen-icon" />
                <div>
                  <h4>Akuntabilitas Program</h4>
                  <p>
                    Seluruh kegiatan dievaluasi secara berkala
                    berdasarkan indikator keberhasilan yang jelas.
                  </p>
                </div>
              </div>

              <div className="laporan-komitmen-item">
                <FaUsers className="laporan-komitmen-icon" />
                <div>
                  <h4>Kolaborasi Terbuka</h4>
                  <p>
                    Bersama komunitas,
                    institusi pendidikan,
                    organisasi,
                    sektor swasta,
                    dan relawan untuk memperluas dampak.
                  </p>
                </div>
              </div>

              <div className="laporan-komitmen-item">
                <FaBookOpen className="laporan-komitmen-icon" />
                <div>
                  <h4>Publikasi Berkala</h4>
                  <p>
                    Laporan tahunan,
                    laporan keuangan,
                    serta perkembangan program
                    dipublikasikan secara rutin.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="laporan-komitmen-card">
            <h3>Ringkasan Transparansi</h3>
            <div className="laporan-ringkasan-item">
              <span>Program Aktif</span>
              <strong>28</strong>
            </div>

            <div className="laporan-ringkasan-item">
              <span>Peserta Terlibat</span>
              <strong>4.862</strong>
            </div>

            <div className="laporan-ringkasan-item">
              <span>Wilayah Program</span>
              <strong>18 Kota/Kabupaten</strong>
            </div>

            <div className="laporan-ringkasan-item">
              <span>Mitra Kolaborasi</span>
              <strong>36 Organisasi</strong>
            </div>

            <div className="laporan-ringkasan-item">
              <span>Update Terakhir</span>
              <strong>Juni 2026</strong>
            </div>
            <button className="laporan-lengkap-btn">
              <FaDownload />
              <span>Unduh Laporan Lengkap</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="main-footer">
        <div className="socials-container">
          <a href="#">
            <img
              src="/assets/icons-facebook.png"
              alt="Facebook"
              className="social-icon"
            />
          </a>
          <a href="#">
            <img
              src="/assets/icons-instagram.png"
              alt="Instagram"
              className="social-icon"
            />
          </a>
          <a href="#">
            <img
              src="/assets/icons-twitter.png"
              alt="Twitter"
              className="social-icon"
            />
          </a>
          <a href="#">
            <img
              src="/assets/icons-youtube.png"
              alt="YouTube"
              className="social-icon"
            />
          </a>
        </div>
        <div className="footer-links-container">
          <a href="/tentangkami">Tentang Kami</a>
          <a href="#">FAQ</a>
          <a href="#">Hubungi Kami</a>
        </div>

        <p className="copyright-text">&copy; 2025 GenderEqual</p>
      </footer>

    </div>

  );
};

export default Laporan;