// Data benda-benda di dalam rumah untuk Dunia Rumah
import imgBedroomBoneka from '../assets/images/bedroom-boneka.jpg';
import imgBedroomJamWeker from '../assets/images/bedroom-jam-weker.jpg';
import imgBedroomLampuTidur from '../assets/images/bedroom-lampu-tidur.jpg';
import imgBedroomLemari from '../assets/images/bedroom-lemari.jpg';
import imgBedroomSelimut from '../assets/images/bedroom-selimut.jpg';
import imgBedroomBantal from '../assets/images/bedroom-bantal.jpg';
import imgBedroomKasur from '../assets/images/bedroom-kasur.jpg';
import imgBedroomCermin from '../assets/images/bedroom-cermin.jpg';
import imgKitchenWastafel from '../assets/images/kitchen-wastafel.jpg';
import imgKitchenGelas from '../assets/images/kitchen-gelas.jpg';
import imgKitchenPiring from '../assets/images/kitchen-piring.jpg';
import imgKitchenKompor from '../assets/images/kitchen-kompor.jpg';
import imgKitchenKulkas from '../assets/images/kitchen-kulkas.jpg';
import imgKitchenPanci from '../assets/images/kitchen-panci.jpg';
import imgKitchenRiceCooker from '../assets/images/kitchen-rice-cooker.jpg';
import imgRoomBedroom from '../assets/images/room-bedroom-custom.jpg';
import imgRoomKitchen from '../assets/images/room-kitchen-custom.jpg';
import imgRoomBathroom from '../assets/images/room-bathroom-custom.jpg';
import imgBathroomHanduk from '../assets/images/bathroom-handuk.jpg';
import imgBathroomSabun from '../assets/images/bathroom-sabun.jpg';
import imgBathroomSikatGigi from '../assets/images/bathroom-sikat-gigi.jpg';
import imgBathroomGayung from '../assets/images/bathroom-gayung.jpg';
import imgBathroomSampo from '../assets/images/bathroom-sampo.jpg';
import imgBathroomPastaGigi from '../assets/images/bathroom-pasta-gigi.jpg';
import imgBathroomKeranAir from '../assets/images/bathroom-keran-air.jpg';
import imgBathroomKeset from '../assets/images/bathroom-keset.jpg';
import imgHomeSofa from '../assets/images/home-sofa.jpg';
import imgHomeJendela from '../assets/images/home-jendela.jpg';
import imgHomeMejaMakan from '../assets/images/home-meja-makan.jpg';
import imgHomePintu from '../assets/images/home-pintu.jpg';
import imgHomeJamDinding from '../assets/images/home-jam-dinding.jpg';
import imgHomeTelevisi from '../assets/images/home-televisi.jpg';
import imgHomeFoto from '../assets/images/home-foto.jpg';
import imgHomeVasBunga from '../assets/images/home-vas-bunga.jpg';
import imgHomeLampu from '../assets/images/home-lampu.jpg';
import imgHomeSapu from '../assets/images/home-sapu.jpg';

