import {
  ConservationPoint,
  CycleStageInfo,
  ExerciseQuestion,
  QuizQuestion,
} from '../types/learning';

export const CYCLE_STAGES: CycleStageInfo[] = [
  {
    id: 'evaporasi',
    order: 1,
    title: 'Evaporasi (Penguapan)',
    shortTitle: 'Evaporasi',
    subtitle: 'Air berubah menjadi uap air karena panas matahari',
    summary:
      'Evaporasi adalah proses menguapnya air yang ada di permukaan bumi—seperti laut, sungai, danau, dan rawa—menjadi gas (uap air) akibat terkena panas sinar matahari.',
    processDetail:
      'Ketika sinar matahari menghangatkan permukaan laut atau sungai, partikel air memperoleh energi panas. Air cair berubah menjadi uap air yang ringan lalu naik perlahan ke atmosfer.',
    everydayExample:
      'Baju basah yang dijemur di bawah terik matahari menjadi kering, atau genangan air hujan di halaman sekolah yang lama-kelamaan menghilang saat siang hari.',
    keyFact:
      'Sekitar 86% uap air di atmosfer bumi berasal dari penguapan air laut.',
    accentHex: '#D97706',
    softBgClass: 'bg-amber-50',
    textAccentClass: 'text-amber-700',
    borderAccentClass: 'border-amber-200',
  },
  {
    id: 'transpirasi',
    order: 2,
    title: 'Transpirasi (Penguapan Tumbuhan)',
    shortTitle: 'Transpirasi',
    subtitle: 'Penguapan uap air dari daun dan batang tumbuhan',
    summary:
      'Transpirasi adalah proses penguapan air yang berasal dari tubuh tumbuhan, terutama melalui lubang kecil di permukaan daun yang disebut stomata.',
    processDetail:
      'Akar tumbuhan menyerap air dari dalam tanah. Sebagian air dipakai untuk fotosintesis, sedangkan kelebihannya dilepaskan sebagai uap air ke udara melalui daun saat terkena cahaya matahari.',
    everydayExample:
      'Udara di bawah pohon rindang terasa sejuk, atau saat membungkus daun tanaman dengan kantong plastik bening lalu menjemurnya, akan muncul titik air di dalam plastik.',
    keyFact:
      'Hutan yang lebat menyumbang uap air sangat besar sehingga membantu menjaga kelembapan udara dan curah hujan.',
    accentHex: '#059669',
    softBgClass: 'bg-emerald-50',
    textAccentClass: 'text-emerald-700',
    borderAccentClass: 'border-emerald-200',
  },
  {
    id: 'kondensasi',
    order: 3,
    title: 'Kondensasi (Pengembunan)',
    shortTitle: 'Kondensasi',
    subtitle: 'Uap air mendingin menjadi titik air dan membentuk awan',
    summary:
      'Kondensasi adalah perubahan wujud uap air di udara yang tinggi dan dingin kembali menjadi titik-titik air sangat kecil (embun) yang berkumpul membentuk awan.',
    processDetail:
      'Semakin tinggi ke langit, suhu udara semakin dingin. Uap air yang naik mengalami pendinginan, lalu mengembun menempel pada butiran debu halus di udara hingga membentuk gumpalan awan.',
    everydayExample:
      'Munculnya titik-titik air di bagian luar gelas yang berisi es batu, atau embun air yang menempel di bagian dalam tutup panci saat memasak air panas.',
    keyFact:
      'Awan putih terlihat cerah saat masih tipis, dan tampak gelap kelabu saat titik-titik airnya sudah sangat padat dan berat.',
    accentHex: '#475569',
    softBgClass: 'bg-slate-100',
    textAccentClass: 'text-slate-700',
    borderAccentClass: 'border-slate-300',
  },
  {
    id: 'presipitasi',
    order: 4,
    title: 'Presipitasi (Hujan)',
    shortTitle: 'Presipitasi',
    subtitle: 'Turunnya air dari awan ke permukaan bumi',
    summary:
      'Presipitasi adalah peristiwa turunnya titik-titik air dari awan ke permukaan bumi. Di Indonesia yang beriklim tropis, presipitasi umumnya turun dalam bentuk hujan.',
    processDetail:
      'Titik-titik air di dalam awan saling bergabung menjadi butiran yang semakin besar dan berat. Ketika udara tidak lagi kuat menahannya, butiran air jatuh ke bumi karena gaya gravitasi.',
    everydayExample:
      'Turunnya rintik hujan hingga hujan deras saat langit mendung yang membasahi jalanan, kebun, sawah, dan mengisi bak penampungan air hujan.',
    keyFact:
      'Di daerah bersuhu sangat dingin, presipitasi juga dapat turun dalam bentuk salju atau butiran es.',
    accentHex: '#0284C7',
    softBgClass: 'bg-sky-50',
    textAccentClass: 'text-sky-700',
    borderAccentClass: 'border-sky-200',
  },
  {
    id: 'infiltrasi',
    order: 5,
    title: 'Infiltrasi & Limpasan (Runoff)',
    shortTitle: 'Infiltrasi & Limpasan',
    subtitle: 'Air meresap ke tanah dan mengalir kembali ke laut',
    summary:
      'Setelah hujan turun, sebagian air meresap ke dalam pori-pori tanah menjadi cadangan air tanah (infiltrasi), dan sebagian lagi mengalir di permukaan menuju sungai dan laut (limpasan/runoff).',
    processDetail:
      'Air yang meresap melewati lapisan tanah berpasir dan akar pohon akan tersimpan di akuifer sebagai sumber mata air dan sumur. Air yang tidak terserap mengalir melalui parit dan sungai kembali ke laut untuk mengulang siklus.',
    everydayExample:
      'Air hujan cepat meresap di halaman berumput atau taman sekolah (infiltrasi), sedangkan di jalan aspal atau selokan air mengalir deras ke sungai (limpasan).',
    keyFact:
      'Akar pepohonan membantu memperbesar pori-pori tanah sehingga lebih banyak air hujan tersimpan sebagai air tanah bersih.',
    accentHex: '#0F766E',
    softBgClass: 'bg-teal-50',
    textAccentClass: 'text-teal-700',
    borderAccentClass: 'border-teal-200',
  },
];

