# Gacha Pull & Pity Tracker API

**Disusun oleh:**
* **Nama:** Muhammad Agit Randiansyah
* **NIM:** 2610511041

---

## Deskripsi Proyek
REST API sederhana untuk mencatat, melihat, memfilter, memperbarui, dan menghapus riwayat hasil gacha serta jumlah *pity* karakter/item dari berbagai game (seperti *Honkai: Star Rail*, *Genshin Impact*, *Wuthering Waves*, dll.).

## Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB Atlas & Mongoose
* **Testing:** Postman

## Struktur Folder (Arsitektur MVC)
```text
src/
├── config/
│   └── db.js              # Konfigurasi koneksi MongoDB Atlas
├── models/
│   └── Pull.js            # Schema & validasi data gacha
├── controllers/
│   └── pullController.js  # Logika CRUD & filter data
├── routes/
│   └── pullRoutes.js      # Definisi endpoint API
└── index.js               # Entry point server Express
```

## Cara Instalasi & Menjalankan Server
1. **Clone repository ini:**
   ```bash
   git clone https://github.com/Agit-Randiansyah/gacha-pity-tracker-api.git
   cd gacha-pity-tracker-api
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Konfigurasi Environment Variable:**
   Buat file `.env` di folder utama (*root*) proyek, lalu isi variabel berikut:
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/gacha_tracker?retryWrites=true&w=majority
   ```
4. **Jalankan server:**
   ```bash
   npm run dev
   ```
   Server akan berjalan di `http://localhost:3000`.

## Daftar Endpoint API

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `/api/pulls` | Menambahkan catatan pull gacha baru |
| `GET` | `/api/pulls` | Mengambil semua daftar pull (mendukung filter query `?game=...` dan `?rarity=...`) |
| `GET` | `/api/pulls/:id` | Mengambil detail 1 catatan pull berdasarkan ID |
| `PUT` | `/api/pulls/:id` | Memperbarui data catatan pull berdasarkan ID |
| `DELETE` | `/api/pulls/:id` | Menghapus catatan pull berdasarkan ID |

## Contoh Request Body (`POST` / `PUT`)
```json
{
  "namaGame": "Honkai: Star Rail",
  "namaKarakter": "Acheron",
  "rarity": 5,
  "jumlahPity": 76,
  "statusBanner": "Win 50/50"
}
{
  "namaGame": "Honkai: Star Rail",
  "namaKarakter": "Firefly",
  "rarity": 5,
  "jumlahPity": 67,
  "statusBanner": "Lose 50/50"
}
{
  "namaGame": "Honkai: Star Rail",
  "namaKarakter": "Robin",
  "rarity": 5,
  "jumlahPity": 77,
  "statusBanner": "Guaranteed"
}
```

## Link Youtube
https://www.youtube.com/watch?v=HELf3M629No