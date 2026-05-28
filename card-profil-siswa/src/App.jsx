import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import siswa from "./data/siswa";
import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import FilterButton from "./components/FilterButton";
import NilaiPage from "./pages/NilaiPage";
import "./styles/App.css";

function HomePage({ darkMode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKelas, setSelectedKelas] = useState("Semua");

  const kelasList = [...new Set(siswa.map((s) => s.kelas))];

  const filteredSiswa = siswa.filter((s) => {
    const matchSearch = s.nama
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchKelas =
      selectedKelas === "Semua" || s.kelas === selectedKelas;
    return matchSearch && matchKelas;
  });

  return (
    <main className="main-content">
      <div className="toolbar">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <FilterButton
          kelasList={kelasList}
          selectedKelas={selectedKelas}
          setSelectedKelas={setSelectedKelas}
        />
      </div>
      <p className="result-count">
        Menampilkan {filteredSiswa.length} dari {siswa.length} siswa
      </p>
      <div className="card-grid">
        {filteredSiswa.map((s) => (
          <StudentCard key={s.id} siswa={s} />
        ))}
      </div>
      {filteredSiswa.length === 0 && (
        <div className="empty-state">
          <p>Tidak ada siswa yang ditemukan</p>
        </div>
      )}
    </main>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Routes>
        <Route path="/" element={<HomePage darkMode={darkMode} />} />
        <Route path="/nilai" element={<NilaiPage />} />
      </Routes>
    </div>
  );
}

export default App;