export const WATER_AVAILABILITY_FACTORS: ConservationPoint[] = [
  {
    id: 'faktor-hutan',
    type: 'faktor',
    title: 'Penebangan Hutan Secara Liar',
    description:
      'Berkurangnya pohon membuat akar penyerap air hilang. Air hujan langsung mengalir di permukaan (banjir) tanpa sempat meresap menjadi air tanah.',
  },
  {
    id: 'faktor-beton',
    type: 'faktor',
    title: 'Lahan Tertutup Aspal & Beton',
    description:
      'Permukaan jalan dan bangunan yang kedap air menghalangi proses infiltrasi sehingga cadangan air sumur berkurang saat musim kemarau.',
  },
  {
    id: 'faktor-pencemaran',
    type: 'faktor',
    title: 'Pencemaran Sungai & Limbah',
    description:
      'Membuang sampah plastik, deterjen, dan limbah pabrik ke sungai membuat air bersih tercemar dan tidak layak dikonsumsi manusia maupun hewan.',
  },
  {
    id: 'faktor-kemarau',
    type: 'faktor',
    title: 'Musim Kemarau Panjang',
    description:
      'Curah hujan yang sangat sedikit sementara penguapan terus berjalan tinggi dapat menyebabkan sungai mengering dan sumur warga menyusut.',
  },
];

export const WATER_CONSERVATION_ACTIONS: ConservationPoint[] = [
  {
    id: 'jaga-keran',
    type: 'pelestarian',
    title: 'Menghemat Penggunaan Air',
    description:
      'Matikan keran air saat menyabuni tangan atau menggosok gigi, dan gunakan air secukupnya ketika mandi maupun mencuci sepeda.',
  },
  {
    id: 'jaga-pohon',
    type: 'pelestarian',
    title: 'Menanam Pohon & Membuat Biopori',
    description:
      'Menanam tanaman di pekarangan dan membuat lubang resapan biopori membantu air hujan masuk ke dalam tanah menjadi cadangan air bersih.',
  },
  {
    id: 'jaga-sungai',
    type: 'pelestarian',
    title: 'Menjaga Kebersihan Sungai & Selokan',
    description:
      'Tidak membuang sampah atau sisa minyak ke saluran air agar aliran air tetap lancar, bersih, dan tidak mencemari lingkungan.',
  },
  {
    id: 'jaga-tampung',
    type: 'pelestarian',
    title: 'Menampung Air Hujan',
    description:
      'Air hujan yang bersih dapat ditampung dalam ember atau bak penampungan untuk menyiram tanaman dan mencuci halaman rumah.',
  },
];

