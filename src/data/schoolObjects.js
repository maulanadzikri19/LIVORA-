import imgPapanTulis from '../assets/images/classroom-papan-tulis.jpg';
import imgMeja from '../assets/images/classroom-meja.jpg';
import imgKursi from '../assets/images/classroom-kursi.jpg';
import imgBuku from '../assets/images/classroom-buku.jpg';
import imgPensil from '../assets/images/classroom-pensil.jpg';
import imgPenghapus from '../assets/images/classroom-penghapus.jpg';
import imgTas from '../assets/images/classroom-tas.jpg';
import imgPenggaris from '../assets/images/classroom-penggaris.jpg';
import imgKotakPensil from '../assets/images/classroom-kotak-pensil.svg';
import imgJam from '../assets/images/classroom-jam.jpg';

export const SCHOOL_OBJECTS = [
  { 
    id: 'papan-tulis',
    name: 'Papan Tulis',
    shortName: 'Papan Tulis',
    category: 'Ruang Kelas',
    syllables: ['PA', 'PAN', 'TU', 'LIS'],
    image: imgPapanTulis,
    colorBg: 'bg-[#E8F5E9]',
    colorBorder: 'border-[#2E7D32]',
    colorAccent: 'text-[#1B5E20]',
    colorBadge: 'bg-[#C8E6C9] text-[#1B5E20]',
    desc: 'Papan tulis dipakai ibu dan bapak guru untuk menulis pelajaran dan menggambar bersama.',
    audioIntro: 'Papan Tulis. Dipakai guru untuk menulis dan menggambar pelajaran di depan kelas.',
    funFact: 'Tulisan di papan bisa dihapus sampai bersih kembali.',
    actionWord: 'Menulis & Menggambar'
  },
  { 
    id: 'meja',
    name: 'Meja Belajar',
    shortName: 'Meja',
    category: 'Perabot Kelas',
    syllables: ['ME', 'JA'],
    image: imgMeja,
    colorBg: 'bg-[#FFF8E1]',
    colorBorder: 'border-[#FFA000]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE082] text-[#E65100]',
    desc: 'Meja belajar adalah tempat kita meletakkan buku, pensil, dan belajar dengan nyaman.',
    audioIntro: 'Meja Belajar. Tempat kita meletakkan buku dan belajar dengan nyaman dan tenang.',
    funFact: 'Meja kita jaga selalu bersih dan rapi.',
    actionWord: 'Tempat Belajar'
  },
  { 
    id: 'kursi',
    name: 'Kursi Belajar',
    shortName: 'Kursi',
    category: 'Perabot Kelas',
    syllables: ['KUR', 'SI'],
    image: imgKursi,
    colorBg: 'bg-[#EDE7F6]',
    colorBorder: 'border-[#7E57C2]',
    colorAccent: 'text-[#4527A0]',
    colorBadge: 'bg-[#D1C4E9] text-[#4527A0]',
    desc: 'Kursi dipakai untuk duduk tegak dan rapi saat mendengarkan guru dan belajar.',
    audioIntro: 'Kursi Belajar. Tempat kita duduk rapi dan nyaman saat belajar di kelas.',
    funFact: 'Duduk dengan posisi tegak membuat punggung kita sehat.',
    actionWord: 'Tempat Duduk'
  },
  { 
    id: 'buku',
    name: 'Buku Pelajaran',
    shortName: 'Buku',
    category: 'Sumber Belajar',
    syllables: ['BU', 'KU'],
    image: imgBuku,
    colorBg: 'bg-[#E1F5FE]',
    colorBorder: 'border-[#0288D1]',
    colorAccent: 'text-[#01579B]',
    colorBadge: 'bg-[#B3E5FC] text-[#01579B]',
    desc: 'Buku berisi cerita menarik, gambar indah, dan lembar untuk menulis catatan.',
    audioIntro: 'Buku Pelajaran. Di dalam buku ada banyak cerita, gambar indah, dan ilmu yang berguna.',
    funFact: 'Buka halaman buku pelan-pelan agar tidak robek.',
    actionWord: 'Membaca & Membuka'
  },
  { 
    id: 'pensil',
    name: 'Pensil Tulis',
    shortName: 'Pensil',
    category: 'Alat Tulis',
    syllables: ['PEN', 'SIL'],
    image: imgPensil,
    colorBg: 'bg-[#FFF3E0]',
    colorBorder: 'border-[#FB8C00]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE0B2] text-[#E65100]',
    desc: 'Pensil memiliki ujung runcing untuk menulis huruf, angka, dan membuat gambar indah.',
    audioIntro: 'Pensil Tulis. Ujungnya runcing untuk menulis huruf, angka, dan membuat gambar.',
    funFact: 'Pegang pensil dengan santai, tidak perlu terlalu ditekan.',
    actionWord: 'Menulis Huruf'
  },
  { 
    id: 'penghapus',
    name: 'Penghapus',
    shortName: 'Penghapus',
    category: 'Alat Tulis',
    syllables: ['PENG', 'HA', 'PUS'],
    image: imgPenghapus,
    colorBg: 'bg-[#FCE4EC]',
    colorBorder: 'border-[#EC407A]',
    colorAccent: 'text-[#AD1457]',
    colorBadge: 'bg-[#F8BBD0] text-[#AD1457]',
    desc: 'Penghapus karet lembut untuk membersihkan tulisan pensil yang salah.',
    audioIntro: 'Penghapus. Jika ada tulisan yang keliru, kita bisa menghapusnya sampai bersih.',
    funFact: 'Tidak apa-apa salah menulis, kita bisa coba lagi!',
    actionWord: 'Memperbaiki Tulisan'
  },
  { 
    id: 'tas',
    name: 'Tas Sekolah',
    shortName: 'Tas',
    category: 'Perlengkapan',
    syllables: ['TAS'],
    image: imgTas,
    colorBg: 'bg-[#E0F2F1]',
    colorBorder: 'border-[#26A69A]',
    colorAccent: 'text-[#004D40]',
    colorBadge: 'bg-[#B2DFDB] text-[#004D40]',
    desc: 'Tas sekolah punya kantong kuat untuk membawa buku, kotak pensil, dan bekal air minum.',
    audioIntro: 'Tas Sekolah. Rumah aman untuk membawa semua buku dan alat tulis ke sekolah.',
    funFact: 'Gendong tas di kedua bahu agar punggungmu tetap seimbang.',
    actionWord: 'Menyimpan Barang'
  },
  { 
    id: 'penggaris',
    name: 'Penggaris',
    shortName: 'Penggaris',
    category: 'Alat Ukur',
    syllables: ['PENG', 'GA', 'RIS'],
    image: imgPenggaris,
    colorBg: 'bg-[#F3E5F5]',
    colorBorder: 'border-[#AB47BC]',
    colorAccent: 'text-[#6A1B9A]',
    colorBadge: 'bg-[#E1BEE7] text-[#6A1B9A]',
    desc: 'Penggaris lurus dengan angka-angka untuk menggambar garis yang lurus dan mengukur panjang.',
    audioIntro: 'Penggaris. Dipakai untuk membuat garis lurus yang rapi di buku catatan.',
    funFact: 'Ada angka 1, 2, 3 sampai 30 di sepanjang sisinya.',
    actionWord: 'Membuat Garis'
  },
  { 
    id: 'kotak-pensil',
    name: 'Kotak Pensil',
    shortName: 'Kotak Pensil',
    category: 'Perlengkapan',
    syllables: ['KO', 'TAK', 'PEN', 'SIL'],
    image: imgKotakPensil,
    colorBg: 'bg-[#FFF9C4]',
    colorBorder: 'border-[#FBC02D]',
    colorAccent: 'text-[#F57F17]',
    colorBadge: 'bg-[#FFF59D] text-[#F57F17]',
    desc: 'Kotak pensil menyimpan pensil, penghapus, dan penggaris agar selalu rapi dan tidak hilang.',
    audioIntro: 'Kotak Pensil. Tempat menyimpan pensil dan penghapus agar tidak tercecer dan mudah ditemukan.',
    funFact: 'Tutup kotak pensil rapat-rapat setelah selesai dipakai.',
    actionWord: 'Merapikan Alat'
  },
  { 
    id: 'jam-dinding',
    name: 'Jam Dinding',
    shortName: 'Jam',
    category: 'Ruang Kelas',
    syllables: ['JAM', 'DIN', 'DING'],
    image: imgJam,
    colorBg: 'bg-[#EFEBE9]',
    colorBorder: 'border-[#8D6E63]',
    colorAccent: 'text-[#4E342E]',
    colorBadge: 'bg-[#D7CCC8] text-[#4E342E]',
    desc: 'Jam dinding di atas papan tulis yang menunjukkan waktu mulai belajar dan waktu istirahat.',
    audioIntro: 'Jam Dinding. Jarum jam berputar pelan menunjukkan waktu belajar dan waktu pulang.',
    funFact: 'Teng-teng-teng! Saat jarum jam tepat, lonceng sekolah berbunyi.',
    actionWord: 'Melihat Waktu'
  }
];
