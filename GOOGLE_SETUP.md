# Panduan Setup Google Invitation

Ikuti langkah-langkah ini untuk menghubungkan undangan digital Anda dengan Google Drive dan Google Sheets.

## 1. Persiapan Google Drive & Sheets
1. Buka [Google Drive](https://drive.google.com).
2. Buat Folder baru dengan nama, misal: `Undangan Pernikahan`.
3. Di dalam folder tersebut, buat folder-folder berikut (huruf kecil semua):
   - `groom` (masukkan foto pengantin pria di sini, cukup 1 foto)
   - `bride` (masukkan foto pengantin wanita di sini, cukup 1 foto)
   - `bg_video` (masukkan video background di sini, opsional)
   - `bg_music` (masukkan file mp3 background di sini)
   - `gallery` (masukkan foto-foto galeri di sini)
4. Buat **Google Spreadsheet** baru di folder utama, beri nama misal `RSVP Data`.

## 2. Setup Google Apps Script
1. Buka spreadsheet yang baru dibuat.
2. Klik menu **Extensions** > **Apps Script**.
3. Hapus kode yang ada di `Code.gs`.
4. Copy seluruh isi file `Code.gs` yang ada di project folder Anda dan paste ke editor script.
5. Simpan project (Ctrl + S), beri nama misal `Undangan Backend`.

## 3. Deploy Script
1. Di halaman Apps Script, klik tombol **Deploy** (kanan atas) > **New deployment**.
2. Klik icon roda gigi (Select type) > pilih **Web app**.
3. Isi konfigurasi:
   - **Description**: `v1`
   - **Execute as**: `Me` (email anda)
   - **Who has access**: `Anyone` (PENTING! agar tamu bisa akses tanpa login)
4. Klik **Deploy**.
5. Salin **Web App URL** yang muncul (seperti `https://script.google.com/macros/s/.../exec`).

## 4. Koneksikan ke Web
1. Buka file `index.html` di kode editor Anda.
2. Cari variabel `const SCRIPT_URL` (atau bagian fetch data).
3. Paste URL yang tadi disalin ke situ.

## 5. Cara Penggunaan
- **Ubah Foto/Musik**: Cukup upload/hapus file di folder Google Drive yang sesuai.
- **Lihat RSVP**: Buka spreadsheet `RSVP Data` > Tab `RSVP`.
- **Custom Nama Tamu**: Tambahkan `?to=Nama Tamu` di akhir link undangan.
  - Contoh: `invitamu.com/?to=Budi+Santoso` -> "Kepada Yth. Budi Santoso"

## FAQ & Limitasi (Penting!)
### Apakah ini Gratis?
**YA, 100% Gratis** selama Anda menggunakan akun Google (Gmail) biasa. Tidak ada biaya bulanan.

### Apakah ada Masa Kadaluarsa?
**TIDAK ADA.** Deploy script akan aktif selamanya selama akun Google Anda aktif dan file projectnya tidak Anda hapus.

### Batasan (Quota) Gratisan Google:
Meskipun gratis, Google memberlakukan batasan harian yang sangat longgar (lebih dari cukup untuk undangan pernikahan):
- **Jumlah Eksekusi**: ~20,000 / hari (Artinya bisa melayani sekitar 20.000 tamu per hari).
- **Concurrent Users**: 30 eksekusi bersamaan (Sangat jarang terlampaui kecuali ribuan orang membuka detik yang sama).
- **Drive Bandwidth**: Sekitar 10TB download per hari.

> **Tips**: Jika script error karena terlalu ramai (sangat jarang terjadi), undangan Anda akan otomatis kembali menggunakan data default (local JSON) sehingga tamu tetap bisa melihat undangan.
