# 📑 Dokumentasi Perubahan Kode (`js/main.js`) — KREASIA

Dokumen ini mencatat pembaruan logika pada skrip utama `js/main.js` untuk mengatasi masalah *Unterminated Template Literal*, serta pengelolaan data karya sementara saat navigasi maupun *refresh* browser pada arsitektur Multi-Page Application (MPA).

---

## 🛠️ Ringkasan Perubahan Utama

### 1. Perbaikan Syntax (Template Literal)
- **Masalah:** Terjadi *SyntaxError: Unterminated template literal* akibat penulisan *string backtick* bertingkat atau tidak tertutup dengan benar pada fungsi render HTML.
- **Solusi:** Memperbaiki dan merapikan pembungkusan string HTML pada pemanggilan `galleryGrid.innerHTML` dan `detailContainer.innerHTML` agar valid di seluruh runtime JavaScript modern.

### 2. Manajemen Data Sesi & Deteksi Refresh
- **Penyimpanan Sesi (`sessionStorage`):** Menggunakan `sessionStorage` dengan *Base64 Data URL* untuk menyimpan data karya yang baru diunggah. Hal ini memungkinkan karya baru langsung tampil di `galeri.html` saat pengguna berpindah halaman setelah pengunggahan.
- **Deteksi Reload Halaman:** Menambahkan pengecekan status navigasi browser menggunakan `window.performance.navigation.type === 1`.
  - **Saat berpindah halaman biasa (MPA):** Karya baru tetap dapat diakses di galeri selama tab/sesi browser berjalan.
  - **Saat halaman di-refresh/muat ulang:** Data karya sementara di `sessionStorage` akan otomatis dihapus (`removeItem`), sehingga karya baru hilang dan halaman kembali bersih menampilkan data *default*.

---

## 📂 Alur Kerja Data pada `js/main.js`

1. **Inisialisasi Data (`getWorks`)**
   - Memeriksa ketersediaan key `kreasia_session_works` di `sessionStorage`.
   - Jika tidak ditemukan, sistem mengisi otomatis dengan array `defaultWorks`.

2. **Pengunggahan Karya (`initUploadPage`)**
   - Gambar dikonversi menjadi format Base64 via `FileReader.readAsDataURL()`.
   - Data karya baru ditambahkan ke posisi teratas array (`unshift`) dan disimpan ke `sessionStorage`.

3. **Pembersihan Otomatis Saat Refresh**
   - Sebelum DOM dimuat sempurna, skrip memeriksa apakah browser sedang melakukan tindakan *reload*.
   - Jika `true`, key `kreasia_session_works` dibersihkan dari `sessionStorage`.