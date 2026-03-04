# 💍 InvitaMu — Undangan Pernikahan Digital

**InvitaMu** adalah template **undangan pernikahan digital** yang cantik dan mudah dikustomisasi, dibangun dengan HTML, CSS, dan JavaScript murni. Tanpa framework. Semua konten diatur lewat satu file `data.json`, sehingga sangat mudah dipersonalisasi untuk siapa saja.

> **Live Demo**: *(Deploy milikmu dan taruh linknya di sini!)*

---

## ✨ Fitur

| Fitur | Keterangan |
| :--- | :--- |
| 📱 **Mobile-First** | Desain responsif, dioptimalkan untuk HP |
| 🎵 **Background Music** | Memutar lagu otomatis saat interaksi |
| 🎬 **Background Video** | Video sinematik di hero section (fallback ke gambar di mobile) |
| 💌 **Sistem RSVP** | Tamu bisa konfirmasi kehadiran & kirim ucapan |
| 📖 **Love Story** | Timeline perjalanan cinta pasangan |
| 🖼️ **Galeri Foto** | Lightbox gallery dengan lazy loading |
| 🗺️ **Detail Acara** | Info Akad & Resepsi dengan link Google Maps |
| 🎁 **Amplop Digital** | Detail rekening bank untuk hadiah digital |
| 👤 **Nama Tamu** | Sapaan personal via URL parameter (`?to=`) |
| ⚡ **Optimasi Gambar** | Auto-resize gambar sesuai layar (hemat ~75–80% bandwidth) |
| 🔒 **Keamanan RSVP** | Validasi berbasis token untuk mencegah spam |
| 🌐 **Multi-Bahasa** | UI Indonesia & Inggris (via `?lang=eng`) |

---

## 🗂️ Struktur Project

```
invitamu_public/
├── index.html              # Halaman utama undangan (semua UI ada di sini)
├── data.json               # 👈 Semua konten yang bisa dikustomisasi
├── Code.gs                 # Google Apps Script (backend untuk RSVP)
├── generate_assets.js      # 🔧 Auto-deteksi aset & update data.json
│
├── groom/                  # Foto pengantin pria (1 gambar)
├── bride/                  # Foto pengantin wanita (1 gambar)
├── gallery/                # Foto-foto galeri pernikahan
├── bg_video/               # File video background
├── bg_audio/               # File musik background
│
├── GOOGLE_SETUP.md         # 📘 Panduan setup backend RSVP
├── DEPLOYMENT.md           # 📘 Panduan deploy ke Vercel / Netlify
├── SECURITY_TOKEN.md       # 📘 Panduan keamanan token RSVP
└── OPTIMIZATION.md         # 📘 Detail sistem optimasi gambar
```

---

## 🚀 Cara Menggunakan

### Langkah 1 — Clone Repository

```bash
git clone https://github.com/your-username/invitamu_public.git
cd invitamu_public
```

---

### Langkah 2 — Ganti Aset dengan Milikmu

Hapus file contoh di folder-folder berikut, lalu masukkan file milikmu sendiri:

| Folder | Isi | Format yang Didukung |
| :--- | :--- | :--- |
| `groom/` | 1 foto pengantin pria | `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif` |
| `bride/` | 1 foto pengantin wanita | `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif` |
| `gallery/` | Foto-foto prewedding / pernikahan | `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif` |
| `bg_video/` | Video background | `.mp4`, `.webm`, `.mov`, `.avi` |
| `bg_audio/` | Musik / lagu latar | `.mp3`, `.wav`, `.ogg`, `.m4a` |

> **Tips**: Nama file tidak penting — `generate_assets.js` akan mendeteksinya secara otomatis.

---

### Langkah 3 — Jalankan `generate_assets.js`

Setelah menaruh file-file aset, jalankan script ini untuk **otomatis memperbarui `data.json`** dengan path file yang benar:

```bash
node generate_assets.js
```

**Yang dilakukan script ini:**
1. Memindai semua folder aset (`groom/`, `bride/`, `gallery/`, `bg_video/`, `bg_audio/`)
2. Mendeteksi file-file valid berdasarkan ekstensi
3. Memperbarui field yang sesuai di `data.json`:
   - `couple.groom.image` → gambar pertama di `groom/`
   - `couple.bride.image` → gambar pertama di `bride/`
   - `gallery` → semua gambar di `gallery/`
   - `media.background_video` → video pertama di `bg_video/`
   - `media.audio` → audio pertama di `bg_audio/`
4. Menyimpan `data.json` yang sudah diperbarui

**Contoh output:**
```
Found 1 groom images.
Found 1 bride images.
Found 6 gallery images.
Found 1 background video(s).
Found 1 background audio(s).
✅ data.json updated successfully!
```

