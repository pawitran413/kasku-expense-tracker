# KasKu — Expense Tracker

Aplikasi web pencatat pengeluaran berbahasa Indonesia untuk memantau keuangan bulanan: catat transaksi, kelola kategori, dan lihat ringkasan pengeluaran dalam satu dashboard yang ringkas.

---

![Dashboard KasKu](./docs/screenshots/dashboard.png)
![Riwayat Transaksi](./docs/screenshots/history.png)
![Halaman Login](./docs/screenshots/login.png)
![Register](./docs/screenshots/register.png)

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Tech Stack](#tech-stack)
- [Arsitektur](#arsitektur)
- [Struktur Proyek](#struktur-proyek)
- [Menjalankan Secara Lokal](#menjalankan-secara-lokal)
- [Ringkasan API](#ringkasan-api)

---

## Fitur Utama

- **Autentikasi** — registrasi dan login dengan password ter-hash (Argon2) dan sesi berbasis JWT.
- **Manajemen transaksi** — tambah transaksi pengeluaran lengkap dengan kategori, jumlah, tanggal, dan catatan.
- **Kategori fleksibel** — kategori per pengguna dengan dukungan tipe pemasukan/pengeluaran.
- **Dashboard ringkasan** — total pengeluaran bulanan, persentase anggaran, rata-rata harian, pengeluaran hari ini, dan kategori terbesar.
- **Riwayat transaksi** — daftar transaksi per bulan dengan filter kategori dan paginasi.
- **Multi-user** — seluruh data terisolasi per pengguna.
- **UI responsif** — tampilan mobile-first dengan tema gelap yang hangat.

## Tech Stack

**Backend**

| Teknologi         | Peran                      |
| ----------------- | -------------------------- |
| Express 5         | HTTP server & routing      |
| TypeScript        | Bahasa (ESM, `nodenext`)   |
| PostgreSQL + `pg` | Database & connection pool |
| Zod               | Validasi input             |
| Argon2            | Hashing password           |
| JSON Web Token    | Autentikasi                |
| tsx               | Dev runner                 |

**Frontend**

| Teknologi                        | Peran                   |
| -------------------------------- | ----------------------- |
| React 19 + Vite                  | UI & build tool         |
| TypeScript                       | Bahasa                  |
| TanStack Query                   | Data fetching & caching |
| React Hook Form + Zod            | Form state & validasi   |
| React Router                     | Routing                 |
| Axios                            | HTTP client             |
| Tailwind CSS v4 + shadcn/base-ui | Styling & komponen UI   |
| Lucide React                     | Ikon                    |

## Arsitektur

Proyek ini adalah **monorepo sederhana** yang memisahkan backend dan frontend:

```
expense-tracker/
├── be/   # REST API — Express + TypeScript + PostgreSQL
└── fe/   # Single Page App — React + Vite + TypeScript
```

**Backend** menerapkan pemisahan berlapis agar mudah dirawat dan diuji:

```
Route → Controller (validasi Zod) → Repository (query SQL) → PostgreSQL
```

- Controller tidak menyentuh SQL secara langsung.
- Seluruh query terpusat di repository.
- Kepemilikan resource selalu difilter berdasarkan `user_id`.

**Frontend** memisahkan lapisan data, tampilan, dan halaman:

```
Pages → Views + hooks (TanStack Query) → Axios instance → API
```

- State server dikelola TanStack Query.
- Form memakai React Hook Form dengan validasi Zod.
- Route dilindungi guard autentikasi (`ProtectedRoute` / `GuestRoute`).

## Struktur Proyek

```
expense-tracker/
├── be/
│   ├── db/migrations/        # Skema database
│   └── src/
│       ├── routes/           # Definisi endpoint
│       ├── controllers/      # Validasi & orkestrasi
│       ├── repositories/     # Query SQL
│       ├── middleware/       # Auth & error handler
│       └── config.ts         # Konfigurasi environment
│
└── fe/
    └── src/
        ├── pages/            # Wrapper per halaman
        ├── components/       # UI, layout, views, guards
        ├── hooks/            # Data hooks (TanStack Query)
        └── lib/              # Axios instance & utilitas
```

## Menjalankan Secara Lokal

### Prasyarat

- Node.js (mendukung ESM & TypeScript modern)
- PostgreSQL

### 1. Backend

```bash
cd be
npm install
```

Buat file `.env` berdasarkan `.env.example`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/expense_tracker"
JWT_SECRET="<secret-acak>"
PORT=3000
CORS_ORIGINS="http://localhost:5173"
```

Jalankan migrasi lalu server:

```bash
psql "$DATABASE_URL" -f db/migrations/001_init.sql
npm run dev        # http://localhost:3000
```

### 2. Frontend

```bash
cd fe
npm install
```

Buat file `.env`:

```env
VITE_API_URL="http://localhost:3000/"
```

Jalankan dev server:

```bash
npm run dev        # http://localhost:5173
```

Perintah lain yang tersedia:

```bash
npm run build      # build produksi
npm run lint       # lint kode
npm run preview    # pratinjau hasil build
```

> Pastikan `CORS_ORIGINS` di backend memuat origin frontend (mis. `http://localhost:5173`).

## Ringkasan API

Base URL: `http://localhost:3000`

| Method   | Endpoint                | Auth | Keterangan                           |
| -------- | ----------------------- | ---- | ------------------------------------ |
| `GET`    | `/health`               | —    | Cek koneksi database                 |
| `POST`   | `/auth/register`        | —    | Registrasi pengguna                  |
| `POST`   | `/auth/login`           | —    | Login, mengembalikan token           |
| `GET`    | `/auth/me`              | Ya   | Profil pengguna aktif                |
| `GET`    | `/categories`           | Ya   | Daftar kategori                      |
| `POST`   | `/categories`           | Ya   | Tambah kategori                      |
| `PATCH`  | `/categories/:id`       | Ya   | Ubah nama kategori                   |
| `DELETE` | `/categories/:id`       | Ya   | Hapus kategori                       |
| `GET`    | `/transactions`         | Ya   | Daftar transaksi (filter & paginasi) |
| `POST`   | `/transactions`         | Ya   | Tambah transaksi                     |
| `GET`    | `/transactions/summary` | Ya   | Ringkasan per kategori               |
| `GET`    | `/transactions/:id`     | Ya   | Detail transaksi                     |
| `PATCH`  | `/transactions/:id`     | Ya   | Ubah transaksi                       |
| `DELETE` | `/transactions/:id`     | Ya   | Hapus transaksi                      |

Endpoint terproteksi memerlukan header `Authorization: Bearer <token>`.