export const HOME_OBJECTS = [
  {
    id: 'sofa',
    name: 'Sofa Ruang Tamu',
    shortName: 'Sofa',
    category: 'Ruang Tamu',
    syllables: ['SO', 'FA'],
    image: imgHomeSofa,
    emoji: '🛋️',
    colorBg: 'bg-[#E8F5E9]',
    colorBorder: 'border-[#2E7D32]',
    colorAccent: 'text-[#1B5E20]',
    colorBadge: 'bg-[#C8E6C9] text-[#1B5E20]',
    desc: 'Sofa adalah tempat duduk yang empuk di ruang tamu untuk bersantai bersama keluarga.',
    audioIntro: 'Sofa Ruang Tamu. Tempat duduk yang empuk untuk bersantai dan mengobrol bersama keluarga.',
    funFact: 'Duduk dengan rapi di sofa membuat ruang tamu selalu nyaman!',
    actionWord: 'Duduk Santai'
  },
  {
    id: 'meja-makan',
    name: 'Meja Makan',
    shortName: 'Meja Makan',
    category: 'Ruang Makan',
    syllables: ['ME', 'JA', 'MA', 'KAN'],
    image: imgHomeMejaMakan,
    emoji: '🍽️',
    colorBg: 'bg-[#FFF8E1]',
    colorBorder: 'border-[#FFA000]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE082] text-[#E65100]',
    desc: 'Meja makan adalah tempat kita meletakkan makanan dan makan bersama keluarga dengan tenang.',
    audioIntro: 'Meja Makan. Tempat kita makan bersama keluarga dengan rapi dan bersyukur.',
    funFact: 'Biasakan mencuci tangan sebelum duduk di meja makan!',
    actionWord: 'Makan Bersama'
  },
  {
    id: 'jendela',
    name: 'Jendela Rumah',
    shortName: 'Jendela',
    category: 'Ruang Tamu',
    syllables: ['JEN', 'DE', 'LA'],
    image: imgHomeJendela,
    emoji: '🪟',
    colorBg: 'bg-[#E1F5FE]',
    colorBorder: 'border-[#0288D1]',
    colorAccent: 'text-[#01579B]',
    colorBadge: 'bg-[#B3E5FC] text-[#01579B]',
    desc: 'Jendela membiarkan cahaya matahari dan udara segar masuk ke dalam rumah di pagi hari.',
    audioIntro: 'Jendela Rumah. Tempat masuknya sinar matahari pagi dan udara segar.',
    funFact: 'Buka jendela di pagi hari agar udara di dalam rumah tetap segar!',
    actionWord: 'Masuk Udara Segar'
  },
  {
    id: 'pintu',
    name: 'Pintu Rumah',
    shortName: 'Pintu',
    category: 'Ruang Tamu',
    syllables: ['PIN', 'TU'],
    image: imgHomePintu,
    emoji: '🚪',
    colorBg: 'bg-[#EDE7F6]',
    colorBorder: 'border-[#7E57C2]',
    colorAccent: 'text-[#4527A0]',
    colorBadge: 'bg-[#D1C4E9] text-[#4527A0]',
    desc: 'Pintu adalah jalan masuk dan keluar rumah serta menjaga rumah tetap aman saat ditutup.',
    audioIntro: 'Pintu Rumah. Jalan masuk dan keluar rumah yang bisa dibuka dan dikunci.',
    funFact: 'Biasakan mengetuk pintu dan mengucapkan salam sebelum masuk rumah!',
    actionWord: 'Jalan Masuk'
  },
  {
    id: 'jam-dinding-rumah',
    name: 'Jam Dinding',
    shortName: 'Jam Dinding',
    category: 'Ruang Keluarga',
    syllables: ['JAM', 'DIN', 'DING'],
    image: imgHomeJamDinding,
    emoji: '🕰️',
    colorBg: 'bg-[#FFF3E0]',
    colorBorder: 'border-[#FB8C00]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE0B2] text-[#E65100]',
    desc: 'Jam dinding tergantung di tembok ruang keluarga untuk menunjukkan waktu sepanjang hari.',
    audioIntro: 'Jam Dinding. Menunjukkan waktu pagi, siang, sore, dan malam di rumah.',
    funFact: 'Melihat jam membantu kita tahu kapan waktunya belajar, makan, dan istirahat!',
    actionWord: 'Melihat Waktu'
  },
  {
    id: 'televisi',
    name: 'Televisi',
    shortName: 'Televisi',
    category: 'Ruang Keluarga',
    syllables: ['TE', 'LE', 'VI', 'SI'],
    image: imgHomeTelevisi,
    emoji: '📺',
    colorBg: 'bg-[#FCE4EC]',
    colorBorder: 'border-[#EC407A]',
    colorAccent: 'text-[#AD1457]',
    colorBadge: 'bg-[#F8BBD0] text-[#AD1457]',
    desc: 'Televisi menampilkan gambar dan suara acara hiburan atau pengetahuan untuk ditonton bersama.',
    audioIntro: 'Televisi. Layar yang menampilkan gambar bergerak dan suara.',
    funFact: 'Jangan menonton televisi terlalu dekat agar mata kita tetap sehat!',
    actionWord: 'Menonton Acara'
  },
  {
    id: 'foto-keluarga',
    name: 'Foto Keluarga',
    shortName: 'Foto',
    category: 'Ruang Keluarga',
    syllables: ['FO', 'TO'],
    image: imgHomeFoto,
    emoji: '🖼️',
    colorBg: 'bg-[#E0F2F1]',
    colorBorder: 'border-[#26A69A]',
    colorAccent: 'text-[#004D40]',
    colorBadge: 'bg-[#B2DFDB] text-[#004D40]',
    desc: 'Bingkai foto keluarga dipajang di dinding atau meja untuk mengenang momen indah bersama.',
    audioIntro: 'Foto Keluarga. Gambar kenangan bahagia bersama ayah, ibu, dan saudara.',
    funFact: 'Melihat foto keluarga membuat kita ingat momen hangat bersama orang tersayang!',
    actionWord: 'Kenangan Indah'
  },
  {
    id: 'vas-bunga',
    name: 'Vas Bunga',
    shortName: 'Vas Bunga',
    category: 'Ruang Tamu',
    syllables: ['VAS', 'BU', 'NGA'],
    image: imgHomeVasBunga,
    emoji: '💐',
    colorBg: 'bg-[#F3E5F5]',
    colorBorder: 'border-[#AB47BC]',
    colorAccent: 'text-[#6A1B9A]',
    colorBadge: 'bg-[#E1BEE7] text-[#6A1B9A]',
    desc: 'Vas berisi bunga segar diletakkan di atas meja tamu supaya ruangan terlihat cantik dan harum.',
    audioIntro: 'Vas Bunga. Wadah cantik berisi bunga berwarna-warni untuk menghias meja tamu.',
    funFact: 'Ganti air di dalam vas secara rutin agar bunga tetap segar!',
    actionWord: 'Menghias Meja'
  },
  {
    id: 'lampu-rumah',
    name: 'Lampu Rumah',
    shortName: 'Lampu',
    category: 'Ruang Tamu',
    syllables: ['LAM', 'PU'],
    image: imgHomeLampu,
    emoji: '💡',
    colorBg: 'bg-[#FFF9C4]',
    colorBorder: 'border-[#FBC02D]',
    colorAccent: 'text-[#F57F17]',
    colorBadge: 'bg-[#FFF59D] text-[#F57F17]',
    desc: 'Lampu menerangi seluruh ruangan di rumah saat sore dan malam hari agar kita bisa melihat dengan jelas.',
    audioIntro: 'Lampu Rumah. Memberi cahaya terang di dalam rumah saat malam tiba.',
    funFact: 'Matikan lampu saat keluar ruangan atau di siang hari untuk menghemat listrik!',
    actionWord: 'Menerangi Ruangan'
  },
  {
    id: 'sapu-lantai',
    name: 'Sapu Lantai',
    shortName: 'Sapu',
    category: 'Kebersihan Rumah',
    syllables: ['SA', 'PU'],
    image: imgHomeSapu,
    emoji: '🧹',
    colorBg: 'bg-[#EFEBE9]',
    colorBorder: 'border-[#8D6E63]',
    colorAccent: 'text-[#4E342E]',
    colorBadge: 'bg-[#D7CCC8] text-[#4E342E]',
    desc: 'Sapu lantai dipakai untuk membersihkan debu dan kotoran di lantai rumah agar selalu bersih.',
    audioIntro: 'Sapu Lantai. Alat untuk menyapu debu agar lantai rumah bersih dan nyaman.',
    funFact: 'Menyapu lantai setiap hari membuat rumah sehat dan bebas debu!',
    actionWord: 'Menyapu Lantai'
  }
];

