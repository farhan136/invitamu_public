# Optimasi Asset Undangan Pernikahan

## 📱 Responsive Image Loading

Aplikasi ini telah dioptimasi untuk memuat gambar dengan ukuran yang sesuai berdasarkan ukuran layar perangkat, menghemat bandwidth dan mempercepat loading terutama di perangkat mobile.

## 🎯 Fitur Optimasi

### 1. **Deteksi Ukuran Layar**
- Otomatis mendeteksi lebar layar perangkat
- Menyesuaikan ukuran dan kualitas gambar berdasarkan layar
- Mendukung high-DPI screens (Retina display, dll)

### 2. **Optimasi Berdasarkan Tipe Gambar**

#### Background Images
- **Mobile (≤480px)**: 480px width, 60% quality
- **Tablet (≤768px)**: 768px width, 70% quality
- **Desktop (≤1024px)**: 1024px width, 75% quality
- **Large Desktop (>1024px)**: 1920px width, 80% quality

#### Couple Photos (Polaroid)
- **Mobile (≤480px)**: 400px width, 70% quality
- **Desktop (>480px)**: 600px width, 80% quality

#### Gallery Images
- **Mobile (≤480px)**: 300px width, 65% quality
- **Tablet (≤768px)**: 500px width, 70% quality
- **Desktop (>768px)**: 800px width, 75% quality

### 3. **Lazy Loading**
- Semua gambar menggunakan `loading="lazy"` attribute
- Gambar hanya dimuat saat akan terlihat di viewport
- Menghemat bandwidth untuk gambar yang tidak dilihat

### 4. **Lightbox Quality**
- Gallery menggunakan gambar optimized untuk thumbnail
- Saat dibuka di lightbox, menggunakan gambar original dengan kualitas tinggi
- Memberikan pengalaman terbaik saat melihat detail gambar

### 5. **Video Optimization**
- Mobile devices: Menggunakan static image sebagai pengganti video
- Desktop: Menggunakan video background untuk efek yang lebih menarik

## 💾 Penghematan Bandwidth

### Contoh Penghematan (per gambar):

**Gallery Image di Mobile:**
- Sebelum: ~800KB (800px @ 80% quality)
- Sesudah: ~150KB (300px @ 65% quality)
- **Penghematan: ~81%**

**Background Image di Mobile:**
- Sebelum: ~2.5MB (1920px @ 80% quality)
- Sesudah: ~200KB (480px @ 60% quality)
- **Penghematan: ~92%**

**Total untuk 1 halaman lengkap di mobile:**
- Sebelum: ~5-7MB
- Sesudah: ~1-1.5MB
- **Penghematan: ~75-80%**

## 🚀 Manfaat

1. **Loading Lebih Cepat**: Terutama di koneksi mobile/3G/4G
2. **Hemat Kuota**: Pengunjung menggunakan lebih sedikit data
3. **Better UX**: Halaman lebih responsif dan cepat
4. **SEO Friendly**: Google menyukai website yang cepat
5. **Battery Efficient**: Mengurangi penggunaan baterai di mobile

## 🔧 Cara Kerja

Fungsi `optimizeImageUrl()` secara otomatis:
1. Mendeteksi ukuran layar saat ini
2. Menentukan ukuran optimal berdasarkan tipe gambar
3. Menyesuaikan untuk high-DPI screens (maksimal 2x)
4. Mengupdate URL parameter Unsplash (`w`, `q`, `auto`, `fit`)
5. Mengembalikan URL yang sudah dioptimasi

## 📊 Browser Support

- ✅ Chrome/Edge (modern)
- ✅ Firefox (modern)
- ✅ Safari (iOS & macOS)
- ✅ Mobile browsers (Android & iOS)
- ✅ Lazy loading native support di semua modern browsers

## 🎨 Kualitas Visual

Meskipun ukuran file lebih kecil, kualitas visual tetap terjaga karena:
- Ukuran gambar disesuaikan dengan ukuran tampilan
- Kualitas disesuaikan dengan kebutuhan (mobile tidak perlu kualitas setinggi desktop)
- High-DPI screens tetap mendapat gambar yang tajam (2x resolution)

---

**Catatan**: Optimasi ini bekerja optimal dengan gambar dari Unsplash. Untuk gambar dari sumber lain, pastikan CDN/hosting mendukung parameter resize dinamis.
