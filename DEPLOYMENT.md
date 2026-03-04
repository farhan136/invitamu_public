# Panduan Deployment (Vercel vs Netlify)

## 1. Perbandingan: Vercel vs Netlify

Keduanya sangat bagus dan memiliki tier gratis yang sangat cukup untuk undangan pernikahan.

| Fitur | Vercel (Rekomendasi) | Netlify |
| :--- | :--- | :--- |
| **Kecepatan Website** | ⭐⭐⭐⭐⭐ (Edge Network sangat cepat) | ⭐⭐⭐⭐ (Cepat) |
| **Kemudahan** | ⭐⭐⭐⭐ (Mudah via Git/CLI) | ⭐⭐⭐⭐⭐ (Bisa Drag & Drop folder) |
| **Fokus** | Framework Modern (Next.js, React) | Static Sites & CMS |
| **Limit Gratis** | Sangat Longgar | Sangat Longgar |

**Kesimpulan:**
- Pilih **Netlify** jika Anda ingin cara termudah (tinggal seret folder dari komputer ke browser).
- Pilih **Vercel** jika Anda ingin performa maksimal dan terlihat lebih "pro" (atau jika Anda menggunakan GitHub).

## 2. Analisa Keamanan Data (Security)

> "Apakah ada data sensitive? Harus pakai .env?"

### Analisa:
Web Anda adalah **Static HTML** (Vanilla JS). Artinya, **tidak ada server** di sisi Vercel/Netlify yang memproses kode rahasia. Semua kode berjalan di browser pengunjung.

### Fakta Penting:
1.  **SCRIPT_URL Apps Script**: URL ini (`https://script.google.com/...`) **PASTI AKAN TERLIHAT** oleh pengunjung yang paham IT (via menu "Inspect Element" > Network).
2.  **Apakah Bahaya?**: Tidak terlalu. Script yang saya buat (`Code.gs`) aman karena:
    -   Hanya menerima data TEXT untuk disimpan ke Sheet.
    -   Hanya mengambil data FOTO yang memang untuk publik.
    -   Tidak bisa dipakai untuk menghapus file atau mencuri data akun Google Anda.

### Perlukah `.env`?
Untuk project ini: **TIDAK PERLU / SUSAH DIPAKAI.**

Kenapa? Karena ini HTML biasa tanpa "Build System" (seperti Vite/Webpack). Browser tidak bisa membaca file `.env`.
- Jika Anda memaksa pakai `.env`, Anda harus install Node.js build tools dulu (lebih ribet).
- Mengingat URL-nya juga pada akhirnya terlihat di browser, menyimpannya di `.env` hanya berguna supaya URL tidak terlihat di **GitHub** (jika source code sipublish ke publik).

**Saran Saya:**
Langsung saja taruh URL-nya di `index.html`. Jika Anda upload ke GitHub, pastikan reponya **PRIVATE** agar URL script tidak di-crawl bot spammer.

---

## 3. Cara Deploy (Pilih Satu)

### Opsi A: Netlify (Paling Gampang - Drag & Drop)
1. Buka [app.netlify.com](https://app.netlify.com) (Login/Daftar).
2. Di halaman Dashboard, Anda akan melihat kotak bertuliskan: *"Drag and drop your site output folder here"*.
3. Buka File Explorer di komputer Anda.
4. Tarik satu folder `invitamu` langsung ke kotak di browser tersebut.
5. Tunggu upload selesai.
6. Website langsung online! Anda bisa ganti nama domain di "Site Settings".

### Opsi B: Vercel (Lebih Cepat & Professional)
Anda perlu install Vercel CLI di terminal Linux Anda.

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```
2. **Login**:
   ```bash
   vercel login
   ```
   (Pilih Continue with Email/GitHub).
3. **Deploy**:
   Di dalam folder `invitamu`, jalankan:
   ```bash
   vercel
   ```
4. **Jawab Pertanyaan**:
   - Set up and deploy? **Y**
   - Which scope? (Enter)
   - Link to existing project? **N**
   - Project name? (Enter / ketik `undangan-fardan-icha`)
   - In which directory? (Enter / `./`)
   - Auto-detect settings? **N** (Ketik N karena ini cuma HTML biasa)
   - Build Command? (Kosongkan/Enter)
   - Output Directory? (Kosongkan/Enter)
   - Development Command? (Kosongkan/Enter)

5. Tunggu sebentar, link produksi akan muncul!
