function StudentCard({ siswa }) {
  return (
    <div className="student-card">
      <div className="card-header">
        <img src={siswa.avatar} alt={siswa.nama} className="card-avatar" />
        <span className="card-kelas">{siswa.kelas}</span>
      </div>
      <div className="card-body">
        <h3 className="card-nama">{siswa.nama}</h3>
        <div className="card-info">
          <div className="card-info-item">
            <span className="card-label">Hobi</span>
            <div className="card-hobi">
              {siswa.hobi.map((h, i) => (
                <span key={i} className="hobi-badge">
                  {h}
                </span>
              ))}
            </div>
          </div>
          <div className="card-info-item">
            <span className="card-label">Cita-cita</span>
            <p className="card-cita">{siswa.citaCita}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
