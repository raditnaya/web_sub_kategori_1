# 🎨 KREASIA — Galeri Karya Kreatif Indonesia

**KREASIA** adalah platform *Showcase & Single-Page Landing Page* berbasis web yang dirancang khusus untuk menampilkan, membagikan, dan mengapresiasi karya-karya kreatif terbaik dari talenta Indonesia di bidang **Desain Grafis, UI/UX Design, Ilustrasi, dan Fotografi**.

---

## 🚀 Fitur Utama

- **🔥 Section Trending Minggu Ini**: Menampilkan 3 karya teratas yang paling banyak mendapatkan apresiasi dari komunitas secara dinamis.
- **🎨 Galeri Karya Interaktif & Filter**:
  - Filter cepat berdasarkan kategori (*Desain Grafis, UI/UX Design, Ilustrasi, Fotografi*).
  - Integrasi Tag Populer di bagian Hero yang otomatis menyaring galeri secara *smooth scroll*.
  - *Search bar* pencarian *real-time* berbasis judul, kategori, atau nama kreator.
- **🖼️ Modal Detail Karya**: Popup detail karya yang menampilkan gambar resolusi tinggi, deskripsi, alat (*tools*) yang digunakan, tanggal rilis, dan tombol kontak desainer.
- **👥 Spotlight & Profil Kreator**:
  - Tampilan *card* kreator pilihan mingguan.
  - Modal profil lengkap dengan statistik karya & pengikut.
  - Fitur **Ikuti / Follow Kreator** interaktif yang secara *real-time* menambah/mengurangi jumlah pengikut.
- **📤 Simulasi Unggah Karya (Drag & Drop)**:
  - Pengguna dapat mengunggah karya baru dengan fitur *drag-and-drop* atau memilih file gambar lokal.
  - Preview gambar instan menggunakan Web API (`FileReader` / `ObjectUrl`).
  - Karya yang diunggah langsung tampil di urutan paling atas galeri utama tanpa *refresh* halaman.
- **🔐 Simulasi Autentikasi (Login & Register)**:
  - Modal Login & Register dengan validasi form.
  - Tampilan profil dinamis pada Navbar setelah login (menampilkan nama pengguna dan opsi keluar/logout).
- **📱 100% Responsif & Dark Mode**:
  - Antarmuka modern bernuansa *Dark Minimalist* dengan aksen warna Lime (`#c2f879`).
  - Responsif di layar HP (Mobile), Tablet, hingga Desktop menggunakan Bootstrap 5.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** — Struktur mark-up semantik.
- **CSS3 & Bootstrap 5 (v5.3.3)** — Styling antarmuka responsif dan utilitas grid.
- **Bootstrap Icons (v1.11.3)** — Ikonografi UI modern.
- **JavaScript Murni (Vanilla JS)** — Manipulasi DOM, state management sederhana, dan penanganan event interaktif tanpa kerangka kerja/framework tambahan.
- **Unsplash API / Assets** — Gambar karya & potret manusia asli berkualitas tinggi.

---

## 📂 Struktur File

```text
kreasia/
├── index.html        # File utama yang berisi HTML, CSS (style tag), dan JS murni
└── README.md         # Dokumentasi proyek