export const BEDROOM_OBJECTS = [
  {
    id: 'kasur-tidur',
    name: 'Kasur Empuk',
    shortName: 'Kasur',
    category: 'Kamar Tidur',
    syllables: ['KA', 'SUR'],
    image: imgBedroomKasur,
    emoji: '🛏️',
    colorBg: 'bg-[#E1F5FE]',
    colorBorder: 'border-[#0288D1]',
    colorAccent: 'text-[#01579B]',
    colorBadge: 'bg-[#B3E5FC] text-[#01579B]',
    desc: 'Kasur adalah tempat tidur yang empuk dan nyaman untuk beristirahat di malam hari.',
    funFact: 'Rapikan kasur setiap pagi setelah bangun tidur!',
    actionWord: 'Tempat Tidur'
  },
  {
    id: 'bantal-tidur',
    name: 'Bantal',
    shortName: 'Bantal',
    category: 'Kamar Tidur',
    syllables: ['BAN', 'TAL'],
    image: imgBedroomBantal,
    emoji: '🛌',
    colorBg: 'bg-[#EDE7F6]',
    colorBorder: 'border-[#7E57C2]',
    colorAccent: 'text-[#4527A0]',
    colorBadge: 'bg-[#D1C4E9] text-[#4527A0]',
    desc: 'Bantal lembut menopang kepala agar tidur lebih nyenyak dan leher terasa nyaman.',
    funFact: 'Tepuk-tepuk bantal perlahan agar kembali mengembang empuk!',
    actionWord: 'Menyangga Kepala'
  },
  {
    id: 'selimut',
    name: 'Selimut Hangat',
    shortName: 'Selimut',
    category: 'Kamar Tidur',
    syllables: ['SE', 'LI', 'MUT'],
    image: imgBedroomSelimut,
    emoji: '🧣',
    colorBg: 'bg-[#FCE4EC]',
    colorBorder: 'border-[#EC407A]',
    colorAccent: 'text-[#AD1457]',
    colorBadge: 'bg-[#F8BBD0] text-[#AD1457]',
    desc: 'Selimut menjaga tubuh kita tetap hangat saat udara malam terasa dingin.',
    funFact: 'Lipat selimut dengan rapi setiap pagi sebelum berangkat sekolah!',
    actionWord: 'Menghangatkan Badan'
  },
  {
    id: 'lemari-pakaian',
    name: 'Lemari Pakaian',
    shortName: 'Lemari',
    category: 'Kamar Tidur',
    syllables: ['LE', 'MA', 'RI'],
    image: imgBedroomLemari,
    emoji: '🚪',
    colorBg: 'bg-[#FFF3E0]',
    colorBorder: 'border-[#FB8C00]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE0B2] text-[#E65100]',
    desc: 'Lemari pakaian dipakai untuk menyimpan baju, celana, dan seragam agar tetap bersih.',
    funFact: 'Tutup kembali pintu lemari setelah mengambil baju!',
    actionWord: 'Menyimpan Baju'
  },
  {
    id: 'lampu-tidur',
    name: 'Lampu Tidur',
    shortName: 'Lampu Tidur',
    category: 'Kamar Tidur',
    syllables: ['LAM', 'PU', 'TI', 'DUR'],
    image: imgBedroomLampuTidur,
    emoji: '🛋️',
    colorBg: 'bg-[#FFF9C4]',
    colorBorder: 'border-[#FBC02D]',
    colorAccent: 'text-[#F57F17]',
    colorBadge: 'bg-[#FFF59D] text-[#F57F17]',
    desc: 'Lampu tidur memberi cahaya redup yang tenang agar kamar terasa nyaman saat tidur.',
    funFact: 'Cahaya redup membantu mata kita beristirahat lebih cepat!',
    actionWord: 'Cahaya Tenang'
  },
  {
    id: 'jam-weker',
    name: 'Jam Weker',
    shortName: 'Jam Weker',
    category: 'Kamar Tidur',
    syllables: ['JAM', 'WE', 'KER'],
    image: imgBedroomJamWeker,
    emoji: '⏰',
    colorBg: 'bg-[#E8F5E9]',
    colorBorder: 'border-[#2E7D32]',
    colorAccent: 'text-[#1B5E20]',
    colorBadge: 'bg-[#C8E6C9] text-[#1B5E20]',
    desc: 'Jam weker berbunyi di pagi hari untuk membangunkan kita tepat waktu.',
    funFact: 'Bangun pagi membuat kita siap sarapan dan tidak terlambat!',
    actionWord: 'Membangunkan Pagi'
  },
  {
    id: 'cermin-kamar',
    name: 'Cermin',
    shortName: 'Cermin',
    category: 'Kamar Tidur',
    syllables: ['CER', 'MIN'],
    image: imgBedroomCermin,
    emoji: '🪞',
    colorBg: 'bg-[#E0F2F1]',
    colorBorder: 'border-[#26A69A]',
    colorAccent: 'text-[#004D40]',
    colorBadge: 'bg-[#B2DFDB] text-[#004D40]',
    desc: 'Cermin membantu kita melihat kerapian baju dan rambut sebelum keluar kamar.',
    funFact: 'Senyumlah di depan cermin setiap pagi untuk memulai hari dengan senang!',
    actionWord: 'Merapikan Diri'
  },
  {
    id: 'boneka',
    name: 'Boneka Kesayangan',
    shortName: 'Boneka',
    category: 'Kamar Tidur',
    syllables: ['BO', 'NE', 'KA'],
    image: imgBedroomBoneka,
    emoji: '🧸',
    colorBg: 'bg-[#EFEBE9]',
    colorBorder: 'border-[#8D6E63]',
    colorAccent: 'text-[#4E342E]',
    colorBadge: 'bg-[#D7CCC8] text-[#4E342E]',
    desc: 'Boneka lembut menemani kita bermain santai dan beristirahat di kamar tidur.',
    funFact: 'Letakkan boneka di sudut kasur atau rak mainan supaya kamar tetap rapi!',
    actionWord: 'Teman Bermain'
  }
];

