# 🎨 KREASIA — Galeri Karya Kreatif Indonesia

**KREASIA** adalah platform *Showcase & Multi-Page Application (MPA)* berbasis web yang dirancang khusus untuk menampilkan, membagikan, dan mengapresiasi karya-karya kreatif dari talenta Indonesia di bidang **Desain Grafis, UI/UX Design, Ilustrasi, dan Fotografi**.

---

## 📁 Struktur File & Folder Proyek

```text
kreasia-multipage/
├── css/
│   └── style.css        # Variabel CSS, styling dark-mode, & komponen Toast UI
├── js/
│   └── main.js          # State management (localStorage Base64, dynamic routing, & follow stats)
├── index.html           # 1. Halaman Beranda (Hero & Trending)
├── galeri.html          # 2. Halaman Jelajahi Galeri & Filter
├── detail.html          # 3. Halaman Detail Karya Dinamis
├── kreator.html         # 4. Halaman Spotlight Kreator & Interaksi Pengikut
├── unggah.html          # 5. Halaman Form Unggah Karya (Base64 Reader)
└── masuk.html           # 6. Halaman Autentikasi (Login)