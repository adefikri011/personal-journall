import type {
  JournalCategory,
  JournalMoment,
  JournalPost,
  Milestone,
  CurrentFocus,
} from "./types";

export const currentFocus: CurrentFocus = {
  title: "Menyusun arsip yang mudah dibaca kembali",
  description:
    "Saat ini fokus pada catatan belajar, dokumentasi proses, dan cara menjaga tulisan tetap berguna setelah pertama kali dibuat.",
  fileName: "fokus-saat-ini.md",
  updatedAt: "2026-12-01",
  isDemo: true,
};

export const categories: JournalCategory[] = [
  {
    slug: "academic",
    name: "Academic",
    description:
      "Catatan perkuliahan, bacaan, dan proses memahami satu topik dengan lebih utuh.",
    path: String.raw`C:\Journal\Categories\Academic`,
    isDemo: true,
  },
  {
    slug: "campus-organization",
    name: "Campus & Organization",
    description:
      "Pengalaman bekerja bersama, mengelola kegiatan, dan belajar dari organisasi.",
    path: String.raw`C:\Journal\Categories\Campus-Organization`,
    isDemo: true,
  },
  {
    slug: "technology-learning",
    name: "Technology & Learning",
    description:
      "Eksperimen teknologi, catatan belajar, dan hal teknis yang ingin dipahami lagi.",
    path: String.raw`C:\Journal\Categories\Technology-Learning`,
    isDemo: true,
  },
  {
    slug: "projects-experiments",
    name: "Projects & Experiments",
    description:
      "Prototipe kecil, keputusan desain, dan proses dari ide sampai bisa dicoba.",
    path: String.raw`C:\Journal\Categories\Projects-Experiments`,
    isDemo: true,
  },
  {
    slug: "personal-notes",
    name: "Personal Notes",
    description:
      "Refleksi sehari-hari tentang perhatian, kebiasaan, dan hal sederhana.",
    path: String.raw`C:\Journal\Categories\Personal-Notes`,
    isDemo: true,
  },
  {
    slug: "events-documentation",
    name: "Events & Documentation",
    description:
      "Catatan acara yang menyimpan konteks, suasana, dan hal yang bisa dipelajari.",
    path: String.raw`C:\Journal\Categories\Events-Documentation`,
    isDemo: true,
  },
];