export const KITCHEN_OBJECTS = [
  {
    id: 'kulkas-dapur',
    name: 'Kulkas',
    shortName: 'Kulkas',
    category: 'Dapur',
    syllables: ['KUL', 'KAS'],
    image: imgKitchenKulkas,
    emoji: '🧊',
    colorBg: 'bg-[#E1F5FE]',
    colorBorder: 'border-[#0288D1]',
    colorAccent: 'text-[#01579B]',
    colorBadge: 'bg-[#B3E5FC] text-[#01579B]',
    desc: 'Kulkas mendinginkan air minum, susu, buah, dan sayur agar tetap segar.',
    funFact: 'Jangan membuka pintu kulkas terlalu lama agar dinginnya tetap terjaga!',
    actionWord: 'Mendinginkan Makanan'
  },
  {
    id: 'kompor-dapur',
    name: 'Kompor',
    shortName: 'Kompor',
    category: 'Dapur',
    syllables: ['KOM', 'POR'],
    image: imgKitchenKompor,
    emoji: '🍳',
    colorBg: 'bg-[#FFF3E0]',
    colorBorder: 'border-[#FB8C00]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE0B2] text-[#E65100]',
    desc: 'Kompor dipakai untuk memasak makanan hangat. Anak-anak selalu didampingi orang tua di dekat kompor.',
    funFact: 'Selalu jaga jarak aman saat kompor sedang menyala!',
    actionWord: 'Memasak'
  },
  {
    id: 'piring',
    name: 'Piring Makan',
    shortName: 'Piring',
    category: 'Dapur',
    syllables: ['PI', 'RING'],
    image: imgKitchenPiring,
    emoji: '🍽️',
    colorBg: 'bg-[#E8F5E9]',
    colorBorder: 'border-[#2E7D32]',
    colorAccent: 'text-[#1B5E20]',
    colorBadge: 'bg-[#C8E6C9] text-[#1B5E20]',
    desc: 'Piring dipakai untuk meletakkan nasi, lauk, dan buah saat kita makan.',
    funFact: 'Pegang piring dengan kedua tangan agar tidak jatuh!',
    actionWord: 'Wadah Makanan'
  },
  {
    id: 'gelas',
    name: 'Gelas Minum',
    shortName: 'Gelas',
    category: 'Dapur',
    syllables: ['GE', 'LAS'],
    image: imgKitchenGelas,
    emoji: '🥛',
    colorBg: 'bg-[#E0F2F1]',
    colorBorder: 'border-[#26A69A]',
    colorAccent: 'text-[#004D40]',
    colorBadge: 'bg-[#B2DFDB] text-[#004D40]',
    desc: 'Gelas dipakai untuk minum air putih, susu, atau jus buah segar.',
    funFact: 'Minum air putih setiap hari membuat badan kita sehat dan bertenaga!',
    actionWord: 'Tempat Minum'
  },
  {
    id: 'sendok-garpu',
    name: 'Sendok & Garpu',
    shortName: 'Sendok',
    category: 'Dapur',
    syllables: ['SEN', 'DOK'],
    emoji: '🥄',
    colorBg: 'bg-[#FFF8E1]',
    colorBorder: 'border-[#FFA000]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE082] text-[#E65100]',
    desc: 'Sendok dan garpu membantu kita mengambil makanan dengan rapi dan bersih.',
    funFact: 'Cuci sendok dan piring setelah selesai makan!',
    actionWord: 'Alat Makan'
  },
  {
    id: 'panci',
    name: 'Panci Masak',
    shortName: 'Panci',
    category: 'Dapur',
    syllables: ['PAN', 'CI'],
    image: imgKitchenPanci,
    emoji: '🍲',
    colorBg: 'bg-[#FCE4EC]',
    colorBorder: 'border-[#EC407A]',
    colorAccent: 'text-[#AD1457]',
    colorBadge: 'bg-[#F8BBD0] text-[#AD1457]',
    desc: 'Panci dipakai untuk memasak sayur sup hangat dan merebus air di dapur.',
    funFact: 'Panci panas harus diangkat menggunakan kain pelindung oleh orang dewasa!',
    actionWord: 'Merebus Sup'
  },
  {
    id: 'wastafel-dapur',
    name: 'Tempat Cuci Piring',
    shortName: 'Wastafel',
    category: 'Dapur',
    syllables: ['WAS', 'TA', 'FEL'],
    image: imgKitchenWastafel,
    emoji: '🚰',
    colorBg: 'bg-[#EDE7F6]',
    colorBorder: 'border-[#7E57C2]',
    colorAccent: 'text-[#4527A0]',
    colorBadge: 'bg-[#D1C4E9] text-[#4527A0]',
    desc: 'Tempat cuci piring mengalirkan air bersih untuk mencuci piring, gelas, dan buah-buahan.',
    funFact: 'Matikan keran air setelah selesai mencuci agar tidak boros air!',
    actionWord: 'Mencuci Bersih'
  },
  {
    id: 'rice-cooker',
    name: 'Penanak Nasi',
    shortName: 'Penanak Nasi',
    category: 'Dapur',
    syllables: ['PE', 'NA', 'NAK', 'NA', 'SI'],
    image: imgKitchenRiceCooker,
    emoji: '🍚',
    colorBg: 'bg-[#EFEBE9]',
    colorBorder: 'border-[#8D6E63]',
    colorAccent: 'text-[#4E342E]',
    colorBadge: 'bg-[#D7CCC8] text-[#4E342E]',
    desc: 'Penanak nasi memasak beras menjadi nasi putih yang pulen dan hangat.',
    funFact: 'Tutup rapat penanak nasi supaya nasinya tetap hangat dan lembut!',
    actionWord: 'Memasak Nasi'
  }
];

