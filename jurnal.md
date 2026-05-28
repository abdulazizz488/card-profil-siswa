Jurnal Vibecoding & Rekayasa Perangkat Lunak

Nama: Abdul Aziz
Kelas: 11
Nama Proyek: Aplikasi Card Profil Siswa
Link Vercel: belum ada

1. Definisi Stack & Arsitektur

Lingkungan Pengembangan: ReactJS dengan Vite
Styling: CSS Murni
Manajemen State: useState
AI Code Editor / LLM Assistant: ChatGPT & OpenCode

Alasan Pemisahan Komponen:

Saya membagi komponen menjadi beberapa bagian seperti Navbar, StudentCard, dan SearchBar agar kode lebih rapi, mudah dibaca, dan bisa digunakan kembali. Dengan pemisahan komponen, proses pengembangan menjadi lebih mudah karena setiap file memiliki tugas masing-masing.

Struktur folder src/components:

src/
 ├── components/
 │    ├── Navbar.jsx
 │    ├── StudentCard.jsx
 │    └── SearchBar.jsx
 ├── data/
 ├── styles/
 ├── App.jsx
 └── main.jsx

2. Strategi Prompting

saya menggunakan ChatGPT untuk membuat kan prompt nya yang mana promt tersebut saya gunakan di opencode AI.

 Prompt 1 : Buatkan website mini project “Aplikasi Card Profil Siswa” menggunakan ReactJS + Vite.

Spesifikasi:
- ReactJS dengan Vite
- Styling menggunakan CSS Murni
- State management menggunakan useState
- Responsive design

Fitur:
- Menampilkan data siswa dari array of objects
- Data berisi:
  - foto
  - nama
  - kelas
  - hobi
  - cita-cita
- Tampilkan data dalam bentuk card modern
- Gunakan .map() untuk render card
- Tambahkan search siswa
- Tambahkan filter kelas sederhana
- Tambahkan tombol dark mode
- Tambahkan hover animation pada card

Design:
- Clean modern UI
- Warna putih, hitam, dan soft gray
- Card rounded
- Shadow halus
- Typography modern
- Layout responsive

Komponen:
- Navbar
- StudentCard
- SearchBar
- FilterButton

Struktur Folder:
src/
 ├── components/
 ├── data/
 ├── styles/
 ├── App.jsx
 └── main.jsx

Hasil Evaluasi Prompt:
AI langsung memberikan code yang benar.