export const EXERCISE_QUESTIONS: ExerciseQuestion[] = [
  {
    id: 'lat-1',
    type: 'pilihan_ganda',
    topic: 'Evaporasi',
    question:
      'Proses penguapan air laut, sungai, dan danau akibat panas sinar matahari disebut...',
    options: ['Kondensasi', 'Evaporasi', 'Presipitasi', 'Infiltrasi'],
    correctAnswer: 'Evaporasi',
    explanation:
      'Evaporasi adalah proses penguapan air dari permukaan bumi (laut, sungai, danau) menjadi uap air karena energi panas matahari.',
  },
  {
    id: 'lat-2',
    type: 'benar_salah',
    topic: 'Transpirasi',
    question:
      'Benar atau Salah: Tumbuhan juga ikut melepaskan uap air ke udara melalui daun dalam proses yang disebut transpirasi.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar! Tumbuhan menyerap air lewat akar dan melepaskan kelebihan uap air melalui lubang kecil (stomata) di permukaan daun. Proses ini disebut transpirasi.',
  },
  {
    id: 'lat-3',
    type: 'lengkapi_kalimat',
    topic: 'Kondensasi',
    question: 'Lengkapilah kalimat berikut dengan istilah yang tepat!',
    sentenceBefore:
      'Uap air yang naik ke langit akan mendingin dan berubah menjadi titik-titik air membentuk awan melalui proses',
    sentenceAfter: '.',
    options: ['kondensasi', 'infiltrasi', 'evaporasi', 'limpasan'],
    correctAnswer: 'kondensasi',
    explanation:
      'Kondensasi adalah pengembunan uap air menjadi titik-titik air kecil ketika bertemu udara dingin di lapisan atmosfer sehingga terbentuk awan.',
  },
  {
    id: 'lat-4',
    type: 'pilihan_ganda',
    topic: 'Studi Kasus Sehari-hari',
    question:
      'Rani menaruh segelas air es di atas meja ruang tamu. Lima menit kemudian, bagian luar gelas menjadi basah penuh titik air. Peristiwa ini mirip dengan tahap...',
    options: [
      'Evaporasi pada laut',
      'Kondensasi pembentukan awan',
      'Infiltrasi ke dalam tanah',
      'Transpirasi pada daun',
    ],
    correctAnswer: 'Kondensasi pembentukan awan',
    explanation:
      'Uap air hangat di sekitar gelas mendingin saat menyentuh dinding gelas es lalu berubah menjadi titik-titik air. Ini sama persis dengan proses kondensasi di awan.',
  },
  {
    id: 'lat-5',
    type: 'benar_salah',
    topic: 'Presipitasi',
    question:
      'Benar atau Salah: Presipitasi terjadi ketika uap air naik dari laut ke langit.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Uap air naik ke langit disebut evaporasi. Presipitasi adalah proses turunnya air dari awan ke permukaan bumi dalam bentuk hujan, salju, atau hujan es.',
  },
  {
    id: 'lat-6',
    type: 'lengkapi_kalimat',
    topic: 'Infiltrasi',
    question: 'Lengkapilah pernyataan tentang air tanah di bawah ini!',
    sentenceBefore:
      'Air hujan yang meresap melalui pori-pori tanah hingga tersimpan menjadi cadangan air tanah disebut proses',
    sentenceAfter: '.',
    options: ['infiltrasi', 'presipitasi', 'transpirasi', 'kondensasi'],
    correctAnswer: 'infiltrasi',
    explanation:
      'Infiltrasi adalah meresapnya air hujan ke dalam pori-pori tanah untuk mengisi cadangan air tanah dan mata air.',
  },
  {
    id: 'lat-7',
    type: 'pilihan_ganda',
    topic: 'Studi Kasus Lingkungan',
    question:
      'Mengapa halaman sekolah yang ditanami rumput dan pohon jauh lebih cepat menyerap air hujan dibandingkan halaman yang seluruhnya dicor semen?',
    options: [
      'Karena semen membuat hujan turun lebih deras',
      'Karena tanah berumput memiliki pori-pori untuk infiltrasi air',
      'Karena rumput mengubah air menjadi es batu',
      'Karena semen menarik awan mendung lebih banyak',
    ],
    correctAnswer: 'Karena tanah berumput memiliki pori-pori untuk infiltrasi air',
    explanation:
      'Tanah gembur dengan akar tanaman memiliki banyak pori-pori sehingga air mudah meresap (infiltrasi). Permukaan semen/aspal kedap air sehingga air menjadi limpasan.',
  },
  {
    id: 'lat-8',
    type: 'pilihan_ganda',
    topic: 'Sumber Energi Siklus Air',
    question:
      'Sumber energi utama yang menggerakkan proses penguapan air di seluruh permukaan bumi adalah...',
    options: [
      'Angin pegunungan',
      'Panas sinar matahari',
      'Arus sungai',
      'Lampu jalanan',
    ],
    correctAnswer: 'Panas sinar matahari',
    explanation:
      'Panas sinar matahari memanaskan air di laut, danau, sungai, serta daun tumbuhan sehingga terjadi penguapan yang memulai siklus air.',
  },
  {
    id: 'lat-9',
    type: 'benar_salah',
    topic: 'Pelestarian Air',
    question:
      'Benar atau Salah: Membuat lubang biopori dan menanam pohon di sekitar rumah dapat membantu menjaga ketersediaan air tanah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar! Lubang biopori dan akar pohon membantu mempercepat penyerapan air hujan ke dalam tanah sehingga cadangan air tanah tetap terjaga.',
  },
  {
    id: 'lat-10',
    type: 'pilihan_ganda',
    topic: 'Studi Kasus Sehari-hari',
    question:
      'Pada pagi hari setelah hujan semalam, Dayu melihat baju olahraga yang dijemur ibunya cepat kering pada pukul 11.00 siang. Tahapan siklus air yang sama dengan kejadian tersebut adalah...',
    options: ['Presipitasi', 'Evaporasi', 'Infiltrasi', 'Kondensasi'],
    correctAnswer: 'Evaporasi',
    explanation:
      'Air pada pakaian basah menguap menjadi uap air karena panas matahari. Peristiwa perubahan air cair menjadi uap air ini adalah evaporasi.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kuis-1',
    topic: 'Urutan Siklus Air',
    question:
      'Urutan tahapan siklus air yang tepat setelah air laut menguap oleh sinar matahari adalah...',
    options: [
      'Evaporasi → Kondensasi → Presipitasi → Infiltrasi',
      'Presipitasi → Evaporasi → Infiltrasi → Kondensasi',
      'Kondensasi → Infiltrasi → Evaporasi → Presipitasi',
      'Infiltrasi → Presipitasi → Kondensasi → Evaporasi',
    ],
    correctIndex: 0,
    explanation:
      'Air menguap (evaporasi), lalu mengembun membentuk awan (kondensasi), turun sebagai hujan (presipitasi), dan meresap ke tanah (infiltrasi).',
  },
  {
    id: 'kuis-2',
    topic: 'Pengertian Transpirasi',
    question:
      'Apa perbedaan utama antara evaporasi dan transpirasi pada siklus air?',
    options: [
      'Evaporasi terjadi di malam hari, transpirasi di siang hari',
      'Evaporasi dari badan air (laut/sungai), transpirasi dari tumbuhan',
      'Evaporasi menghasilkan es, transpirasi menghasilkan salju',
      'Evaporasi menurunkan hujan, transpirasi menahan hujan',
    ],
    correctIndex: 1,
    explanation:
      'Keduanya sama-sama penguapan, namun evaporasi berasal dari badan air terbuka (laut, sungai, danau), sedangkan transpirasi berasal dari tumbuhan.',
  },
  {
    id: 'kuis-3',
    topic: 'Kondensasi',
    question:
      'Mengapa uap air yang naik tinggi ke atmosfer dapat berubah menjadi awan?',
    options: [
      'Karena suhu udara di ketinggian semakin panas',
      'Karena suhu udara di ketinggian sangat dingin sehingga uap air mengembun',
      'Karena air laut ikut terbawa ke langit bersama ikan',
      'Karena angin mendorong tanah ke udara',
    ],
    correctIndex: 1,
    explanation:
      'Semakin tinggi atmosfer, suhunya makin rendah (dingin). Suhu dingin menyebabkan uap air mengalami kondensasi menjadi titik-titik air pembentuk awan.',
  },
  {
    id: 'kuis-4',
    topic: 'Presipitasi',
    question:
      'Ketika titik-titik air di awan sudah berkumpul sangat banyak, berat, dan tidak mampu lagi ditahan udara, peristiwa yang terjadi adalah...',
    options: ['Transpirasi', 'Evaporasi', 'Presipitasi', 'Infiltrasi'],
    correctIndex: 2,
    explanation:
      'Titik-titik air yang jatuh dari awan ke permukaan bumi karena berat dan gaya gravitasi disebut presipitasi (hujan).',
  },
  {
    id: 'kuis-5',
    topic: 'Limpasan (Runoff)',
    question:
      'Air hujan yang jatuh di lereng gunung dan mengalir di permukaan tanah melalui sungai kembali menuju laut disebut...',
    options: ['Transpirasi', 'Limpasan (Runoff)', 'Kondensasi', 'Pengembunan'],
    correctIndex: 1,
    explanation:
      'Air yang mengalir di atas permukaan tanah menuju parit, sungai, danau, hingga laut disebut limpasan atau surface runoff.',
  },
  {
    id: 'kuis-6',
    topic: 'Air Tanah & Infiltrasi',
    question:
      'Dari manakah asal air bersih yang kita ambil dari sumur galian di rumah?',
    options: [
      'Dari air hujan yang meresap ke tanah melalui proses infiltrasi',
      'Dari uap air yang langsung masuk ke pipa sumur',
      'Dari air laut yang mengalir ke atas gunung',
      'Dari awan mendung yang turun ke dalam tanah',
    ],
    correctIndex: 0,
    explanation:
      'Air hujan yang meresap ke dalam tanah (infiltrasi) akan tersimpan di lapisan batuan berpori sebagai air tanah yang mengisi sumur dan mata air.',
  },
  {
    id: 'kuis-7',
    topic: 'Dampak Perubahan Lingkungan',
    question:
      'Jika hutan di daerah pegunungan ditebang habis secara liar, dampak langsung yang terjadi pada siklus air adalah...',
    options: [
      'Air tanah bertambah sangat banyak',
      'Proses infiltrasi berkurang dan risiko banjir meningkat',
      'Penguapan air laut langsung berhenti',
      'Air sungai berubah menjadi semakin jernih',
    ],
    correctIndex: 1,
    explanation:
      'Tanpa akar pepohonan, tanah tidak mampu menahan dan menyerap air hujan dengan baik sehingga infiltrasi menurun dan limpasan menyebabkan banjir.',
  },
  {
    id: 'kuis-8',
    topic: 'Ketersediaan Air Bersih',
    question:
      'Kegiatan manusia berikut ini yang paling merusak ketersediaan air bersih di sungai adalah...',
    options: [
      'Menanam pohon bakau di muara sungai',
      'Membuat taman resapan di pinggir jalan',
      'Membuang sampah rumah tangga dan limbah detergen ke sungai',
      'Menampung air hujan untuk menyiram tanaman',
    ],
    correctIndex: 2,
    explanation:
      'Sampah dan limbah kimia mencemari sungai sehingga air menjadi kotor, berbau, beracun, dan tidak layak digunakan sebagai sumber air bersih.',
  },
  {
    id: 'kuis-9',
    topic: 'Konservasi Air',
    question:
      'Tindakan sederhana siswa Kelas 5 SD di sekolah untuk menjaga kelestarian air bersih adalah...',
    options: [
      'Membiarkan keran tempat cuci tangan terbuka setelah selesai',
      'Menutup keran rapat setelah mencuci tangan dan menyiram tanaman secukupnya',
      'Membuang sisa plastik jajan ke selokan sekolah',
      'Mencabut semua tanaman di halaman sekolah',
    ],
    correctIndex: 1,
    explanation:
      'Menutup keran air setelah digunakan adalah kebiasaan hemat air yang sangat efektif menjaga persediaan air bersih.',
  },
  {
    id: 'kuis-10',
    topic: 'Pemahaman Konsep Siklus',
    question:
      'Mengapa jumlah air di bumi secara keseluruhan relatif tetap meskipun kita gunakan setiap hari?',
    options: [
      'Karena manusia selalu membuat air baru di pabrik',
      'Karena air mengalami siklus berulang yang terus berputar di alam',
      'Karena air hujan berasal dari planet lain',
      'Karena air di sungai tidak pernah mengalir ke laut',
    ],
    correctIndex: 1,
    explanation:
      'Air di bumi terus berputar dalam siklus air (menguap, mengembun, turun hujan, meresap, dan mengalir ke laut) sehingga jumlah totalnya tetap terjaga, meski air bersih harus kita jaga kualitasnya.',
  },
];