export const BATHROOM_OBJECTS = [
  {
    id: 'handuk-mandi',
    name: 'Handuk',
    shortName: 'Handuk',
    category: 'Kamar Mandi',
    syllables: ['HAN', 'DUK'],
    image: imgBathroomHanduk,
    emoji: '🛁',
    colorBg: 'bg-[#E1F5FE]',
    colorBorder: 'border-[#0288D1]',
    colorAccent: 'text-[#01579B]',
    colorBadge: 'bg-[#B3E5FC] text-[#01579B]',
    desc: 'Handuk lembut dipakai untuk mengeringkan tubuh dan rambut setelah mandi.',
    funFact: 'Jemur handuk setelah dipakai agar tetap kering dan wangi!',
    actionWord: 'Mengeringkan Badan'
  },
  {
    id: 'sabun-mandi',
    name: 'Sabun Mandi',
    shortName: 'Sabun',
    category: 'Kamar Mandi',
    syllables: ['SA', 'BUN'],
    image: imgBathroomSabun,
    emoji: '🧼',
    colorBg: 'bg-[#FCE4EC]',
    colorBorder: 'border-[#EC407A]',
    colorAccent: 'text-[#AD1457]',
    colorBadge: 'bg-[#F8BBD0] text-[#AD1457]',
    desc: 'Sabun menghasilkan busa wangi untuk membersihkan kotoran dan kuman di tubuh.',
    funFact: 'Bilas busa sabun dengan air bersih sampai tidak licin lagi!',
    actionWord: 'Membersihkan Badan'
  },
  {
    id: 'sikat-gigi',
    name: 'Sikat Gigi',
    shortName: 'Sikat Gigi',
    category: 'Kamar Mandi',
    syllables: ['SI', 'KAT', 'GI', 'GI'],
    image: imgBathroomSikatGigi,
    emoji: '🪥',
    colorBg: 'bg-[#E8F5E9]',
    colorBorder: 'border-[#2E7D32]',
    colorAccent: 'text-[#1B5E20]',
    colorBadge: 'bg-[#C8E6C9] text-[#1B5E20]',
    desc: 'Sikat gigi dipakai bersama pasta gigi untuk menjaga gigi tetap putih, bersih, dan sehat.',
    funFact: 'Sikat gigi dua kali sehari: pagi setelah sarapan dan malam sebelum tidur!',
    actionWord: 'Menyikat Gigi'
  },
  {
    id: 'gayung',
    name: 'Gayung Air',
    shortName: 'Gayung',
    category: 'Kamar Mandi',
    syllables: ['GA', 'YUNG'],
    image: imgBathroomGayung,
    emoji: '🥣',
    colorBg: 'bg-[#FFF3E0]',
    colorBorder: 'border-[#FB8C00]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE0B2] text-[#E65100]',
    desc: 'Gayung dipakai untuk mengambil air dari bak mandi dan menyiramkannya ke badan.',
    funFact: 'Gunakan air secukupnya saat mandi agar air tidak cepat habis!',
    actionWord: 'Mengambil Air'
  },
  {
    id: 'sampo',
    name: 'Sampo Rambut',
    shortName: 'Sampo',
    category: 'Kamar Mandi',
    syllables: ['SAM', 'PO'],
    image: imgBathroomSampo,
    emoji: '🧴',
    colorBg: 'bg-[#EDE7F6]',
    colorBorder: 'border-[#7E57C2]',
    colorAccent: 'text-[#4527A0]',
    colorBadge: 'bg-[#D1C4E9] text-[#4527A0]',
    desc: 'Sampo dipakai saat keramas agar rambut terasa bersih, lembut, dan harum.',
    funFact: 'Pejamkan mata saat membilas sampo supaya busa tidak masuk ke mata!',
    actionWord: 'Mencuci Rambut'
  },
  {
    id: 'pasta-gigi',
    name: 'Pasta Gigi',
    shortName: 'Pasta Gigi',
    category: 'Kamar Mandi',
    syllables: ['PAS', 'TA', 'GI', 'GI'],
    image: imgBathroomPastaGigi,
    emoji: '🫧',
    colorBg: 'bg-[#E0F2F1]',
    colorBorder: 'border-[#26A69A]',
    colorAccent: 'text-[#004D40]',
    colorBadge: 'bg-[#B2DFDB] text-[#004D40]',
    desc: 'Pasta gigi dioleskan sedikit di atas sikat gigi supaya gigi kuat dan nafas segar.',
    funFact: 'Pakai pasta gigi sebesar biji jagung saja sudah cukup!',
    actionWord: 'Menyegarkan Gigi'
  },
  {
    id: 'keran-air',
    name: 'Keran Air',
    shortName: 'Keran Air',
    category: 'Kamar Mandi',
    syllables: ['KE', 'RAN', 'A', 'IR'],
    image: imgBathroomKeranAir,
    emoji: '🚿',
    colorBg: 'bg-[#FFF8E1]',
    colorBorder: 'border-[#FFA000]',
    colorAccent: 'text-[#E65100]',
    colorBadge: 'bg-[#FFE082] text-[#E65100]',
    desc: 'Keran air dibuka untuk mengalirkan air bersih, dan ditutup kembali setelah selesai dipakai.',
    funFact: 'Selalu pastikan keran tertutup rapat supaya air tidak menetes terus!',
    actionWord: 'Mengalirkan Air'
  },
  {
    id: 'keset',
    name: 'Keset Kaki',
    shortName: 'Keset',
    category: 'Kamar Mandi',
    syllables: ['KE', 'SET'],
    image: imgBathroomKeset,
    emoji: '🧶',
    colorBg: 'bg-[#EFEBE9]',
    colorBorder: 'border-[#8D6E63]',
    colorAccent: 'text-[#4E342E]',
    colorBadge: 'bg-[#D7CCC8] text-[#4E342E]',
    desc: 'Keset diletakkan di depan pintu kamar mandi untuk mengeringkan telapak kaki yang basah.',
    funFact: 'Keringkan kaki di keset agar lantai luar tidak licin dan kita tidak terpeleset!',
    actionWord: 'Mengeringkan Kaki'
  }
];

