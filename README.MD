# LIVORA — Ruang Belajar Ramah Sensorik

LIVORA adalah aplikasi web pembelajaran interaktif yang dirancang dengan pendekatan ramah sensorik (sensory-friendly), terstruktur, dan tenang.

## 1. Target Pengguna

- Rentang Usia: Anak usia 5–10 tahun.
- Kebutuhan Spesifik: Dirancang untuk membantu anak dengan disabilitas intelektual dan disleksia melalui pemecahan suku kata interaktif, pilihan kecepatan suara (Lambat dan Normal), serta tampilan visual yang bersih dan tidak berlebihan.

## 2. Kompatibilitas Perangkat

Aplikasi LIVORA saat ini dioptimalkan untuk penggunaan melalui perangkat Desktop (PC atau Laptop).

Dukungan untuk perangkat Mobile (HP) belum optimal dan belum sepenuhnya disesuaikan.

## 3. Fitur Utama

### 3.1 Eksplorasi Dunia Belajar

#### A. Dunia Rumah

- Ruang di Rumah (10 benda): Sofa, Meja Makan, Jendela, Pintu, Jam Dinding, Televisi, Foto Keluarga, Vas Bunga, Lampu Rumah, dan Sapu Lantai.
- Kamar Tidur (8 benda): Kasur, Bantal, Selimut, Lemari, Lampu Tidur, Jam Weker, Cermin, dan Boneka.
- Dapur (8 benda): Kulkas, Kompor, Piring, Gelas, Sendok, Panci, Wastafel, dan Penanak Nasi.
- Kamar Mandi (8 benda): Handuk, Sabun, Sikat Gigi, Gayung, Sampo, Pasta Gigi, Keran Air, dan Keset.

#### B. Dunia Sekolah

- Ruang Kelas (10 benda): Papan Tulis, Meja, Kursi, Buku, Pensil, Penghapus, Tas, Penggaris, Kotak Pensil, dan Jam Dinding.
- Perpustakaan (10 benda): Buku Cerita, Rak Buku, Kartu Anggota, Meja Baca, Kamus, Pensil, Globe, Pembatas Buku, Ensiklopedia, dan Tanaman Hias.

#### C. Dunia Taman

- Taman Bermain (10 benda): Ayunan, Perosotan, Jungkat-Jungkit, Bangku Taman, Pohon Rindang, Bunga Taman, Tempat Sampah, Kolam Ikan, Lampu Taman, dan Burung Pipit.
- Kolam dan Air Mancur (9 benda): Air Mancur, Ikan Mas, Bunga Teratai, Batu Kolam, Katak Hijau, Bebek, Capung, Bunga Taman, dan Kura-Kura.

### 3.2 Modul Pembelajaran Lainnya

- Akademik Dasar: Mengenal huruf, angka, warna, dan kata.
- Rutinitas Sehari-hari: Latihan langkah-langkah kegiatan harian, seperti mencuci tangan.
- Percakapan Sehari-hari: Latihan sapaan, meminta tolong, dan berpamitan.

### 3.3 Fitur Ramah Disleksia dan Sensorik

- Pemecahan Suku Kata Interaktif: Setiap kata benda dipecah menjadi beberapa suku kata yang dapat disentuh untuk mendengarkan pelafalannya satu per satu.
- Mode Eja Pelan dan Pengatur Kecepatan Suara: Menyediakan pilihan kecepatan suara Lambat dan Normal menggunakan Web Speech API.
- Sudut Tenang dan Istirahat: Fitur jeda yang menenangkan untuk membantu mencegah kelelahan sensorik.
- Panel Aksesibilitas: Menyediakan pengaturan dukungan visual dan audio secara global.

## 4. Teknologi yang Digunakan

### Frontend
- React 18
- Vite 5
- React Router DOM 6

### Styling
- Tailwind CSS 3
- Lucide React Icons

### Animasi dan Audio
- Lottie (lottie-web)
- Web Speech API (speechSynthesis)
- Web Audio API

## 5. Cara Menjalankan Proyek Secara Lokal

### 5.1 Instalasi Dependensi

Jalankan perintah berikut pada terminal:

```bash
npm install
```

### 5.2 Menjalankan Development Server

```bash
npm run dev
```

### 5.3 Build untuk Produksi

```bash
npm run build
```

### 5.4 Pratinjau Hasil Build

```bash
npm run preview
```

## 6. Catatan Pengembangan

LIVORA dikembangkan sebagai platform pembelajaran interaktif dengan fokus pada aksesibilitas, pengalaman belajar yang terstruktur, serta lingkungan digital yang ramah sensorik.

Pengembangan selanjutnya dapat diarahkan pada optimalisasi tampilan Mobile, peningkatan interaktivitas pembelajaran, dan penyempurnaan fitur aksesibilitas.