> ⚠️ **Penting**: Jalankan `node generate_assets.js` setiap kali kamu menambah, menghapus, atau mengganti nama file aset. Jika tidak, `data.json` akan merujuk ke file yang sudah tidak ada.

---

### Langkah 4 — Edit Konten di `data.json`

Buka `data.json` dan edit field-field yang **TIDAK** di-generate otomatis oleh `generate_assets.js`:

```jsonc
{
    "couple": {
        "groom": {
            "name": "Ahmad",                    // ✏️ Nama pendek (untuk tampilan)
            "fullName": "Ahmad Fauzan",          // ✏️ Nama lengkap
            "family": "Putra Kedua dari Keluarga", // ✏️ Keterangan keluarga
            "parents": "Bpk. Budi & Ibu Sari",  // ✏️ Nama orang tua
            "image": "groom/foto-kamu.jpg"       // ✅ Otomatis oleh generate_assets.js
        },
        "bride": { ... }
    },
    "event": {
        "date": "2026-02-07T11:00:00",           // ✏️ Tanggal acara (format ISO)
        "akad": {
            "day": "SABTU",                      // ✏️ Hari
            "date": "07 Februari 2026",          // ✏️ Tanggal tampilan
            "time": "08:00 WIB - 10:00 WIB",    // ✏️ Rentang waktu
            "venue": "Gedung Serbaguna",         // ✏️ Nama tempat
            "address": "Jl. Contoh No.1, ...",   // ✏️ Alamat lengkap
            "map_url": "https://maps.app.goo.gl/..." // ✏️ Link Google Maps
        },
        "resepsi": { ... }
    },
    "story": [                                    // ✏️ Timeline love story
        { "year": "2018", "title": "...", "description": "..." },
        ...
    ],
    "gallery": [ ... ],                           // ✅ Otomatis oleh generate_assets.js
    "gifts": [                                    // ✏️ Rekening untuk amplop digital
        { "bank": "BCA", "accountHolder": "...", "accountNumber": "..." }
    ],
    "media": {
        "background_video": "...",               // ✅ Otomatis oleh generate_assets.js
        "background_image_fallback": "https://picsum.photos/1920/1080?blur=2",
        "cover_image": "https://picsum.photos/1920/1080",
        "audio": "..."                           // ✅ Otomatis oleh generate_assets.js
    },
    "verse": {                                    // ✏️ Ayat Al-Quran / kutipan
        "text": "...",
        "source": "QS. Ar-Rum: 21"
    }
}
```

> Field bertanda ✅ dikelola otomatis oleh `generate_assets.js`. Field bertanda ✏️ perlu diedit manual.

---

### Langkah 5 — Setup Backend RSVP

Form RSVP mengirim data ke **Google Apps Script** (gratis) yang menyimpan ke **Google Spreadsheet**. Tidak butuh database atau server berbayar.

> 📘 **Panduan lengkap**: [GOOGLE_SETUP.md](./GOOGLE_SETUP.md) — Ikuti langkah demi langkah untuk menghubungkan undanganmu dengan Google Sheets.

#### Ringkasan:
1. Buat **Google Spreadsheet** baru (untuk menyimpan data RSVP).
2. Buka **Extensions > Apps Script** di spreadsheet tersebut.
3. Paste seluruh isi `Code.gs` dan **simpan**.
4. **Generate token keamanan** (lihat Langkah 6).
5. Klik **Deploy > New Deployment** → pilih **Web App** → akses: **"Anyone"**.
6. Salin **Web App URL** yang dihasilkan.
7. Buka `index.html`, cari `const SCRIPT_URL = "..."` dan paste URL-mu di situ.

#### Batas Gratis:
| Resource | Limit |
| :--- | :--- |
| Eksekusi script | ~20.000 / hari |
| User bersamaan | 30 simultan |
| Bandwidth Drive | ~10 TB / hari |

Lebih dari cukup untuk undangan pernikahan.

---

### Langkah 6 — Set Token Keamanan

Untuk mencegah spam, form RSVP menggunakan **secret token**. Kamu **wajib** membuat token sendiri sebelum deploy.

> 📘 **Panduan lengkap**: [SECURITY_TOKEN.md](./SECURITY_TOKEN.md) — Penjelasan detail cara kerja token dan cara menggantinya.

#### Langkah Cepat:

1. **Generate token acak**:
   ```bash
   openssl rand -hex 16
   ```

2. **Set token di `Code.gs`**:
   ```javascript
   const VALID_TOKEN = "token-hasil-generate-mu";
   ```