export const HOME_ROOMS = {
  'living-room': {
    title: 'Mengenal Benda di Rumah',
    subtitle: 'Dunia Rumah • Ruang di Rumah',
    items: HOME_OBJECTS,
    showHeroImage: true,
    bannerEmoji: '🏠',
    bannerDesc: 'Kenali benda-benda di seluruh ruangan rumah bersama Kiko.'
  },
  bedroom: {
    title: 'Mengenal Benda di Kamar Tidur',
    subtitle: 'Dunia Rumah • Kamar Tidur',
    items: BEDROOM_OBJECTS,
    showHeroImage: true,
    heroImage: imgRoomBedroom,
    bannerEmoji: '🛏️',
    bannerDesc: 'Kasur, bantal, selimut, lemari, dan benda nyaman untuk beristirahat.'
  },
  kitchen: {
    title: 'Mengenal Benda di Dapur',
    subtitle: 'Dunia Rumah • Dapur',
    items: KITCHEN_OBJECTS,
    showHeroImage: true,
    heroImage: imgRoomKitchen,
    bannerEmoji: '🍳',
    bannerDesc: 'Kulkas, kompor, piring, gelas, dan perlengkapan makan bersama.'
  },
  bathroom: {
    title: 'Mengenal Benda di Kamar Mandi',
    subtitle: 'Dunia Rumah • Kamar Mandi',
    items: BATHROOM_OBJECTS,
    showHeroImage: true,
    heroImage: imgRoomBathroom,
    bannerEmoji: '🛁',
    bannerDesc: 'Handuk, sabun, sikat gigi, gayung, dan perlengkapan menjaga kebersihan.'
  }
};