export const posts: JournalPost[] = [
  {
    id: "post-study-notes",
    slug: "mencatat-kuliah-supaya-mudah-ditinjau",
    title: "Mencatat kuliah supaya mudah ditinjau kembali",
    excerpt:
      "Catatan yang baik bukan transkrip. Ia membantu kita menemukan pertanyaan, hubungan, dan langkah belajar berikutnya.",
    categorySlug: "academic",
    publishedAt: "2026-12-10",
    readTime: 6,
    chapter: "CH 01",
    coverImage: "/images/demo/catatan-kuliah.svg",
    coverImageAlt:
      "Ilustrasi meja belajar dengan buku catatan terbuka dan penanda kuning",
    imageCaption: "contoh-catatan-kuliah.svg",
    tags: ["belajar", "catatan"],
    featured: true,
    isDemo: true,
    sections: [
      {
        heading: "Mulai dari pertanyaan",
        paragraphs: [
          "Saat materi bergerak cepat, menyalin setiap kalimat terasa aman. Namun beberapa hari kemudian, halaman penuh itu sering sulit dipakai. Saya mencoba menggantinya dengan satu pertanyaan utama: apa yang sedang berusaha dijelaskan oleh materi ini?",
          "Pertanyaan tersebut memberi batas. Istilah penting, contoh, dan rumus kemudian punya tempat karena semuanya membantu menjawab sesuatu, bukan sekadar memenuhi halaman.",
        ],
        quote:
          "Catatan yang berguna membuat kita tahu bagian mana yang perlu dipikirkan lagi.",
      },
      {
        heading: "Pisahkan gagasan dan contoh",
        paragraphs: [
          "Saya menaruh definisi ringkas di dekat contoh yang paling mudah diingat. Jika sebuah konsep hanya masuk akal setelah melihat contoh, hubungan itu sebaiknya tetap terlihat ketika catatan dibuka lagi.",
          "Pemisahan sederhana antara gagasan, contoh, dan pertanyaan yang belum terjawab juga membuat tinjauan lebih ringan. Kita tidak perlu membaca ulang semuanya untuk menemukan bagian yang masih kabur.",
        ],
      },
      {
        heading: "Tinjau dalam waktu singkat",
        paragraphs: [
          "Sebelum menutup catatan, saya menambahkan tiga baris: inti materi, satu hal yang masih membingungkan, dan apa yang ingin dicari berikutnya. Langkah ini biasanya hanya memerlukan beberapa menit.",
          "Cara ini belum tentu cocok untuk semua kelas, tetapi cukup mudah diuji. Yang paling penting adalah catatan itu membantu sesi belajar selanjutnya dimulai dengan arah yang jelas.",
        ],
        bullets: [
          "Tulis satu pertanyaan sebelum mulai.",
          "Hubungkan konsep dengan contoh.",
          "Akhiri dengan langkah belajar berikutnya.",
        ],
      },
    ],
  },
  {
    id: "post-organization-notes",
    slug: "dokumentasi-acara-dimulai-sebelum-acara",
    title: "Dokumentasi acara dimulai sebelum hari pelaksanaan",
    excerpt:
      "Catatan kegiatan lebih utuh ketika tujuan, keputusan, dan konteks sudah disiapkan sebelum kamera mulai digunakan.",
    categorySlug: "campus-organization",
    publishedAt: "2026-11-22",
    readTime: 5,
    chapter: "CH 02",
    coverImage: "/images/demo/persiapan-acara.svg",
    coverImageAlt:
      "Ilustrasi papan rencana acara dengan daftar kerja dan catatan kecil",
    imageCaption: "contoh-persiapan-acara.svg",
    tags: ["organisasi", "dokumentasi"],
    featured: false,
    isDemo: true,
    sections: [
      {
        heading: "Tentukan apa yang perlu diingat",
        paragraphs: [
          "Dokumentasi sering dianggap sebagai pekerjaan setelah acara selesai. Padahal, beberapa hal penting mudah hilang kalau tidak ditentukan dari awal: alasan kegiatan dibuat, siapa yang perlu ditemui, dan keputusan apa yang perlu dicatat.",
          "Daftar singkat sebelum kegiatan membantu tim mengumpulkan konteks, bukan hanya foto. Ia juga mencegah dokumentasi berubah menjadi tumpukan berkas tanpa cerita.",
        ],
      },
      {
        heading: "Catat keputusan kecil",
        paragraphs: [
          "Perubahan susunan acara, pembagian tugas, dan alasan sebuah pilihan diambil biasanya tidak terlihat di hasil akhir. Padahal hal-hal itulah yang sering paling berguna saat kegiatan serupa direncanakan kembali.",
          "Saya suka menyimpan catatan keputusan dalam format sederhana: apa yang berubah, siapa yang menyepakati, dan apa dampaknya. Tidak perlu panjang selama konteksnya masih jelas.",
        ],
      },
      {
        heading: "Pilih dokumentasi yang bisa dipakai",
        paragraphs: [
          "Sesudah acara, rangkum proses dengan urutan yang mudah diikuti. Pilih beberapa foto yang membantu pembaca memahami suasana, lalu beri keterangan yang spesifik.",
          "Dokumentasi yang baik bukan yang paling tebal. Ia membuat orang berikutnya bisa memahami alasan di balik kegiatan dan memulai dari pengetahuan yang sudah ada.",
        ],
      },
    ],
  },
  {
    id: "post-typescript-learning",
    slug: "belajar-typescript-dari-batas-data",
    title: "Belajar TypeScript dari batas data yang jelas",
    excerpt:
      "Tipe terasa lebih berguna ketika ia menggambarkan informasi yang benar-benar berpindah di antara bagian aplikasi.",
    categorySlug: "technology-learning",
    publishedAt: "2026-10-14",
    readTime: 7,
    chapter: "CH 03",
    coverImage: "/images/demo/sketsa-kode.svg",
    coverImageAlt:
      "Ilustrasi layar kode, kartu tipe data, dan catatan berwarna kuning",
    imageCaption: "contoh-sketsa-kode.svg",
    tags: ["typescript", "pemrograman"],
    featured: false,
    isDemo: true,
    sections: [
      {
        heading: "Mulai dari bentuk yang dipakai",
        paragraphs: [
          "Saat mempelajari TypeScript, mudah sekali membuat tipe untuk setiap hal sebelum memahami alur datanya. Saya mendapat hasil yang lebih baik dengan memulai dari satu batas: data apa yang dikirim, diterima, atau disimpan oleh fungsi ini?",
          "Pertanyaan itu membuat definisi tipe terasa dekat dengan pekerjaan. Ia juga membantu menemukan bagian mana yang memang belum pasti, alih-alih menutup ketidakpastian dengan tipe yang terlalu longgar.",
        ],
      },
      {
        heading: "Jangan menyamakan data mentah dan data siap pakai",
        paragraphs: [
          "Respons dari sumber luar belum tentu sudah berbentuk seperti yang dibutuhkan antarmuka. Validasi di dekat batas data membuat kemungkinan kosong, salah format, atau tidak lengkap terlihat lebih awal.",
          "Setelah bentuk data diperiksa, komponen dapat menerima tipe yang lebih sederhana. Dengan begitu, komponen tidak perlu menebak-nebak atau menambahkan banyak fallback yang sulit dijelaskan.",
        ],
      },
      {
        heading: "Tipe adalah dokumentasi yang bergerak",
        paragraphs: [
          "Tipe yang jelas tidak menggantikan penjelasan, tetapi membantu pembaca memahami kontrak fungsi tanpa berpindah terlalu jauh. Ketika kontraknya berubah, pemeriksa tipe memberi tahu bagian mana yang perlu ikut menyesuaikan.",
          "Bagi saya, itu inti manfaatnya: bukan membuat semua kode tampak rumit, melainkan membuat perubahan lebih mudah diikuti dan kesalahan lebih cepat terlihat.",
        ],
      },
    ],
  },
  {
    id: "post-small-prototype",
    slug: "prototipe-kecil-untuk-menguji-asumsi",
    title: "Prototipe kecil untuk menguji asumsi",
    excerpt:
      "Satu alur yang bisa dicoba sering memberi jawaban lebih baik daripada daftar fitur yang belum pernah disentuh.",
    categorySlug: "projects-experiments",
    publishedAt: "2026-09-03",
    readTime: 5,
    chapter: "CH 04",
    coverImage: "/images/demo/prototipe-kertas.svg",
    coverImageAlt:
      "Ilustrasi sketsa alur aplikasi di atas beberapa lembar kertas",
    imageCaption: "contoh-prototipe-kertas.svg",
    tags: ["prototipe", "desain"],
    featured: false,
    isDemo: true,
    sections: [
      {
        heading: "Tulis asumsi yang sedang diuji",
        paragraphs: [
          "Prototipe mudah melebar ketika setiap ide langsung dianggap sebagai kebutuhan. Sebelum membuatnya, saya mencoba menulis asumsi yang ingin diperiksa dalam satu kalimat yang bisa dibantah.",
          "Kalimat yang spesifik membantu menjaga cakupan. Jika prototipe tidak menjawab pertanyaan itu, berarti ada bagian yang perlu disederhanakan atau cara uji yang perlu diubah.",
        ],
      },
      {
        heading: "Pilih satu alur utama",
        paragraphs: [
          "Tidak semua layar perlu dirancang untuk mendapatkan umpan balik pertama. Satu alur yang mewakili pekerjaan utama sudah cukup untuk mengetahui apakah urutan dan istilah yang dipakai terasa masuk akal.",
          "Sketsa kertas, halaman statis, atau komponen yang belum terhubung ke data dapat menjadi prototipe yang baik. Bentuknya mengikuti pertanyaan, bukan sebaliknya.",
        ],
      },
      {
        heading: "Simpan apa yang berubah",
        paragraphs: [
          "Setelah mencoba, catat apa yang membuat orang berhenti, apa yang mereka pahami berbeda, dan keputusan apa yang berubah. Catatan ini membuat prototipe lebih berguna daripada sekadar gambar yang terlihat rapi.",
          "Eksperimen kecil memberi ruang untuk belajar dengan biaya perubahan yang rendah. Kita bisa memperbaiki arah sebelum solusi menjadi terlalu mahal untuk diganti.",
        ],
      },
    ],
  },
  {
    id: "post-personal-rhythm",
    slug: "menyisakan-ruang-dalam-hari",
    title: "Menyisakan ruang dalam hari yang penuh",
    excerpt:
      "Jadwal yang masuk akal bukan jadwal yang mengisi setiap menit; ada manfaatnya membiarkan sedikit ruang untuk berpikir.",
    categorySlug: "personal-notes",
    publishedAt: "2026-07-18",
    readTime: 4,
    chapter: "CH 05",
    coverImage: "/images/demo/cahaya-pagi.svg",
    coverImageAlt:
      "Ilustrasi cahaya pagi di atas meja dengan secangkir minuman hangat",
    imageCaption: "contoh-cahaya-pagi.svg",
    tags: ["kebiasaan", "refleksi"],
    featured: false,
    isDemo: true,
    sections: [
      {
        heading: "Tidak semua ruang adalah waktu kosong",
        paragraphs: [
          "Ada hari ketika daftar tugas tampak rapi tetapi kepala tetap terasa penuh. Saya mulai melihat jeda pendek bukan sebagai waktu yang gagal dimanfaatkan, melainkan sebagai bagian dari cara menjaga perhatian.",
          "Beberapa menit tanpa berpindah ke hal lain cukup untuk menyadari tugas mana yang benar-benar perlu dilanjutkan dan mana yang bisa menunggu.",
        ],
      },
      {
        heading: "Buat batas yang sederhana",
        paragraphs: [
          "Saya mencoba menutup satu pekerjaan sebelum membuka yang lain. Tidak selalu berhasil, tetapi kebiasaan kecil ini mengurangi rasa bahwa semuanya berlangsung sekaligus.",
          "Ruang yang disisakan tidak harus panjang. Yang penting, ia cukup untuk berhenti sebentar, mencatat posisi terakhir, lalu memilih langkah selanjutnya dengan sadar.",
        ],
      },
      {
        heading: "Menjaga ritme, bukan mengejar angka",
        paragraphs: [
          "Produktivitas sering terlihat seperti sesuatu yang bisa dihitung. Namun hari yang baik kadang hanya berarti menyelesaikan satu hal dengan tenang dan tidak membawa semua urusan ke waktu istirahat.",
          "Catatan ini menjadi pengingat untuk menilai ritme dari pengalaman sehari-hari, bukan hanya dari berapa banyak kotak yang berhasil dicentang.",
        ],
      },
    ],
  },
  {
    id: "post-event-notes",
    slug: "mencatat-acara-tanpa-kehilangan-suasana",
    title: "Mencatat acara tanpa kehilangan suasana",
    excerpt:
      "Tanggal dan agenda penting, tetapi detail kecil sering membuat sebuah dokumentasi terasa hidup dan bisa dipahami.",
    categorySlug: "events-documentation",
    publishedAt: "2026-06-07",
    readTime: 6,
    chapter: "CH 06",
    coverImage: "/images/demo/ruang-acara.svg",
    coverImageAlt:
      "Ilustrasi ruang acara sederhana dengan kursi dan catatan di meja",
    imageCaption: "contoh-ruang-acara.svg",
    tags: ["acara", "catatan"],
    featured: false,
    isDemo: true,
    sections: [
      {
        heading: "Lebih dari jadwal",
        paragraphs: [
          "Sebuah laporan kegiatan biasanya dimulai dengan waktu, tempat, dan susunan acara. Informasi itu penting, tetapi belum menjawab seperti apa pengalaman orang-orang yang hadir.",
          "Saya mencoba menyimpan satu atau dua detail suasana: pertanyaan yang membuat diskusi bergerak, perubahan kecil pada agenda, atau momen ketika peserta mulai saling menanggapi.",
        ],
      },
      {
        heading: "Keterangan foto harus memberi konteks",
        paragraphs: [
          "Nama berkas mungkin cukup untuk mengarsipkan gambar, tetapi pembaca membutuhkan keterangan yang menjelaskan mengapa gambar itu dipilih. Hindari caption yang hanya mengulang isi foto.",
          "Satu kalimat tentang kegiatan, pembicara, atau proses yang berlangsung membuat gambar lebih mudah dipahami ketika dibuka kembali beberapa bulan kemudian.",
        ],
      },
      {
        heading: "Akhiri dengan hal yang bisa diteruskan",
        paragraphs: [
          "Setelah merangkum jalannya acara, tulis satu hal yang berjalan baik dan satu hal yang ingin dicoba berbeda. Catatan ini bukan penilaian akhir, melainkan bahan untuk memulai perencanaan berikutnya.",
          "Dengan begitu, dokumentasi tidak berhenti sebagai arsip. Ia menjadi jembatan kecil antara pengalaman sekarang dan pekerjaan yang akan datang.",
        ],
      },
    ],
  },
  {
    id: "post-readme-map",
    slug: "readme-sebagai-peta-untuk-pembaca-berikutnya",
    title: "README sebagai peta untuk pembaca berikutnya",
    excerpt:
      "Dokumentasi proyek paling berguna ketika membantu seseorang memahami tujuan dan menjalankan langkah pertama.",
    categorySlug: "technology-learning",
    publishedAt: "2026-04-25",
    readTime: 5,
    chapter: "CH 07",
    coverImage: "/images/demo/peta-proyek.svg",
    coverImageAlt:
      "Ilustrasi halaman dokumentasi dengan daftar langkah dan struktur proyek",
    imageCaption: "contoh-peta-proyek.svg",
    tags: ["dokumentasi", "proyek"],
    featured: false,
    isDemo: true,
    sections: [
      {
        heading: "Mulai dengan tujuan",
        paragraphs: [
          "README sering tumbuh dari daftar instalasi dan perintah. Sebelum itu, pembaca perlu tahu mengapa proyek ini ada dan pekerjaan apa yang bisa dibantu olehnya.",
          "Penjelasan singkat memberi konteks untuk semua langkah berikutnya. Ia juga membantu orang menentukan apakah mereka berada di repositori yang tepat.",
        ],
      },
      {
        heading: "Buat langkah pertama dapat diikuti",
        paragraphs: [
          "Instruksi yang dapat dijalankan lebih berharga daripada daftar teknologi yang panjang. Sertakan prasyarat, perintah yang dibutuhkan, dan hasil yang seharusnya muncul.",
          "Jika ada konfigurasi yang perlu disiapkan, tunjukkan nama variabel tanpa pernah menaruh nilai rahasia. Contoh yang aman membantu pembaca menghindari tebakan.",
        ],
      },
      {
        heading: "Rawat dokumentasi bersama kode",
        paragraphs: [
          "Struktur folder, keputusan teknis, dan batasan proyek berubah seiring waktu. README yang diperbarui saat perubahan dibuat lebih bisa dipercaya daripada halaman panjang yang jarang disentuh.",
          "Dokumentasi tidak harus menjelaskan setiap baris. Cukup bantu pembaca menemukan bagian yang tepat dan memahami langkah selanjutnya.",
        ],
      },
    ],
  },
  {
    id: "post-reading-references",
    slug: "merapikan-referensi-sebelum-mulai-menulis",
    title: "Merapikan referensi sebelum mulai menulis",
    excerpt:
      "Kumpulan sumber yang teratur membuat proses menulis lebih tenang dan membantu kita membedakan fakta dari tafsiran.",
    categorySlug: "academic",
    publishedAt: "2026-03-12",
    readTime: 6,
    chapter: "CH 08",
    coverImage: "/images/demo/referensi-buku.svg",
    coverImageAlt:
      "Ilustrasi buku, kartu catatan, dan daftar referensi yang tersusun",
    imageCaption: "contoh-referensi-buku.svg",
    tags: ["akademik", "riset"],
    featured: false,
    isDemo: true,
    sections: [
      {
        heading: "Simpan sumber saat menemukannya",
        paragraphs: [
          "Menunda pencatatan sumber sering berujung pada pencarian ulang. Saya mencoba menyimpan judul, penulis, tautan, dan satu kalimat tentang relevansinya ketika bahan itu masih terbuka.",
          "Keterangan singkat tersebut membantu membedakan sumber yang benar-benar mendukung tulisan dari bacaan yang hanya menarik tetapi tidak berkaitan langsung.",
        ],
      },
      {
        heading: "Pisahkan kutipan dan ringkasan",
        paragraphs: [
          "Catatan langsung dan parafrasa sebaiknya terlihat berbeda. Pemisahan ini mengurangi risiko menganggap kalimat sendiri sebagai kutipan atau kehilangan atribusi saat draf mulai disusun.",
          "Saya juga menambahkan nomor halaman atau bagian dokumen jika tersedia. Detail kecil ini menghemat waktu ketika perlu memeriksa konteks asli.",
        ],
      },
      {
        heading: "Gunakan sumber sebagai bahan berpikir",
        paragraphs: [
          "Daftar pustaka bukan tujuan akhir. Setiap sumber perlu ditempatkan dalam hubungan dengan pertanyaan tulisan: apakah ia memberi bukti, menjelaskan konteks, atau menawarkan sudut pandang lain?",
          "Dengan cara itu, proses menulis bergerak dari sekadar mengumpulkan tautan menjadi menyusun argumen yang dapat diperiksa kembali.",
        ],
      },
    ],
  },
];

