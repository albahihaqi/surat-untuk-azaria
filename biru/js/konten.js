/* =====================================================================
   KONTEN.JS — VERSI BIRU (biru lembut)
   Panduan penerima versi ini: Azaria
   ---------------------------------------------------------------------
   Ini satu-satunya berkas yang perlu kamu edit sehari-hari.
   1. Cari tanda "UBAH DI SINI".
   2. Ubah teks di dalam tanda kutip "...". Jangan hapus tanda kutip,
      koma di akhir baris, atau kurung { } [ ].
   3. Simpan (Ctrl+S), lalu muat ulang browser (F5).
   Tulis {penerima} atau {pengirim} di teks mana pun. Keduanya otomatis
   diganti dengan nama di bagian NAMA di bawah ini.
   Nomor baris setiap pengaturan ada di PANDUAN-EDIT-KONTEN.txt.
   ===================================================================== */

window.KONTEN = {

  tema: "biru",   // nama versi (tidak perlu diubah)

  /* ---------- UBAH DI SINI: NAMA ---------- */
  penerima: "Azaria",
  pengirim: "Hanip",

  /* ---------- UBAH DI SINI: SAMPUL ---------- */
  sampul: {
    judul: "A Special Letter",
    subjudul: "Just for You",
    petunjuk: "Click wax to open",
    labelSegel: "Buka amplop"           // dibacakan pembaca layar untuk segel
  },

  /* ---------- UBAH DI SINI: SAPAAN ---------- */
  sapaan: {
    pembuka: "To my beloved…",
    nama: "{penerima}"
  },

  /* ---------- UBAH DI SINI: MUSIK ----------
     berkas: lokasi lagu dihitung dari folder versi ini.
     "../assets/audio/" = folder assets/audio di folder utama. */
  musik: {
    berkas: "../assets/audio/sal-priadi-besok-kita-pergi-makan.mp3",
    judul: "Ada sedikit lagu buat ayang dengerin",
    labelPutar: "Putar",
    labelJeda: "Jeda",
    statusAwal: "Tekan Putar buat nemenin kamu sambil baca",
    statusMemuat: "Menyiapkan lagu…",
    statusMain: "Sedang diputar",
    statusJeda: "Dijeda",
    pesanTertahan: "Ketuk Putar sekali lagi untuk memulai lagu.",
    pesanGagal: "Lagu belum bisa diputar. Pastikan berkas {berkas} ada."
  },

  /* ---------- UBAH DI SINI: SURAT UTAMA ---------- */
  surat: {
    judulBaris1: "Love Letter’s",
    judulBaris2: "for You",
    salam: "Halowwww sayangku cintaku my luffkuuu",
    paragraf: [
      "Thank you sayangg for being someone yang selalu ada dan bikin hari-hariku terasa jauh lebih berarti. I’m really grateful that somehow, di antara banyaknya insan di dunia ini anjayy, aku bisa dipertemukan sama bidadari secantik kamu. Thank you sudah mau terus nemenin aku di setiap fase pas aku lagi senang maupun pas lagi susah. Babe mungkin nggak selalu sadar, but the little things you do selalu bikin aku makin jatuh cinta slebew mcuahh xixixi, dan aku juga minta maaf ya babe kalau selama ini aku masih banyak salah atau kurangnya.",
      "Semangat terus ya bubub buat PKL-nya di rumah sakit. I know it won’t always be easy, tapi aku percaya kamu pasti bisa melewatinya dengan hebat. Semoga dilancarkan semua tugas, kegiatan, dan laporannya, dan semoga teman-teman kamu di sana selalu support dan bikin hari-hari kamu lebih ringan.",
      "I hope you know how special you are to me, and I really hope we can keep growing together dan melangkah ke jenjang yang lebih serius ke depannya. There’s always someone here who’s cheering for you, loving you, and wishing the best for you. Please take care of yourself, keep smiling, and never forget that you’re the only one in my heart and loved more than you know. kan hiu makan tahu (Cakep), Can I call you cintaku?, Manisku, sayangku, I love you ❤️."
    ],
    penutupTanda: "Make With Love",
    namaTanda: "{pengirim}",
    tombolTampilkan: "Tampilkan semua teks",
    kecepatanKetik: 22                  // jeda antarhuruf (milidetik); makin kecil makin cepat
  },

  /* ---------- UBAH DI SINI: FOTO (tepat 9 slot) ----------
     berkas     : lokasi foto, contoh "assets/foto/foto-1.jpg"
                  (berkasnya ada di folder assets/foto/ milik versi ini).
     keterangan : tulisan tangan di bawah foto.
     Bentuk dan ukuran bingkai otomatis mengikuti rasio foto (tegak,
     mendatar, atau persegi), jadi foto tampil utuh tanpa terpotong.
     Mengganti foto: timpa berkasnya dengan nama yang sama.
     Isi "....." kalau slot tidak dipakai; kartu kosong tetap rapi. */
  judulGaleri: "Hands down, these are my favorite photos of you",
  labelTutupFoto: "Tutup",
  foto: [
    { // slot 1
      berkas: "assets/foto/foto-1.jpg",
      keterangan: "You made Kauman even prettier"
    },
    { // slot 2
      berkas: "assets/foto/foto-2.jpg",
      keterangan: "Sunglasses on, sweetness to go"
    },
    { // slot 3
      berkas: "assets/foto/foto-3.jpg",
      keterangan: "A giant cat and my favorite smile"
    },
    { // slot 4
      berkas: "assets/foto/foto-4.jpg",
      keterangan: "You’re my favorite part of the weekend"
    },
    { // slot 5
      berkas: "assets/foto/foto-5.jpg",
      keterangan: "The sweetest smile at Lesung Pipi"
    },
    { // slot 6
      berkas: "assets/foto/foto-6.jpg",
      keterangan: "I’d fall for you at every turn"
    },
    { // slot 7
      berkas: "assets/foto/foto-7.jpg",
      keterangan: "A little kiss under the flowers"
    },
    { // slot 8
      berkas: "assets/foto/foto-8.jpg",
      keterangan: "Blue skies and my favorite adventure buddy"
    },
    { // slot 9
      berkas: "assets/foto/foto-9.jpg",
      keterangan: "That little pout gets me every time"
    }
  ],

  /* ---------- UBAH DI SINI: ENAM ALASAN ----------
     Tiga pertama tampil di kiri, tiga berikutnya di kanan (laptop). */
  judulAlasan1: "Reason Why",
  judulAlasan2: "You Special",
  alasan: [
    "Kamu selalu tahu cara bikin aku tersenyum.",
    "Cara kamu perhatian, even in little things.",
    "Kamu selalu jadi tempat yang nyaman buat aku.",
    "Senang rasanya bisa cerita apa aja sama kamu.",
    "Kamu selalu bikin aku nyaman.",
    "Dan yang paling spesial, karena kamu adalah my babe yang paling lucu."
  ],

  /* ---------- UBAH DI SINI: PENUTUP ---------- */
  penutup: {
    baris1: "Sampai di sini dulu ya sayang surat kecilnya.",
    baris2: "Thank you for reading it sampai akhir.",
    baris3: "Let's work our way into our next chapter ♡"
  },

  /* ---------- UBAH DI SINI: MYSTERY BOX ----------
     video: lokasi video kejutan, dihitung dari folder versi ini. */
  mysteryBox: {
    video: "../assets/video/video-teks-misteri.mp4",
    tombolBuka: "Buka Mystery Box",
    tombolPutarVideo: "Putar video",
    tombolUlang: "Putar ulang",
    tombolTutup: "Tutup",
    petunjukPutarHP: "Putar HP ke posisi horizontal untuk melihat video lebih besar",
    pesanGagal: "Video belum bisa diputar. Pastikan berkas {berkas} ada."
  },

  /* ---------- UBAH DI SINI: DEKORASI ----------
     Gambar dekorasi versi ini ada di folder biru/assets/dekorasi/.
     Tiap versi punya folder dekorasi sendiri.
     berkas   : nama berkas yang dipakai. Mengganti gambar: timpa berkas
                di folder itu dengan nama yang sama, lalu muat ulang.
     cadangan : dipakai selama berkas utama belum ada.
                "bawaan" = gambar sederhana buatan kode, "" = tidak ada.
     lebar    : lebar tampil di laptop dalam piksel; di HP mengecil sendiri.
     tampil   : ubah ke false untuk menyembunyikan dekorasi itu.
     kelopak  : kelopak dan hati kecil yang melayang di latar (jumlah 0-40). */
  folderDekorasi: "assets/dekorasi/",
  dekorasi: {
    wax:      { berkas: "wax.webp",           cadangan: "bawaan",           lebar: 104, tampil: true },  // segel emas
    perangko: { berkas: "perangko.webp",      cadangan: "bawaan",           lebar: 104, tampil: true },  // perangko di amplop
    bunga:    { berkas: "bunga.webp",         cadangan: "",                 lebar: 210, tampil: true },  // bunga di amplop
    lily:     { berkas: "kupu-kupu.webp",     cadangan: "",                 lebar: 130, tampil: true },  // kupu-kupu dekat sapaan
    pita:     { berkas: "pita.webp",          cadangan: "",                 lebar: 96,  tampil: true },  // pita di pemutar
    musik:    { berkas: "musik.webp",         cadangan: "bawaan",           lebar: 92,  tampil: true },  // sampul lagu kecil
    vinil:    { berkas: "vinil.webp",         gerak: "vinil-bergerak.gif",  lebar: 104, tampil: true },  // diam / berputar
    bingkai:  { berkas: "bingkai.webp",       cadangan: "",                 lebar: 300, tampil: true },  // untaian bunga di tepi atas kertas surat
    burung:   { berkas: "burung.webp",        cadangan: "",                 lebar: 230, tampil: true },  // di sisi surat
    kamera:   { berkas: "boneka.webp",        cadangan: "",                 lebar: 170, tampil: true },  // boneka dekat galeri
    ceri:     { berkas: "awan.webp",          cadangan: "",                 lebar: 170, tampil: true },  // awan dekat galeri
    tulip:    { berkas: "bunga.webp",         cadangan: "",                 lebar: 230, tampil: true },  // bunga di enam alasan
    box:      { berkas: "box.webp",           cadangan: "bawaan",           lebar: 200, tampil: true },  // Mystery Box
    kelopak:  { jumlah: 14, tampil: true }                                                 // kelopak melayang
  },

  /* ---------- UBAH DI SINI: PALET WARNA ----------
     Kode warna HEX (#RRGGBB). Fungsi tiap warna ada di PALET-WARNA.txt.
     Bagian dalam amplop, bayangan, dan selotip dihitung otomatis. */
  palet: {
    latar: "#DCE9F6",         // latar halaman
    amplop: "#AFC8E1",        // amplop di sampul
    kertas: "#F7FBFF",        // kertas surat, bingkai foto, kartu
    teksUtama: "#172F48",     // judul dan isi surat
    teksSekunder: "#435C75",  // tulisan kecil
    tombol: "#24527A",        // tombol utama
    teksTombol: "#FFFFFF",    // tulisan di atas tombol
    aksen: "#7399BD"          // garis, selotip, pita
  }
};
