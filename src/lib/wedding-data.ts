// ==================== DATA UNDANGAN ====================
export const WEDDING_DATA = {
  couple: {
    groom: {
      firstName: "Hendrik",
      fullName: "Hendrik Antonio Auria Nur Rohman",
      parent: "Putra dari",
      parentNames: "Bapak Ujang Rochman & Ibu Sopia Dewi",
      instagram: "https://www.instagram.com/tentangantonios/",
    },
    bride: {
      firstName: "Indi",
      fullName: "Indira Nurul Azmy",
      parent: "Putri dari",
      parentNames: "Bapak Dede Ridwan & Ibu E Noor Hasanah",
      instagram: "https://instagram.com/",
    },
  },
  event: {
    date: new Date("2026-12-08T08:00:00+07:00"),
    dayName: "Selasa",
    dateStr: "8 Desember 2026",
    // Link Google Maps untuk tombol "Lihat Lokasi" (dipakai di Akad & Resepsi).
    mapsUrl: "https://maps.app.goo.gl/5LHRMusnhve5dWzS6",
    akad: {
      time: "08.00 - 11.00 WIB",
      venue: "Kediaman Mempelai Wanita",
      address: "Kp. Cikaro RT.03/RW.03, Desa Majakerta, Kec. Majalaya, Kab. Bandung",
    },
    resepsi: {
      time: "11.00 - 15.00 WIB",
      venue: "Kediaman Mempelai Wanita",
      address: "Kp. Cikaro RT.03/RW.03, Desa Majakerta, Kec. Majalaya, Kab. Bandung",
    },
  },
  guest: {
    name: "Tamu Undangan",
  },
  accounts: [
    { bank: "Bank BCA", number: "3762182774", name: "Indira Nurul Azmy" },
    { bank: "Bank BCA", number: "3761537596", name: "Hendrik Antonio Auria Nur Rohman" },
  ],
  gallery: [
    "/images/wedding/groom-photo.webp",
    "/images/wedding/main-couple.webp",
    "/images/wedding/bride-photo.webp",
    "/images/wedding/gallery-5.webp",
    "/images/wedding/gallery-6.webp",
    "/images/wedding/gallery-7.webp",
    "/images/wedding/gallery-8.webp",
    "/images/wedding/gallery-9.webp",
  ],
};
