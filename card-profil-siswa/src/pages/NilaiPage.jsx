import { useState } from "react";
import siswa from "../data/siswa";

const MATA_PELAJARAN = [
  { key: "matematika", label: "Matematika" },
  { key: "bahasa_indonesia", label: "B. Indonesia" },
  { key: "bahasa_inggris", label: "B. Inggris" },
  { key: "fisika", label: "Fisika" },
  { key: "kimia", label: "Kimia" },
];

const KKM = 70;

function hitungRataRata(nilai) {
  const total = Object.values(nilai).reduce((a, b) => a + b, 0);
  return (total / Object.values(nilai).length).toFixed(1);
}

function getStatus(nilai) {
  const adaRemedial = Object.values(nilai).some((n) => n < KKM);
  return adaRemedial ? "Remedial" : "Lulus";
}

export default function NilaiPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const filtered = siswa.filter((s) => {
    const matchSearch = s.nama.toLowerCase().includes(searchQuery.toLowerCase());
    const status = getStatus(s.nilai);
    const matchStatus = filterStatus === "Semua" || status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <main className="main-content">
      <div className="nilai-header">
        <h2 className="nilai-title">📊 Rekap Nilai Siswa</h2>
        <p className="nilai-subtitle">
          KKM: <strong>{KKM}</strong> — Nilai di bawah KKM ditandai merah
        </p>
      </div>

      <div className="toolbar">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Cari nama siswa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button
              className="search-clear"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        <div className="filter-buttons">
          {["Semua", "Lulus", "Remedial"].map((s) => (
            <button
              key={s}
              className={`filter-btn ${filterStatus === s ? "active" : ""}`}
              onClick={() => setFilterStatus(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <p className="result-count">
        Menampilkan {filtered.length} dari {siswa.length} siswa
      </p>

      <div className="nilai-table-wrapper">
        <table className="nilai-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Kelas</th>
              {MATA_PELAJARAN.map((mp) => (
                <th key={mp.key}>{mp.label}</th>
              ))}
              <th>Rata-rata</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => {
              const rata = hitungRataRata(s.nilai);
              const status = getStatus(s.nilai);
              return (
                <tr key={s.id}>
                  <td className="td-nama">
                    <img src={s.avatar} alt={s.nama} className="table-avatar" />
                    {s.nama}
                  </td>
                  <td>{s.kelas}</td>
                  {MATA_PELAJARAN.map((mp) => (
                    <td
                      key={mp.key}
                      className={s.nilai[mp.key] < KKM ? "nilai-below-kkm" : "nilai-ok"}
                    >
                      {s.nilai[mp.key]}
                    </td>
                  ))}
                  <td className="td-rata">{rata}</td>
                  <td>
                    <span className={`status-badge ${status === "Lulus" ? "status-lulus" : "status-remedial"}`}>
                      {status === "Lulus" ? "✅ Lulus" : "⚠️ Remedial"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>Tidak ada siswa yang ditemukan</p>
        </div>
      )}
    </main>
  );
}
