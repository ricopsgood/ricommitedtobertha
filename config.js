// All editable content lives here. Edit, save, refresh.
window.CONFIG = {
  theme: { bg: "#f5f2ec", ink: "#28332d", primary: "#3d5746", accent: "#a9834f", card: "#fffdf9" },
  fonts: { display: "Cormorant Garamond", script: "Pinyon Script", body: "Jost" },

  // Reorder or remove ids to change the page. Available:
  // verse, couple, story, countdown, events, qr, dresscode, live, frame, gallery, rsvp, gift, closing, souvenir
  sections: ["verse","couple","story","countdown","events","qr","dresscode","live","frame","gallery","rsvp","gift","closing","souvenir"],

  nickname: { bride: "Alya", groom: "Bima" },
  date: "2027-06-12T08:00:00+07:00",
  dateLabel: "Sabtu, 12 Juni 2027",
  cover: "assets/cover.svg",
  music: "assets/music.mp3", // add your own mp3, button hides if missing
  defaultGuest: "Tamu Undangan",

  verse: { text: "Tulis ayat atau kutipan pilihanmu di sini.", source: "Sumber kutipan" },

  couple: [
    { name: "Alya Putri Lestari", role: "Mempelai Wanita", parents: "Putri dari Bapak Hadi & Ibu Sari", instagram: "username", photo: "assets/bride.svg" },
    { name: "Bima Arya Nugraha", role: "Mempelai Pria", parents: "Putra dari Bapak Joko & Ibu Rini", instagram: "username", photo: "assets/groom.svg" }
  ],

  story: [
    { date: "2020", title: "Pertama Bertemu", text: "Ceritakan awal pertemuan kalian." },
    { date: "2022", title: "Menjalin Hubungan", text: "Momen kalian memutuskan bersama." },
    { date: "2026", title: "Lamaran", text: "Cerita lamaran dan pertunangan." }
  ],

  calendar: { title: "Pernikahan Alya & Bima", location: "Gedung Serbaguna, Jakarta", durationHours: 12 },

  events: [
    { name: "Akad / Pemberkatan", time: "08.00 - 10.00 WIB", place: "Nama Tempat Ibadah", address: "Alamat lengkap", maps: "https://maps.google.com" },
    { name: "Resepsi", time: "18.00 - 20.00 WIB", place: "Gedung Serbaguna", address: "Alamat lengkap", maps: "https://maps.google.com" }
  ],

  qr: { session: "Reguler", note: "Tunjukkan QR ini di meja penerima tamu." },

  dresscode: { note: "Kami akan senang bila tamu memakai warna berikut.", colors: ["#3d5746","#8a9a86","#d9cbb2","#a9834f"] },

  live: { time: "12 Juni 2027, 08.00 WIB", url: "https://youtube.com" },

  frame: { text: "Bagikan momenmu memakai bingkai Instagram kami.", url: "https://instagram.com" },

  gallery: {
    quote: "Tulis kutipan singkat tentang kalian.",
    photos: ["assets/g1.svg","assets/g2.svg","assets/g3.svg","assets/g4.svg","assets/g5.svg","assets/g6.svg"]
  },

  // Google Apps Script web app URL. Empty = demo mode (saved in this browser only).
  rsvpEndpoint: "",

  gift: {
    accounts: [
      { bank: "BCA", number: "0000000000", holder: "Nama Pemilik" },
      { bank: "BRI", number: "0000000000", holder: "Nama Pemilik" }
    ],
    address: "Nama penerima, alamat lengkap, nomor HP",
    registry: [ { name: "Rice Cooker", url: "" }, { name: "Set Peralatan Makan", url: "" } ],
    whatsapp: "6280000000000"
  },

  closing: { text: "Merupakan kehormatan dan kebahagiaan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.", hashtag: "#AlyaBimaStory", footer: "" }
};
