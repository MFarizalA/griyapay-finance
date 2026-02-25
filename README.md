[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=22858666&assignment_repo_type=AssignmentRepo)
# Milestone-Project

# 🏠 GriyaPay Finance - Hybrid Web Profile

Website profil perusahaan untuk **GriyaPay Finance**, sebuah firma konsultan KPR. Proyek ini dibangun dengan arsitektur **Decoupled (Terpisah)**: Frontend bersifat statis dan di-deploy di **Netlify**, sedangkan Backend (API & Database) berjalan di **Localhost**.

---

## 🌐 Arsitektur Sistem

Proyek ini memisahkan Frontend dan Backend untuk mensimulasikan lingkungan pengembangan modern:

1.  **Frontend (Netlify):** Berisi HTML, CSS, dan JS Statis. User mengakses website melalui URL Netlify (HTTPS).
2.  **Backend (Localhost):** Berisi Node.js/Express dan MySQL. Menerima data dari form Frontend melalui HTTP Request.
3.  **CORS (Cross-Origin Resource Sharing):** Backend dikonfigurasi untuk mengizinkan permintaan data dari domain Netlify.

---

## 📋 Fitur Utama

### 1. 7 Menu Wajib (Navigasi)
* **Home, Services, Portfolio, About:** Halaman statis informasi perusahaan.
* **Contact Us:** Form kirim pesan (Terhubung ke Localhost Database).
* **Login & Register:** Autentikasi User (Terhubung ke Localhost Database).

### 2. Fitur JavaScript (Client-Side)
* **Kalkulator KPR:** Menghitung estimasi cicilan KPR secara *real-time* di browser menggunakan Vanilla JS (Tanpa request ke server).

### 3. Backend (Server-Side)
* **REST API-like Endpoints:** Menerima input form dari Netlify.
* **MySQL Database:** Menyimpan data user dan pesan kontak.

---

## 🛠️ Tech Stack

* **Frontend (Deploy: Netlify):** HTML5, CSS3, Vanilla JavaScript.
* **Backend (Deploy: Localhost):** Node.js, Express.js.
* **Database:** MySQL.
* **Middleware:** `cors` (Wajib untuk koneksi Netlify -> Localhost), `body-parser`.

---

## 📂 Struktur Folder

```text
griyapay-finance/
│
├── public/                 # FOLDER INI YANG DI-UPLOAD KE NETLIFY
│   ├── css/
│   │   └── style.css       # Styling kustom
│   ├── js/
│   │   ├── calculator.js   # Logika Kalkulator KPR
│   │   └── auth.js         # Logika Fetch API (jika ada)
│   ├── img/                # Aset gambar
│   ├── index.html          # Halaman Home
│   ├── login.html
│   ├── register.html
│   ├── contact.html
│   └── ... (file html lainnya)
│
├── database.sql            # File setup database (Import ke phpMyAdmin)
├── app.js                  # Server Backend (Jalan di Localhost)
├── package.json            # Daftar dependencies Node.js
└── README.md               # Dokumentasi Proyek