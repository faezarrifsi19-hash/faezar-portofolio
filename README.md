# Portfolio Faezar Rifsi Septiatshari

Website portfolio statis menggunakan HTML, CSS, dan Vanilla JavaScript.

## Menjalankan secara lokal
1. Ekstrak folder `portfolio-faezar`.
2. Buka folder tersebut di Visual Studio Code.
3. Jalankan `index.html` dengan ekstensi Live Server, atau buka `index.html` langsung di browser.
4. Tidak perlu `npm install` atau proses build.

## Mengganti gambar placeholder
Folder `assets` berisi gambar SVG placeholder agar semua bagian website langsung tampil tanpa gambar rusak.
Ganti file placeholder dengan dokumentasi/foto asli. Cara paling mudah:
- Simpan gambar asli ke folder `assets`.
- Ubah `src` pada `index.html` agar menunjuk ke nama file gambar asli.
- Untuk gambar proyek, sesuaikan juga properti `image` pada daftar `projects` di `script.js`.
- Gunakan foto dan dokumentasi milik sendiri. Jangan gunakan foto orang lain.

Contoh: ubah `assets/profile-hero-placeholder.svg` menjadi `assets/profile-hero.jpg` pada `index.html`, lalu letakkan foto asli dengan nama tersebut di folder `assets`.

## Deployment GitHub Pages
1. Buat repository GitHub, misalnya `portfolio-faezar`.
2. Upload seluruh isi folder ini (index.html, style.css, script.js, assets).
3. Buka Settings > Pages.
4. Pada Build and deployment, pilih Deploy from a branch.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.

## Deployment Vercel
1. Import repository GitHub ke Vercel.
2. Framework Preset: Other.
3. Build Command: kosongkan.
4. Output Directory: `.` (root).
5. Klik Deploy.

Catatan: Google Fonts dan ikon Lucide menggunakan CDN, sehingga tampil optimal saat internet tersedia. Website tetap dapat dibuka lokal tanpa proses build.
