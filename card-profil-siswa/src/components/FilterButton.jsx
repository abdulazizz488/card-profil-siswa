function FilterButton({ kelasList, selectedKelas, setSelectedKelas }) {
  return (
    <div className="filter-buttons">
      <button
        className={`filter-btn ${selectedKelas === "Semua" ? "active" : ""}`}
        onClick={() => setSelectedKelas("Semua")}
      >
        Semua
      </button>
      {kelasList.map((kelas) => (
        <button
          key={kelas}
          className={`filter-btn ${selectedKelas === kelas ? "active" : ""}`}
          onClick={() => setSelectedKelas(kelas)}
        >
          {kelas}
        </button>
      ))}
    </div>
  );
}

export default FilterButton;
