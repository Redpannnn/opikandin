// ==================== DATA UNDANGAN ====================
// Semua teks, tanggal, foto, rekening, dan cerita diatur dari file ini.
export const WEDDING_DATA = {
  couple: {
    groom: {
      firstName: "Opik",
      fullName: "Taufik hidayat",
      parent: "Putra dari",
      parentNames: "Bapak Uu Suardi & Ibu Sumiyati",
      photo: "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/OPIK.jpg",
    },
    bride: {
      firstName: "Andin",
      fullName: "Andini Sri Wawarni",
      parent: "Putri dari",
      parentNames: "Bapak Dedi & Ibu Siti Maryam",
      photo: "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/ANDIN.jpg",
    },
  },
  // Foto besar di slide sambutan (slide 2, setelah undangan dibuka).
  mainPhoto: "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/4.jpeg",
  // Musik latar (mulai otomatis saat undangan dibuka).
  music: "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/janjisuci.mp3",
  event: {
    // Countdown diarahkan ke mulai acara Akad (Jum'at, 8 Januari 2027, 09.00 WIB).
    date: new Date("2027-01-08T09:00:00+07:00"),
    // Tanggal utama undangan = tanggal Resepsi (dipakai di cover & slide sambutan).
    dayName: "Sabtu",
    dateStr: "9 Januari 2027",
    akad: {
      dayName: "Jum'at",
      dateStr: "8 Januari 2027",
      time: "09.00 - Selesai",
      venue: "KUA Gekbrong",
      address: "Jl. Nasional III, Cikahuripan, Kec. Gekbrong, Kabupaten Cianjur, Jawa Barat",
    },
    resepsi: {
      time: "09.00 - Selesai",
      venue: "Kediaman Mempelai Wanita",
      address: "Kp. Pasir Tulang",
    },
  },
  guest: {
    name: "Tamu Undangan",
  },
  accounts: [
    { bank: "BCA", number: "1832807847", name: "Andini sri mawarni" },
    { bank: "Seabank", number: "901639748853", name: "Taufik hidayat" },
  ],
  gallery: [
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/1.jpeg",
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/2.jpeg",
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/3.jpeg",
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/4.jpeg",
  ],
  // Slide "Our Story" — muncul setelah slide Countdown.
  loveStory: {
    label: "Our Story",
    title: "Love Story",
    items: [
      {
        title: "September 2025 - Awal Bertemu",
        text: "Semua berawal dari sebuah live TikTok. Aku yang sedang live bersama teman-teman, tiba-tiba dia masuk ke room. Dari yang awalnya tidak saling kenal, menjadi saling sapa. Siapa sangka, dari live yang sederhana itu, Allah pertemukan dua hati.",
      },
      {
        title: "September 2025 - Mulai Dekat",
        text: "Setelah live itu, dia memberanikan diri untuk DM. Dari DM berlanjut ke WhatsApp. Dari chat biasa, menjadi sleep call setiap malam. Dari yang awalnya hanya teman ngobrol, perlahan menjadi tempat pulang yang paling nyaman.",
      },
      {
        title: "3 Oktober 2025 - Memutuskan Serius",
        text: "Hanya dalam hitungan hari, dia mengutarakan niatnya. Bukan sekadar main-main, tapi ingin serius dan berkomitmen. Dan sejak hari itu, kami menjalani hubungan dengan satu tujuan, menuju halal.",
      },
      {
        title: "3 Oktober 2026 - Lamaran",
        text: "Tepat satu tahun setelah kami berkomitmen, dia datang bersama keluarganya untuk bertemu keluargaku. Dengan penuh ketulusan, dia melamarku dan kami bersama-sama menentukan tanggal pernikahan.",
      },
      {
        title: "31 Desember 2026 - Menuju Halal",
        text: "Dan kini, perjalanan itu akan sampai di babak yang paling indah. Kami siap mengikat janji suci, untuk sehidup sesurga, selamanya.",
      },
    ],
    quote: "Dari live yang tak disengaja, menjadi cinta yang disengaja untuk selamanya.",
  },
};
