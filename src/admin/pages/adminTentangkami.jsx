import React, { useState } from "react";

import AdminLayout from "../components/adminLayout";

import "../styles/admin.css";
import "../styles/adminTentangkami.css";

export default function AdminTentangKami() {

  const [prolog, setProlog] = useState({
    title: "TENTANG KAMI",
    text1:
      "GENDER EQUAL adalah platform yang berkomitmen mendorong kesetaraan gender di berbagai aspek kehidupan.",
    text2:
      "Kami percaya kesetaraan gender adalah isu kemanusiaan. Bersama, kita wujudkan dunia yang adil dan setara.",
  });

  const [vision, setVision] = useState(
    "Menjadi platform terdepan yang menginspirasi perubahan sosial menuju masyarakat Indonesia yang sepenuhnya setara dan inklusif bagi semua gender."
  );

  const [missions, setMissions] = useState([
    "Menyediakan sumber daya edukasi yang mudah diakses dan faktual.",
    "Memfasilitasi ruang berbagi cerita dan pengalaman secara aman.",
    "Mendukung advokasi kebijakan publik yang pro-kesetaraan.",
  ]);

  const [values, setValues] = useState([
    {
      title: "Inklusivitas",
      description: "Merangkul setiap identitas dan latar belakang tanpa kecuali.",
    },
    {
      title: "Keberanian",
      description: "Berani menyuarakan keadilan dan melawan diskriminasi.",
    },
    {
      title: "Edukasi",
      description: "Menyebarkan pengetahuan sebagai kunci perubahan berkelanjutan.",
    },
  ]);

  const [team, setTeam] = useState([
    { name: "A. Wibowo", role: "Pendiri & Direktur" },
    { name: "S. Dewi", role: "Kepala Program" },
    { name: "M. Nanda", role: "Koordinator Komunitas" },
  ]);

  const handleMissionChange = (index, value) => {
    const updated = [...missions];
    updated[index] = value;
    setMissions(updated);
  };

  const handleValueChange = (index, field, value) => {
    const updated = [...values];
    updated[index][field] = value;
    setValues(updated);
  };

  const handleTeamChange = (index, field, value) => {
    const updated = [...team];
    updated[index][field] = value;
    setTeam(updated);
  };

  const handleSave = () => {
    alert("Perubahan berhasil disimpan!");
  };

  return (

    <AdminLayout title="Tentang Kami">

      <h2>Pengaturan Halaman Tentang Kami</h2>

      <div className="admin-content">

        {/* PROLOG */}
        <div className="admin-section">
          <h2>Prolog Tentang Kami</h2>

          <input
            type="text"
            value={prolog.title}
            onChange={(e) =>
              setProlog({ ...prolog, title: e.target.value })
            }
          />

          <textarea
            value={prolog.text1}
            onChange={(e) =>
              setProlog({ ...prolog, text1: e.target.value })
            }
          />

          <textarea
            value={prolog.text2}
            onChange={(e) =>
              setProlog({ ...prolog, text2: e.target.value })
            }
          />
        </div>

        {/* VISI */}
        <div className="admin-section">
          <h2>Visi</h2>

          <textarea
            value={vision}
            onChange={(e) => setVision(e.target.value)}
          />
        </div>

        {/* MISI */}
        <div className="admin-section">
          <h2>Misi</h2>

          {missions.map((mission, index) => (
            <input
              key={index}
              type="text"
              value={mission}
              onChange={(e) =>
                handleMissionChange(index, e.target.value)
              }
            />
          ))}
        </div>

        {/* CORE VALUES */}
        <div className="admin-section">
          <h2>Core Values</h2>

          {values.map((value, index) => (
            <div key={index} className="admin-card">

              <input
                type="text"
                value={value.title}
                onChange={(e) =>
                  handleValueChange(index, "title", e.target.value)
                }
              />

              <textarea
                value={value.description}
                onChange={(e) =>
                  handleValueChange(index, "description", e.target.value)
                }
              />

            </div>
          ))}
        </div>

        {/* TEAM */}
        <div className="admin-section">
          <h2>Tim Kami</h2>

          {team.map((member, index) => (
            <div key={index} className="admin-card">

              <input
                type="text"
                value={member.name}
                onChange={(e) =>
                  handleTeamChange(index, "name", e.target.value)
                }
              />

              <input
                type="text"
                value={member.role}
                onChange={(e) =>
                  handleTeamChange(index, "role", e.target.value)
                }
              />

            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="admin-section">
          <h2>Call To Action</h2>

          <p>
            Tombol menuju halaman <b>/gabung</b> untuk mengajak user
            bergabung dengan komunitas.
          </p>
        </div>

        <button className="btn-save" onClick={handleSave}>
          Simpan Perubahan
        </button>

      </div>

    </AdminLayout>

  );
}