3. **Set token yang SAMA di `index.html`** (cari `const SECRET_TOKEN`):
   ```javascript
   const SECRET_TOKEN = "token-hasil-generate-mu";
   ```

4. **Redeploy Apps Script** setelah mengubah `Code.gs`.

> ⚠️ Token placeholder di repo ini (`GANTI_DENGAN_TOKEN_RAHASIA_ANDA`) hanya untuk demo. **Selalu generate token sendiri saat deploy.**

---

### Langkah 7 — Jalankan di Lokal

Karena halaman memuat `data.json` via `fetch()`, kamu **harus** menjalankannya lewat local server:

```bash
# Menggunakan Python (sudah terinstall di kebanyakan sistem)
python3 -m http.server 8000
```

Lalu buka: **http://localhost:8000**

> ⚠️ **Jangan buka `index.html` langsung** (sebagai path `file://`) — akan muncul error CORS. Selalu gunakan local server.

---

### Langkah 8 — Deploy ke Internet

Deploy gratis dalam hitungan menit. **Panduan lengkap**: [DEPLOYMENT.md](./DEPLOYMENT.md)

#### Opsi A: Netlify (Paling Mudah — Drag & Drop)
1. Buka [app.netlify.com](https://app.netlify.com) dan daftar.
2. Seret folder project-mu ke dashboard Netlify.
3. Selesai! Website-mu sudah online.

#### Opsi B: Vercel (Lebih Cepat & Profesional)
```bash
npm i -g vercel
vercel login
vercel
```
Ikuti instruksi. Saat ditanya Build Command / Output Directory, biarkan **kosong** (ini project HTML biasa).

---

## 💌 Personalisasi Sapaan Tamu

Kirim link unik ke setiap tamu dengan menambahkan `?to=Nama Tamu` di akhir URL:

```
https://domainmu.com/?to=Budi+Santoso
```

Undangan akan menyapa: **"Kepada Yth. Budi Santoso"**

Kamu juga bisa ganti bahasa UI ke Inggris:

```
https://domainmu.com/?to=John+Doe&lang=eng
```

---

## 🔄 Ringkasan Alur Kerja

```
1. Clone repo
2. Ganti aset di groom/, bride/, gallery/, bg_video/, bg_audio/
3. Jalankan: node generate_assets.js      ← otomatis update data.json
4. Edit data.json secara manual            ← nama, tanggal, venue, dll.
5. Setup Google Apps Script                ← untuk backend RSVP
6. Set token keamanan                      ← di Code.gs dan index.html
7. Test di lokal                           ← python3 -m http.server 8000
8. Deploy ke Vercel / Netlify              ← hosting gratis
```

---

## 📖 Dokumentasi Lanjutan

| File | Isi |
| :--- | :--- |
| 📘 [GOOGLE_SETUP.md](./GOOGLE_SETUP.md) | Panduan lengkap setup backend RSVP dengan Google Apps Script |
| 📘 [SECURITY_TOKEN.md](./SECURITY_TOKEN.md) | Cara kerja token keamanan RSVP dan cara menggantinya |
| 📘 [DEPLOYMENT.md](./DEPLOYMENT.md) | Cara deploy ke Vercel atau Netlify |
| 📘 [OPTIMIZATION.md](./OPTIMIZATION.md) | Sistem optimasi gambar (penghematan bandwidth) |

---

## ❓ FAQ

### Apakah perlu Node.js?
Hanya untuk menjalankan `generate_assets.js` (scanner aset). Website-nya sendiri murni HTML/CSS/JS — tidak perlu build step.

### Bagaimana kalau saya tidak setup backend RSVP?
Undangan tetap berfungsi sempurna! Bagian RSVP akan menampilkan pesan **"Gagal memuat ucapan dari server"**, tapi semua bagian lain (foto, countdown, story, galeri, amplop digital) tetap berjalan normal.

### Bisa pakai gambar sendiri selain dari Unsplash?
Tentu! Cukup taruh file `.jpg`/`.png`/`.webp` milikmu di folder yang sesuai lalu jalankan `node generate_assets.js`. Fitur optimasi gambar bekerja optimal dengan URL Unsplash, tapi gambar lokal juga berfungsi dengan baik.

### Apakah benar-benar gratis?
Ya, 100% gratis. Website-nya static HTML (hosting gratis di Vercel/Netlify), dan backend RSVP menggunakan Google Apps Script (kuota gratis lebih dari cukup).

---

## 📄 Lisensi

Project ini dilisensikan di bawah [MIT License](./LICENSE) — bebas digunakan, dimodifikasi, dan didistribusikan.

---

*Dibuat dengan ❤️ untuk semua pasangan yang ingin undangan digital cantik tanpa ribet.*
