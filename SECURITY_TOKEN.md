# RSVP Security Token — Panduan Setup

Sistem RSVP menggunakan **secret token** untuk memverifikasi bahwa setiap request yang masuk berasal dari website undangan Anda — bukan dari bot atau orang iseng.

## ⚠️ Wajib Dilakukan Sebelum Deploy

Token di repo ini sudah diganti dengan **placeholder**. Anda **harus** membuat token sendiri sebelum deploy.

---

## Cara Membuat Token Anda Sendiri

1. **Generate token acak** — salin output dari salah satu cara berikut:
   - Di terminal:
     ```bash
     openssl rand -hex 16
     ```
   - Atau gunakan website: [randomkeygen.com](https://randomkeygen.com) / [random.org/strings](https://www.random.org/strings/)

2. **Set token di `Code.gs`**:
   ```javascript
   const VALID_TOKEN = "token-unik-anda-disini";
   ```

3. **Set token yang SAMA di `index.html`** (cari `const SECRET_TOKEN`):
   ```javascript
   const SECRET_TOKEN = "token-unik-anda-disini";
   ```

4. **Redeploy Google Apps Script** (karena `Code.gs` berubah):
   - Buka Apps Script Editor
   - Klik **Deploy > Manage Deployments > Edit > New Version > Deploy**

---

## Cara Kerja

```
Browser Tamu          index.html            Code.gs (Google)
     |                    |                     |
     |-- Submit RSVP ---> |                     |
     |                    |-- POST { data,       |
     |                    |   token: "..." } --> |
     |                    |                     |-- Cek token ✅/❌
     |                    |                     |-- Simpan ke Sheet
     |                    | <-- { status: ok } --|
     | <-- Berhasil ----  |                     |
```

- ✅ Token benar → data RSVP disimpan ke Google Spreadsheet
- ❌ Token salah/tidak ada → ditolak dengan error `"Unauthorized"`

---

## Tingkat Keamanan

| Level | Metode | Keterangan |
| :--- | :--- | :--- |
| 🔒 **Dasar (default)** | Secret Token | Mencegah ~85% spam bot. Token visible di source code browser. |
| 🔒🔒 **Lebih Kuat** | Google reCAPTCHA v3 | Lebih kompleks, tapi hampir tidak ada bot yang bisa lolos. |

Untuk undangan pernikahan, **level dasar sudah sangat cukup**. Tamu-tamu Anda bukan hacker 😄

---

## Catatan Penting

- Token ini **terlihat oleh siapapun** yang membuka DevTools > Network di browser mereka.
- Namun, orang biasa tidak akan melakukan ini.
- Yang paling penting: bot spammer otomatis **tidak akan tahu token Anda**.
- Jangan commit token asli Anda ke repo publik.
