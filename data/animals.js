/**
 * HewanKu - Data buku cerita alam interaktif (siap diperluas hingga 30 slot).
 * Setiap hewan memiliki:
 * - id, slotNumber, name, latinName, category, viewLabel
 * - image (ilustrasi realistis di folder assets/)
 * - actionLabel (label tombol gerak)
 * - motionType ('leap-out' | 'fly-out' | 'march-out' | 'curl-spiral' | 'buzz-out' | 'hop-out')
 * - narrationText (naskah suara manusia bahasa Indonesia untuk anak-anak)
 * - narrationAudioUrl (opsional: isi path MP3 jika ingin memakai rekaman suara sendiri)
 * - questionTitle, introParagraph, detailParagraph, numberedFacts
 */

export const MAX_SPECIES_SLOTS = 30;

export const ANIMALS = [
  {
    id: 'belalang',
    slotNumber: 1,
    name: 'Belalang',
    latinName: 'Oxya chinensis',
    category: 'Serangga',
    viewLabel: 'Tampak atas',
    image: './assets/belalang.jpg',
    imageAlt: 'Ilustrasi realistis belalang hijau tampak dari atas',
    actionLabel: 'Gerakkan belalang',
    motionType: 'leap-out',
    motionStatus: 'Belalang menggesek sayap lalu melompat ke sana kemari!',
    animalSoundUrl: './assets/sfx/belalang.mp3',
    narrationAudioUrl: './assets/audio/belalang.mp3',
    lottie: {
      src: './assets/lottie/belalang.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Halo, ini belalang hijau! Lihat dua kaki belakangnya yang panjang dan kuat. Seperti pegas alami, kaki itu membantu belalang melompat sangat tinggi dan jauh di antara rumput. Belalang juga suka menyanyi dengan menggesekkan kakinya ke sayap, dan warna hijaunya membuatnya pintar bersembunyi dari burung.',
    questionTitle: 'Kenapa belalang bisa melompat sangat jauh?',
    introParagraph:
      'Coba perhatikan sepasang kaki paling belakang milik belalang. Ukurannya jauh lebih besar daripada empat kaki lainnya karena penuh dengan otot kuat.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh belalang.',
    diagramPins: [
      { number: 1, x: 68, y: 54, label: 'Kaki belakang pelompat' },
      { number: 2, x: 24, y: 26, label: 'Antena pendeteksi bau' },
      { number: 3, x: 52, y: 52, label: 'Sayap hijau penyamar' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Padang rumput dan kebun' },
      { label: 'Makanan', value: 'Daun muda segar' },
      { label: 'Waktu aktif', value: 'Pagi sampai sore' }
    ],
    numberedFacts: [
      'Kaki belakang bekerja seperti ketapel. Belalang menekuknya dulu, lalu melepas tenaga seketika untuk melompat.',
      'Dua antena tipis di kepala membantu belalang mencium bau daun segar dan merasakan arah angin.',
      'Warna hijau daun membantu belalang menyamar dengan aman di kebun dan sawah.'
    ],
    detailParagraph:
      'Belalang paling suka bangun dan makan saat matahari pagi menghangatkan daun. Ketika merasa kaget, dalam sekejap ia bisa melompat lebih dari dua puluh kali panjang tubuhnya!'
  },
  {
    id: 'capung',
    slotNumber: 2,
    name: 'Capung',
    latinName: 'Ischnura senegalensis',
    category: 'Serangga',
    viewLabel: 'Tampak atas',
    image: './assets/capung.jpg',
    imageAlt: 'Ilustrasi realistis capung biru kehijauan tampak dari atas',
    actionLabel: 'Terbangkan capung',
    motionType: 'fly-out',
    motionStatus: 'Capung melayang diam, lalu melesat keluar layar dan kembali!',
    animalSoundUrl: './assets/sfx/capung.mp3',
    narrationAudioUrl: './assets/audio/capung.mp3',
    lottie: {
      src: './assets/lottie/capung.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Ini dia capung yang lincah! Capung punya empat sayap tipis bening yang bisa bergerak sendiri-sendiri. Hebatnya, capung bisa terbang maju, mundur, berhenti diam di udara seperti helikopter, lalu melesat sangat cepat. Matanya yang besar juga membantu capung melihat ke hampir semua arah sekaligus.',
    questionTitle: 'Bagaimana capung terbang ke segala arah?',
    introParagraph:
      'Berbeda dari banyak serangga lain, kedua pasang sayap capung tidak saling menempel. Masing-masing sayap dapat mengepak dengan irama yang berbeda.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh capung.',
    diagramPins: [
      { number: 1, x: 34, y: 28, label: 'Sayap bening mandiri' },
      { number: 2, x: 59, y: 26, label: 'Mata majemuk besar' },
      { number: 3, x: 35, y: 66, label: 'Ekor ramping beruas' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Tepi kolam dan sungai bersih' },
      { label: 'Makanan', value: 'Nyamuk dan serangga kecil' },
      { label: 'Waktu aktif', value: 'Siang hari cerah' }
    ],
    numberedFacts: [
      'Empat sayap mandiri membuat capung mampu berhenti diam di udara dan berbelok sangat tajam.',
      'Dua mata majemuk besar menutupi hampir seluruh kepala agar mudah mengintai serangga kecil.',
      'Sebelum bersayap, bayi capung hidup di dalam air kolam dan membantu memakan jentik nyamuk.'
    ],
    detailParagraph:
      'Capung sering bermain di dekat kolam dan sungai bersih. Karena sangat ringan dan kuat, sayap beningnya mampu membawa capung meluncur keluar pandangan hanya dalam satu detik.'
  },
  {
    id: 'semut',
    slotNumber: 3,
    name: 'Semut',
    latinName: 'Oecophylla smaragdina',
    category: 'Serangga',
    viewLabel: 'Tampak atas',
    image: './assets/semut.jpg',
    imageAlt: 'Ilustrasi realistis semut rangrang merah jingga tampak dari atas',
    actionLabel: 'Gerakkan semut',
    motionType: 'march-out',
    motionStatus: 'Semut jalan zig-zag mencari jejak dan memanggil teman!',
    animalSoundUrl: './assets/sfx/semut.mp3',
    narrationAudioUrl: './assets/audio/semut.mp3',
    lottie: {
      src: './assets/lottie/semut.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Kenalkan, ini semut rangrang! Walaupun tubuhnya mungil, semut sangat suka bekerja sama. Saat mencari makanan, semut meninggalkan jejak bau khusus agar teman-temannya bisa ikut berjalan rapi. Bahkan semut rangrang bisa bergandengan kaki untuk menarik dua daun menjadi sarang hangat di atas pohon.',
    questionTitle: 'Bagaimana semut bekerja sama membangun sarang?',
    introParagraph:
      'Semut tidak pernah hidup sendirian. Mereka tinggal dalam keluarga besar yang disebut koloni, dan setiap semut punya tugas masing-masing.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh semut rangrang.',
    diagramPins: [
      { number: 1, x: 33, y: 62, label: 'Perut penyimpan jejak bau' },
      { number: 2, x: 65, y: 14, label: 'Antena penyapa teman' },
      { number: 3, x: 68, y: 30, label: 'Rahang penarik daun' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Sarang daun di atas pohon' },
      { label: 'Makanan', value: 'Cairan manis dan serangga kecil' },
      { label: 'Waktu aktif', value: 'Sepanjang hari' }
    ],
    numberedFacts: [
      'Jejak bau alami di tanah menjadi penunjuk jalan supaya rombongan semut tidak tersesat.',
      'Antena di depan kepala saling bersentuhan sebagai cara semut menyapa dan bertukar kabar.',
      'Semut pekerja bergandengan tubuh membentuk rantai untuk merapatkan daun jadi rumah.'
    ],
    detailParagraph:
      'Dari semut kecil kita belajar satu hal seru: pekerjaan yang terasa berat akan selesai lebih cepat jika dikerjakan bersama-sama dengan rukun.'
  },
  {
    id: 'lebah',
    slotNumber: 4,
    name: 'Lebah Madu',
    latinName: 'Apis cerana',
    category: 'Serangga',
    viewLabel: 'Tampak atas',
    image: './assets/lebah.jpg',
    imageAlt: 'Ilustrasi realistis lebah madu keemasan tampak dari atas',
    actionLabel: 'Terbangkan lebah',
    motionType: 'buzz-out',
    motionStatus: 'Lebah menari angka delapan, menukik menyengat, lalu berputar!',
    animalSoundUrl: './assets/sfx/lebah.mp3',
    narrationAudioUrl: './assets/audio/lebah.mp3',
    lottie: {
      src: './assets/lottie/lebah.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Bzz, halo ini lebah madu! Lebah madu sangat rajin mengunjungi bunga untuk mengumpulkan nektar manis. Di dalam sarangnya yang berbentuk lubang segi enam rapi, lebah menyimpan madu sebagai bekal makanan. Lucunya, lebah juga suka menari angka delapan untuk memberi tahu temannya di mana letak bunga yang paling enak!',
    questionTitle: 'Siapa yang tinggal di sarang lilin?',
    introParagraph:
      'Lihat lubang-lubang kecil berbentuk segi enam pada sarang lebah. Lebah pekerja membuat dindingnya dari lilin tipis yang rapi dan kuat.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh lebah madu.',
    diagramPins: [
      { number: 1, x: 34, y: 62, label: 'Perut belang penyimpan madu' },
      { number: 2, x: 31, y: 29, label: 'Sayap bening bergetar cepat' },
      { number: 3, x: 52, y: 74, label: 'Kaki berbulu pembawa serbuk sari' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Sarang lilin segi enam' },
      { label: 'Makanan', value: 'Nektar dan serbuk sari' },
      { label: 'Waktu aktif', value: 'Pagi saat bunga mekar' }
    ],
    numberedFacts: [
      'Sel terbuka menyimpan madu manis sebagai bekal makan saat bunga sulit ditemukan.',
      'Sel tertutup melindungi bayi lebah yang sedang tumbuh sampai siap keluar.',
      'Tarian angka delapan dipakai lebah untuk menunjukkan arah dan jarak kebun bunga.'
    ],
    detailParagraph:
      'Selain membuat madu, kaki berbulu lebah tanpa sengaja memindahkan serbuk sari dari satu bunga ke bunga lain. Berkat lebah, banyak pohon buah bisa berbuah lebat!'
  },
  {
    id: 'katak',
    slotNumber: 5,
    name: 'Katak Pohon',
    latinName: 'Rhacophorus reinwardtii',
    category: 'Amfibi',
    viewLabel: 'Tampak atas',
    image: './assets/katak.jpg',
    imageAlt: 'Ilustrasi realistis katak pohon hijau tampak dari atas',
    actionLabel: 'Lompatkan katak',
    motionType: 'hop-out',
    motionStatus: 'Katak menggembungkan leher lalu melompat-lompat riang!',
    animalSoundUrl: './assets/sfx/katak.mp3',
    narrationAudioUrl: './assets/audio/katak.mp3',
    lottie: {
      src: './assets/lottie/katak.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Koak, ini katak pohon hijau! Coba lihat ujung jari-jarinya yang bulat dan lebar. Jari itu punya bantalan lengket alami supaya katak bisa menempel aman di daun yang licin dan basah. Di antara jari kakinya juga ada selaput lebar seperti payung kecil yang membuatnya melayang pelan saat melompat dari satu dahan ke dahan lain.',
    questionTitle: 'Bagaimana katak pohon bisa menempel di daun?',
    introParagraph:
      'Katak pohon menghabiskan banyak waktu tinggi di atas daun rindang. Tubuhnya ringan dengan kulit halus hijau yang selalu terasa lembap.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh katak pohon.',
    diagramPins: [
      { number: 1, x: 23, y: 27, label: 'Bantalan jari lengket' },
      { number: 2, x: 79, y: 74, label: 'Selaput kaki parasut' },
      { number: 3, x: 60, y: 26, label: 'Mata emas dan kulit lembap' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Daun tinggi dan dahan lembap' },
      { label: 'Makanan', value: 'Serangga kecil malam hari' },
      { label: 'Waktu aktif', value: 'Sore dan malam hari' }
    ],
    numberedFacts: [
      'Bantalan bulat di ujung jari membantu katak mencengkeram daun basah tanpa tergelincir.',
      'Selaput di antara jari kaki melebar saat melompat, menahan udara seperti parasut mini.',
      'Di malam hari, katak menggembungkan leher untuk menyanyi memanggil teman-temannya.'
    ],
    detailParagraph:
      'Kulit katak sangat suka udara yang bersih dan sejuk. Saat hujan rintik turun, katak pohon justru senang karena daun menjadi segar dan lembap.'
  },
  {
    id: 'kunang',
    slotNumber: 6,
    name: 'Kunang-Kunang',
    latinName: 'Pteroptyx malaccae',
    category: 'Serangga',
    viewLabel: 'Tampak atas',
    image: null,
    imageAlt: 'Ilustrasi kunang-kunang yang menyala di malam hari',
    actionLabel: 'Nyalakan kunang-kunang',
    motionType: 'glow-night',
    motionStatus: 'Malam tiba! Lampu kunang-kunang menyala terang lalu kembali siang!',
    animalSoundUrl: './assets/sfx/kunang.mp3',
    narrationAudioUrl: './assets/audio/kunang.mp3',
    lottie: {
      src: './assets/lottie/kunang.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Lihat, saat malam gelap, kunang-kunang menyalakan lampu kecil di ujung perutnya! Cahaya hangat berwarna kuning itu dibuat oleh tubuh kunang-kunang sendiri dan tidak terasa panas. Ia berkedip-kedip untuk menyapa teman-temannya di antara daun dan pohon tepi sungai.',
    questionTitle: 'Kenapa kunang-kunang bisa menyala dalam gelap?',
    introParagraph:
      'Di bagian belakang tubuh kunang-kunang ada lentera alami yang bercahaya lembut saat udara menjadi gelap di malam hari.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh kunang-kunang.',
    diagramPins: [
      { number: 1, x: 38, y: 60, label: 'Lentera cahaya di ekor' },
      { number: 2, x: 46, y: 40, label: 'Pelindung sayap luar' },
      { number: 3, x: 64, y: 24, label: 'Antena pemantau malam' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Tepi sungai dan hutan bakau' },
      { label: 'Makanan', value: 'Serangga kecil dan embun nektar' },
      { label: 'Waktu aktif', value: 'Malam hari yang gelap' }
    ],
    numberedFacts: [
      'Cahaya kunang-kunang disebut cahaya dingin karena tidak mengeluarkan panas seperti lampu bohlam.',
      'Saat ingin terbang, penutup sayap atas terbuka agar sayap tipis di bawahnya bisa mengepak.',
      'Kedipan lampu menjadi bahasa rahasia kunang-kunang untuk saling memanggil di kegelapan.'
    ],
    detailParagraph:
      'Kunang-kunang sangat menyukai tempat yang bersih dan jauh dari lampu jalan yang terlalu terang. Semakin gelap malam, semakin cantik kelip cahayanya!'
  },
  {
    id: 'cacing',
    slotNumber: 7,
    name: 'Cacing Tanah',
    latinName: 'Lumbricus terrestris',
    category: 'Anelida',
    viewLabel: 'Tampak atas',
    image: null,
    imageAlt: 'Ilustrasi cacing tanah yang menggeliat lentur',
    actionLabel: 'Gerakkan cacing',
    motionType: 'wriggle',
    motionStatus: 'Cacing tanah menggeliat lentur menggemburkan tanah!',
    animalSoundUrl: './assets/sfx/cacing.mp3',
    narrationAudioUrl: './assets/audio/cacing.mp3',
    lottie: {
      src: './assets/lottie/cacing.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Ini cacing tanah, sahabat terbaik tanaman di kebun! Tubuhnya terdiri dari banyak cincin lunak yang memanjang dan memendek supaya bisa merayap di dalam tanah. Cacing membantu membuat terowongan kecil supaya air hujan dan udara bisa masuk ke akar pohon.',
    questionTitle: 'Bagaimana cacing membantu tanaman tumbuh subur?',
    introParagraph:
      'Cacing tanah memang tidak punya kaki, mata, atau telinga, tetapi tubuhnya yang beruas sangat pintar bergerak menembus tanah lembap.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh cacing tanah.',
    diagramPins: [
      { number: 1, x: 34, y: 46, label: 'Ruas tubuh lentur' },
      { number: 2, x: 55, y: 52, label: 'Cincin halus klitelum' },
      { number: 3, x: 78, y: 45, label: 'Ujung depan pencari tanah' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Di dalam tanah yang lembap' },
      { label: 'Makanan', value: 'Daun kering dan sisa tanaman' },
      { label: 'Waktu aktif', value: 'Malam hari dan setelah hujan' }
    ],
    numberedFacts: [
      'Cacing bernapas lewat kulitnya yang harus selalu basah dan sejuk.',
      'Cincin tubuhnya memendek lalu memanjang bergantian agar bisa maju tanpa kaki.',
      'Terowongan buatan cacing membuat tanah menjadi gembur dan disukai akar bunga.'
    ],
    detailParagraph:
      'Kalau kamu melihat cacing keluar setelah hujan turun, jangan diganggu ya. Biarkan ia kembali merayap ke tanah lembap untuk membantu taman kita.'
  },
  {
    id: 'kaki-seribu',
    slotNumber: 8,
    name: 'Kaki Seribu',
    latinName: 'Trigoniulus corallinus',
    category: 'Miriapoda',
    viewLabel: 'Tampak atas',
    image: null,
    imageAlt: 'Ilustrasi kaki seribu merah bata tampak atas',
    actionLabel: 'Sentuh kaki seribu',
    motionType: 'curl-spiral',
    motionStatus: 'Kaki seribu menggulung rapat membentuk spiral pertahanan!',
    animalSoundUrl: './assets/sfx/kaki-seribu.mp3',
    narrationAudioUrl: './assets/audio/kaki-seribu.mp3',
    lottie: {
      src: './assets/lottie/kaki-seribu.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Kenalkan, ini kaki seribu yang ramah! Jangan takut ya, ia tidak menggigit. Kakinya yang sangat banyak bergerak berurutan seperti ombak kecil saat berjalan. Ketika kaget atau tersentuh, ia langsung menggulung tubuh menjadi lingkaran spiral supaya punggung kerasnya melindungi bagian perut.',
    questionTitle: 'Kenapa kaki seribu suka menggulung badan?',
    introParagraph:
      'Lihat ruas-ruas tubuhnya yang berkilau seperti baju zirah merah bata. Bagian atas tubuhnya keras, sedangkan bagian bawahnya lembut.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh kaki seribu.',
    diagramPins: [
      { number: 1, x: 30, y: 56, label: 'Puluhan kaki berirama' },
      { number: 2, x: 52, y: 48, label: 'Ruas zirah merah bata' },
      { number: 3, x: 76, y: 54, label: 'Antena mungil peraba' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Bawah daun gugur dan kayu lapuk' },
      { label: 'Makanan', value: 'Daun kering dan jamur halus' },
      { label: 'Waktu aktif', value: 'Pagi sejuk dan sore hari' }
    ],
    numberedFacts: [
      'Setiap ruas tubuh memiliki dua pasang kaki kecil yang melangkah bergantian seperti gelombang.',
      'Menggulung menjadi spiral menjaga kepala dan kaki tetap aman di bagian dalam.',
      'Kaki seribu membantu mengurai daun kering sehingga tanah kebun jadi subur.'
    ],
    detailParagraph:
      'Walaupun namanya kaki seribu, jumlah kakinya sebenarnya puluhan sampai ratusan, bukan benar-benar seribu!'
  },
  {
    id: 'kepik',
    slotNumber: 9,
    name: 'Kepik Merah',
    latinName: 'Coccinella transversalis',
    category: 'Serangga',
    viewLabel: 'Tampak atas',
    image: null,
    imageAlt: 'Ilustrasi kepik merah berbintik hitam',
    actionLabel: 'Terbangkan kepik',
    motionType: 'ladybug-flight',
    motionStatus: 'Kepik membuka cangkang merah lalu terbang berputar ceria!',
    animalSoundUrl: './assets/sfx/kepik.mp3',
    narrationAudioUrl: './assets/audio/kepik.mp3',
    lottie: {
      src: './assets/lottie/kepik.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Ini kepik merah yang imut! Cangkang merah berbintik hitam di punggungnya ternyata adalah penutup sayap yang keras. Ketika kepik mau terbang, kedua cangkang merah itu terbuka ke samping, lalu sepasang sayap tipis bening keluar dan mengepak cepat membawanya pindah ke daun lain.',
    questionTitle: 'Di mana kepik menyembunyikan sayap terbangnya?',
    introParagraph:
      'Sekilas kepik terlihat seperti kancing bulat berwarna merah terang. Ternyata ada sepasang sayap tipis yang terlipat rapi di bawah cangkangnya.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh kepik merah.',
    diagramPins: [
      { number: 1, x: 40, y: 40, label: 'Cangkang merah pelindung' },
      { number: 2, x: 52, y: 58, label: 'Bintik hitam peringatan' },
      { number: 3, x: 64, y: 44, label: 'Kepala dan bintik pipi putih' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Daun bunga dan kebun sayur' },
      { label: 'Makanan', value: 'Kutu daun pengganggu tanaman' },
      { label: 'Waktu aktif', value: 'Siang hari saat daun hangat' }
    ],
    numberedFacts: [
      'Warna merah cerah memberi tahu burung bahwa kepik bukan makanan yang enak.',
      'Sayap tipis di bawah cangkang hanya dibuka saat kepik ingin terbang jauh.',
      'Kepik disukai petani karena rajin memakan kutu daun yang merusak sayur.'
    ],
    detailParagraph:
      'Jika sedang istirahat di daun, kepik melipat sayap tipisnya rapat kembali lalu menutup cangkang merahnya seperti jaket hujan.'
  },
  {
    id: 'kupu-kupu',
    slotNumber: 10,
    name: 'Kupu-Kupu Kuning',
    latinName: 'Eurema hecabe',
    category: 'Serangga',
    viewLabel: 'Tampak atas',
    image: null,
    imageAlt: 'Ilustrasi kupu-kupu kuning bersayap lembut',
    actionLabel: 'Terbangkan kupu-kupu',
    motionType: 'butterfly-spiral',
    motionStatus: 'Kupu-kupu mengepak anggun dan terbang berputar di taman!',
    animalSoundUrl: './assets/sfx/kupu-kupu.mp3',
    narrationAudioUrl: './assets/audio/kupu-kupu.mp3',
    lottie: {
      src: './assets/lottie/kupu-kupu.json',
      renderer: 'svg',
      loop: true,
      segments: { idle: null, active: null }
    },
    narrationText:
      'Indah sekali ya, ini kupu-kupu kuning! Sebelum bisa terbang cantik seperti ini, kupu-kupu memulai hidupnya sebagai ulat kecil, lalu tidur nyaman di dalam kepompong. Saat sudah menjadi kupu-kupu, ia terbang dari satu bunga ke bunga lain untuk mengisap nektar manis memakai sedotan panjang yang bisa digulung.',
    questionTitle: 'Bagaimana ulat berubah menjadi kupu-kupu?',
    introParagraph:
      'Kupu-kupu mengalami perubahan bentuk yang menakjubkan sepanjang hidupnya, mulai dari telur mungil hingga sayap kuning lebar.',
    diagramCaption: 'Sentuh angka 1, 2, atau 3 pada gambar untuk mengenal bagian tubuh kupu-kupu.',
    diagramPins: [
      { number: 1, x: 28, y: 38, label: 'Sayap kuning bersisik halus' },
      { number: 2, x: 50, y: 50, label: 'Tubuh ringan ramping' },
      { number: 3, x: 54, y: 28, label: 'Antena pentol penyeimbang' }
    ],
    quickFacts: [
      { label: 'Rumah', value: 'Taman bunga terbuka' },
      { label: 'Makanan', value: 'Nektar manis dari bunga' },
      { label: 'Waktu aktif', value: 'Siang hari saat matahari terbit' }
    ],
    numberedFacts: [
      'Sayap kupu-kupu dipenuhi ribuan sisik mikro lembut yang memberi warna cerah.',
      'Kupu-kupu mencicipi rasa manis bunga menggunakan bagian kakinya saat hinggap.',
      'Sebelum terbang, kupu-kupu senang berjemur sebentar agar sayapnya hangat dan kuat.'
    ],
    detailParagraph:
      'Jangan menyentuh sayap kupu-kupu dengan jari ya, karena serbuk sisik lembut di sayapnya mudah rontok. Cukup perhatikan saja keindahannya saat terbang.'
  }
];

export function getEmptySlotCount() {
  return Math.max(0, MAX_SPECIES_SLOTS - ANIMALS.length);
}