export const milestones: Milestone[] = [
  {
    id: "milestone-prototype",
    title: "Merancang prototipe catatan belajar",
    badge: "1st",
    category: "Projects & Experiments",
    date: "2026-11-18",
    image: "/images/demo/prototipe-kertas.svg",
    imageAlt: "Ilustrasi prototipe sederhana di atas kertas",
    caption: "contoh-prototipe-kertas.svg",
    isDemo: true,
  },
  {
    id: "milestone-forum",
    title: "Menyampaikan ide dalam forum belajar",
    badge: "Top 6",
    category: "Academic",
    date: "2026-10-02",
    image: "/images/demo/ruang-acara.svg",
    imageAlt: "Ilustrasi ruang diskusi kecil",
    caption: "contoh-forum-belajar.svg",
    isDemo: true,
  },
  {
    id: "milestone-docs",
    title: "Merapikan dokumentasi untuk tim",
    badge: "01",
    category: "Campus & Organization",
    date: "2026-08-21",
    image: "/images/demo/persiapan-acara.svg",
    imageAlt: "Ilustrasi daftar kerja yang disusun bersama",
    caption: "contoh-dokumentasi-tim.svg",
    isDemo: true,
  },
  {
    id: "milestone-writing",
    title: "Menyelesaikan rangkaian tulisan pertama",
    badge: "Draft",
    category: "Personal Notes",
    date: "2026-06-14",
    image: "/images/demo/catatan-kuliah.svg",
    imageAlt: "Ilustrasi halaman catatan yang sedang disusun",
    caption: "contoh-rangkaian-tulisan.svg",
    isDemo: true,
  },
  {
    id: "milestone-typescript",
    title: "Menyusun batas data yang lebih aman",
    badge: "Build",
    category: "Technology & Learning",
    date: "2026-04-28",
    image: "/images/demo/sketsa-kode.svg",
    imageAlt: "Ilustrasi kode dan kartu tipe data",
    caption: "contoh-batas-data.svg",
    isDemo: true,
  },
  {
    id: "milestone-semester",
    title: "Merangkum proses belajar satu semester",
    badge: "Review",
    category: "Academic",
    date: "2026-02-05",
    image: "/images/demo/referensi-buku.svg",
    imageAlt: "Ilustrasi buku dan kartu referensi",
    caption: "contoh-ringkasan-semester.svg",
    isDemo: true,
  },
];

