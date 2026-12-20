KasKu

# Design System v1.0Gelap, lembut, dan ramah di mata

Panduan visual untuk aplikasi pencatat pengeluaran KasKu. Dasar gelap hangat, aksen pastel yang punya makna, sudut membulat besar, dan tipografi Outfit yang ringan.

## Prinsip

Empat aturan yang membentuk semua keputusan desain.

- **Gelap hangat.** Latar abu arang (bukan hitam murni) supaya nyaman dipakai malam hari.
- **Satu aksen, satu makna.** Hijau untuk aksi utama dan anggaran, coral untuk pilihan aktif dan error, kuning untuk umpan balik, tiap kategori punya warna tetap.
- **Bulat dan lega.** Radius besar, tombol berbentuk pil, target sentuh minimal 44px.
- **Teks gelap di atas pastel.** Permukaan beraksen selalu memakai `--ink`, bukan putih, demi kontras.

## Warna

### Netral (permukaan)

**Bg**`#1c1c1c`\
Latar halaman

**Shell**`#232323`\
Wadah aplikasi

**Card**`#2d2d2d`\
Kartu, tabel, tombol bulat

**Card 2**`#363636`\
Input, chip, track bar

**Line**`#3d3d3d`\
Garis pemisah, border

**Ink**`#1b1b1b`\
Teks di atas pastel, stat gelap

**Text**`#f4f3ee`\
Teks utama

**Muted**`#9d9c96`\
Label, teks sekunder

### Aksen & kategori

**Green**`#8fd19e`\
CTA, hero, fokus, Belanja

**Coral**`#f4a58a`\
Aktif, error, Makan

**Yellow**`#dfe57f`\
Toast, avatar, Transport

**Lilac**`#b9aaf2`\
Tagihan

**Pink**`#f08fb4`\
Hiburan

**Grey**`#8b8b86`\
Lainnya

**Sky**`#5fbcf4`\
Kesehatan

**Teal**`#47b3a5`\
Pendidikan

**Amber**`#ccae4e`\
Perjalanan

**Magenta**`#c97adb`\
Langganan

**Clay**`#c79071`\
Hadiah & donasi

## Tipografi

Satu keluarga huruf: **Outfit** (300–600), cadangan system-ui. Judul rapat, isi longgar.

Rp1.250.000Display · 48/600 · -0.03em · angka hero desktop

Rp1.250.000Total · 38/600 · -0.03em

Catat pengeluaranmuH1 · 32/500 (40 desktop) · -0.02em

150.000Input besar · 26/500

Kategori terbesarH2 · 17/500

Teks isi dan chipBody · 14–15/400

Label dan keteranganCaption · 12–13/400 · muted

## Bentuk & spasi

`--r-sm` 16px\
Input

`--r-md` 18px\
Stat

`--r-lg` 24px\
Kartu, tabel

`--r-xl` 36px\
Shell aplikasi

`--r-pill` 99px\
Tombol, chip, nav, bar

### Skala spasi

4 · 6 · 8 · 12 · 14 · 16 · 20 · 24 px. Jarak antar kartu 14px, padding kartu 16px (20px untuk hero).

### Elevasi

**Datar**

Kartu hanya memakai warna, tanpa bayangan.

**Melayang**

`0 10px 30px rgba(0,0,0,.5)` untuk nav dan toast.

**Shell**

`0 30px 60px rgba(0,0,0,.45)` untuk wadah aplikasi.

## Komponen

### Tombol

CTA utama · tinggi 58px · pil hijau · ikon dalam lingkaran ink 44px

Tombol bulat 44px · nonaktif opacity .35

### Chip kategori

Klik untuk mencoba. Aktif: latar coral, teks ink, titik berubah ink.

### Input

Jumlah

Rp

Catatan (opsional)

Status error

Masukkan jumlah yang valid.

Fokus: border hijau 1.5px. Error: teks coral 13px di bawah field.

### Kartu hero & stat

Pengeluaran November 2026

Rp1.250.000

42% dari anggaranSisa Rp1.750.000

Hari ini**Rp47.000**

Rata-rata per hari**Rp52.000**

Total bulan ini**Rp1.250.000**

Transaksi**12**

### Rincian kategori

## Kategori terbesar

MakanRp480.000

TagihanRp420.000

TransportRp87.000

### Tabel riwayat

| Tanggal | Transaksi | Jumlah |
| --- | --- | --- |
| 13 Nov | **Kopi & roti**Makan | Rp42.000 |
| 13 Nov | **Parkir**Transport | Rp5.000 |

### Navigasi, toast, avatar

Pil gelap `#111`, item aktif coral. Di desktop (≥900px) berubah jadi sidebar vertikal 200px.

Transaksi tersimpan T

Toast kuning muncul dari atas, 0.35 detik. Avatar 38px, border line 2px.

## Responsif & gerak

- **Mobile** (di bawah 480px): aplikasi penuh layar, tanpa radius shell, nav melayang di bawah.
- **Desktop** (900px ke atas): sidebar nav, dashboard dua kolom (konten + form lengket 370px), lebar maksimum 1000px.
- **Gerak:** transisi 0.15–0.5 detik; tekan tombol menskala .98; semua transisi mati saat `prefers-reduced-motion`.
- **Aksesibilitas:** fokus berupa outline hijau 2px offset 2px, ikon selalu punya `aria-label`, status pakai `role="status"` / `"alert"`.

## Token CSS

Salin ke `:root` untuk memakai sistem ini.

```
:root {
  /* surface */
  --bg:#1c1c1c; --shell:#232323; --card:#2d2d2d; --card2:#363636; --line:#3d3d3d;
  /* text */
  --text:#f4f3ee; --muted:#9d9c96; --ink:#1b1b1b;
  /* accent / category */
  --coral:#f4a58a; --green:#8fd19e; --yellow:#dfe57f;
  --lilac:#b9aaf2; --pink:#f08fb4; --grey:#8b8b86;
  /* radius */
  --r-sm:16px; --r-md:18px; --r-lg:24px; --r-xl:36px; --r-pill:99px;
  /* type */
  font-family:'Outfit', system-ui, -apple-system, 'Segoe UI', sans-serif;
}

/* kategori → warna */
Makan:coral · Transport:yellow · Belanja:green
Tagihan:lilac · Hiburan:pink · Lainnya:grey
```