export const moments: JournalMoment[] = [
  {
    id: "moment-morning",
    title: "Cahaya pagi di meja kerja",
    caption: "Jeda singkat sebelum membuka catatan hari ini.",
    fileName: "contoh-cahaya-pagi.svg",
    date: "2026-12-10",
    image: "/images/demo/cahaya-pagi.svg",
    imageAlt: "Ilustrasi meja dan cahaya pagi",
    isDemo: true,
  },
  {
    id: "moment-notes",
    title: "Halaman yang penuh pertanyaan",
    caption: "Satu pertanyaan sering lebih berguna daripada satu halaman salinan.",
    fileName: "contoh-halaman-catatan.svg",
    date: "2026-11-29",
    image: "/images/demo/catatan-kuliah.svg",
    imageAlt: "Ilustrasi buku catatan terbuka",
    isDemo: true,
  },
  {
    id: "moment-campus",
    title: "Persiapan sebelum pintu dibuka",
    caption: "Daftar kecil untuk memastikan hal penting tidak terlewat.",
    fileName: "contoh-persiapan-acara.svg",
    date: "2026-11-22",
    image: "/images/demo/persiapan-acara.svg",
    imageAlt: "Ilustrasi papan rencana acara",
    isDemo: true,
  },
  {
    id: "moment-code",
    title: "Sketsa alur sebelum menulis kode",
    caption: "Menentukan bentuk data membuat langkah berikutnya lebih jelas.",
    fileName: "contoh-sketsa-kode.svg",
    date: "2026-10-14",
    image: "/images/demo/sketsa-kode.svg",
    imageAlt: "Ilustrasi layar kode dan sketsa tipe data",
    isDemo: true,
  },
  {
    id: "moment-paper",
    title: "Menguji alur dengan kertas",
    caption: "Prototipe sederhana untuk memeriksa urutan sebuah ide.",
    fileName: "contoh-prototipe-kertas.svg",
    date: "2026-09-03",
    image: "/images/demo/prototipe-kertas.svg",
    imageAlt: "Ilustrasi sketsa prototipe di atas kertas",
    isDemo: true,
  },
  {
    id: "moment-book",
    title: "Membuka kembali catatan bacaan",
    caption: "Penanda kecil membantu menemukan sumber yang tepat.",
    fileName: "contoh-referensi-buku.svg",
    date: "2026-08-11",
    image: "/images/demo/referensi-buku.svg",
    imageAlt: "Ilustrasi buku dan catatan referensi",
    isDemo: true,
  },
  {
    id: "moment-room",
    title: "Ruang diskusi yang mulai tenang",
    caption: "Bagian yang paling diingat kadang muncul setelah agenda selesai.",
    fileName: "contoh-ruang-acara.svg",
    date: "2026-07-26",
    image: "/images/demo/ruang-acara.svg",
    imageAlt: "Ilustrasi kursi dan meja di ruang acara",
    isDemo: true,
  },
  {
    id: "moment-map",
    title: "Menyusun peta untuk pembaca",
    caption: "README yang baik membuat langkah pertama mudah ditemukan.",
    fileName: "contoh-peta-proyek.svg",
    date: "2026-06-19",
    image: "/images/demo/peta-proyek.svg",
    imageAlt: "Ilustrasi dokumen proyek dengan daftar langkah",
    isDemo: true,
  },
  {
    id: "moment-workbench",
    title: "Mencoba satu perubahan kecil",
    caption: "Satu eksperimen yang selesai memberi bahan untuk percobaan berikutnya.",
    fileName: "contoh-meja-eksperimen.svg",
    date: "2026-05-08",
    image: "/images/demo/meja-eksperimen.svg",
    imageAlt: "Ilustrasi meja eksperimen dengan beberapa kartu ide",
    isDemo: true,
  },
  {
    id: "moment-evening",
    title: "Menutup hari dengan ringkasan singkat",
    caption: "Catatan singkat tentang apa yang selesai dan apa yang menunggu.",
    fileName: "contoh-ringkasan-hari.svg",
    date: "2026-03-12",
    image: "/images/demo/ringkasan-hari.svg",
    imageAlt: "Ilustrasi jurnal terbuka di penghujung hari",
    isDemo: true,
  },
];
