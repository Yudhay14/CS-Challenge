import { User, QuizChallenge, RewardItem, ClaimRecord, QuizHistory } from '../types';

export const initialUsers: User[] = [
  {
    id: 'agent-1',
    name: 'Sarah Amelia',
    role: 'agent',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    email: 'sarah.amelia@cs-center.com',
    username: 'agent.sarah',
    password: 'password123',
    points: 850,
    level: 'Gold Tier (Level 4)',
    department: 'Customer Support Escalation',
    completedQuizIds: ['quiz-1'],
    claimedRewardIds: ['reward-1'],
    totalTicketsResolved: 142,
    csatScore: 4.92,
  },
  {
    id: 'agent-2',
    name: 'Rian Pratama',
    role: 'agent',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    email: 'rian.pratama@cs-center.com',
    username: 'agent.rian',
    password: 'password123',
    points: 620,
    level: 'Silver Tier (Level 3)',
    department: 'Live Chat Support',
    completedQuizIds: [],
    claimedRewardIds: [],
    totalTicketsResolved: 118,
    csatScore: 4.85,
  },
  {
    id: 'agent-3',
    name: 'Dinda Kirana',
    role: 'agent',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    email: 'dinda.k@cs-center.com',
    username: 'agent.dinda',
    password: 'password123',
    points: 1240,
    level: 'Platinum Tier (Level 5)',
    department: 'VIP & Key Account Care',
    completedQuizIds: ['quiz-1', 'quiz-2'],
    claimedRewardIds: ['reward-1', 'reward-2'],
    totalTicketsResolved: 189,
    csatScore: 4.98,
  },
  {
    id: 'supervisor-1',
    name: 'Budi Santoso',
    role: 'supervisor',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    email: 'budi.santoso@cs-center.com',
    username: 'spv.budi',
    password: 'spvpassword123',
    points: 0,
    level: 'Team Lead & QA Supervisor',
    department: 'Customer Experience Management',
    completedQuizIds: [],
    claimedRewardIds: [],
    totalTicketsResolved: 450,
    csatScore: 5.0,
  },
];

export const initialQuizzes: QuizChallenge[] = [
  {
    id: 'quiz-1',
    title: 'SOP Penanganan Pelanggan Marah (De-escalation)',
    description: 'Uji pemahaman teknik HEAT (Hear, Empathize, Apologize, Take action) dalam menangani pelanggan kritis.',
    category: 'Handling Komplain',
    difficulty: 'Sedang',
    timeLimitSeconds: 45,
    pointsReward: 150,
    isActive: true,
    createdBy: 'Budi Santoso (Supervisor)',
    createdAt: '2025-05-10',
    questions: [
      {
        id: 'q1-1',
        question: 'Ketika pelanggan membuka obrolan dengan nada tinggi dan marah, langkah pertama apa yang paling tepat?',
        options: [
          'Langsung memotong pembicaraan untuk menjelaskan syarat & ketentuan sistem',
          'Mendengarkan secara aktif tanpa menyela dan memvalidasi emosi kekecewaan pelanggan',
          'Meminta pelanggan menenangkan diri sebelum agent bersedia berbicara',
          'Langsung mentransfer tiket ke supervisor tanpa respon awal'
        ],
        correctOptionIndex: 1,
        explanation: 'Teknik "Hear & Empathize": Biarkan pelanggan meluapkan keluhan, dengarkan aktif, dan tunjukkan empati terlebih dahulu.'
      },
      {
        id: 'q1-2',
        question: 'Kalimat permohonan maaf (Apologize) mana yang paling profesional dan berempati?',
        options: [
          '"Mohon maaf tapi itu kesalahan dari pihak kurir eksternal ya Pak."',
          '"Mohon maaf atas ketidaknyamanan yang dialami, saya mengerti ini mendesak dan saya akan bantu periksa sekarang."',
          '"Maaf ya Kak, sistem kami memang sedang down dari kemarin."',
          '"Kami minta maaf kalau Bapak merasa tidak puas."'
        ],
        correctOptionIndex: 1,
        explanation: 'Gunakan permohonan maaf yang tulus, bertanggung jawab tanpa menyalahkan pihak ketiga, dan sertakan komitmen tindakan nyata.'
      },
      {
        id: 'q1-3',
        question: 'Apa arti huruf "T" dalam kerangka komunikasi HEAT?',
        options: [
          'Tell the rules (Jelaskan aturan)',
          'Take Action & Follow Up (Ambil tindakan solusi konkret)',
          'Transfer immediately (Transfer segera)',
          'Terminate session (Akhiri sesi)'
        ],
        correctOptionIndex: 1,
        explanation: 'T adalah Take Action: Berikan solusi segera, jelaskan langkah perbaikan, dan berikan estimasi waktu follow-up yang jelas.'
      }
    ]
  },
  {
    id: 'quiz-2',
    title: 'Kebijakan Pengembalian Dana & Retur Barang (Refund SOP)',
    description: 'Kuis cepat batas waktu klaim retur barang cacat, verifikasi unboxing video, dan verifikasi rekening tujuan.',
    category: 'SOP Layanan',
    difficulty: 'Mudah',
    timeLimitSeconds: 30,
    pointsReward: 100,
    isActive: true,
    createdBy: 'Budi Santoso (Supervisor)',
    createdAt: '2025-05-12',
    questions: [
      {
        id: 'q2-1',
        question: 'Berapa batas waktu maksimal pelanggan dapat mengajukan komplain retur setelah barang berstatus "Terkirim"?',
        options: [
          '1 x 24 jam',
          '2 x 24 jam (48 jam)',
          '7 x 24 jam tanpa bukti',
          '30 hari kalender'
        ],
        correctOptionIndex: 1,
        explanation: 'SOP standar pengajuan komplain barang cacat/salah kirim adalah maksimal 2x24 jam sejak resi terverifikasi sampai.'
      },
      {
        id: 'q2-2',
        question: 'Dokumen apa yang wajib dilampirkan pelanggan untuk klaim paket rusak dalam pengiriman?',
        options: [
          'Foto KTP saja',
          'Video unboxing utuh tanpa jeda dan foto nomor resi paket',
          'Struk belanja toko offline',
          'Screenshots percakapan teman'
        ],
        correctOptionIndex: 1,
        explanation: 'Video unboxing tanpa jeda memperlihatkan kondisi packing luar dan label resi merupakan syarat mutlak validasi QC.'
      }
    ]
  },
  {
    id: 'quiz-3',
    title: 'Product Knowledge: Fitur Pengiriman Instant & Sameday',
    description: 'Pemahaman SLA pengiriman, cut-off time kurir, dan garansi keterlambatan pengiriman.',
    category: 'Product Knowledge',
    difficulty: 'Sedang',
    timeLimitSeconds: 40,
    pointsReward: 200,
    isActive: true,
    createdBy: 'Budi Santoso (Supervisor)',
    createdAt: '2025-05-14',
    questions: [
      {
        id: 'q3-1',
        question: 'Berapa jam batas maksimal pengantaran (SLA) untuk layanan pengiriman Instant Courier sejak di-pickup?',
        options: [
          '2 Jam',
          '4 Jam',
          '8 Jam',
          '24 Jam'
        ],
        correctOptionIndex: 0,
        explanation: 'Layanan Instant memiliki SLA maksimal 2 jam setelah kurir melakukan pick up barang dari gudang.'
      },
      {
        id: 'q3-2',
        question: 'Jika pesanan Sameday masuk pukul 16:30 WIB (melewati batas cut-off 15:00), kapan paket akan diproses?',
        options: [
          'Dibatalkan otomatis oleh sistem',
          'Diproses pick-up pada keesokan paginya mulai pukul 08:00 WIB',
          'Dikirim via kurir reguler ekspedisi lain',
          'Pelanggan dikenakan denda tambahan'
        ],
        correctOptionIndex: 1,
        explanation: 'Pesanan di atas jam cut-off masuk ke antrean pengiriman hari berikutnya secara otomatis.'
      },
      {
        id: 'q3-3',
        question: 'Apa kompensasi yang berhak diterima pembeli jika layanan Instant melebihi batas waktu SLA tanpa kendala darurat cuaca?',
        options: [
          'Voucher ongkir 100% untuk transaksi berikutnya',
          'Tidak ada kompensasi apapun',
          'Produk menjadi gratis',
          'Pengembalian harga barang penuh'
        ],
        correctOptionIndex: 0,
        explanation: 'Garansi keterlambatan mencakup voucher diskon ongkir 100% yang otomatis dikirim ke akun pembeli.'
      }
    ]
  },
  {
    id: 'quiz-4',
    title: 'Keamanan Data Pelanggan (Data Privacy & KYC)',
    description: 'Etika menjaga kerahasiaan data pribadi pelanggan, OTP, dan pencegahan social engineering.',
    category: 'Etika & Empati',
    difficulty: 'Sulit',
    timeLimitSeconds: 50,
    pointsReward: 250,
    isActive: true,
    createdBy: 'Budi Santoso (Supervisor)',
    createdAt: '2025-05-15',
    questions: [
      {
        id: 'q4-1',
        question: 'Apakah CS Agent diperbolehkan meminta 6 digit kode OTP yang masuk ke SMS / WhatsApp pelanggan?',
        options: [
          'Boleh, jika untuk mempercepat verifikasi akun',
          'Boleh, hanya jika disetujui supervisor',
          'SAMA SEKALI TIDAK BOLEH dalam kondisi apapun (Kode OTP bersifat rahasia mutlak pengguna)',
          'Boleh, asal tidak dicatat di kertas'
        ],
        correctOptionIndex: 2,
        explanation: 'Kode OTP dan PIN transaksi tidak boleh diminta oleh siapa pun termasuk pihak Customer Support resmi.'
      },
      {
        id: 'q4-2',
        question: 'Bagaimana cara memverifikasi kepemilikan akun saat pelanggan meminta perubahan nomor HP yang hilang?',
        options: [
          'Cukup percaya jika pelanggan mengetahui nama lengkapnya',
          'Verifikasi 3 data rahasia: Tanggal lahir, 3 digit terakhir NIK, dan tanggal transaksi terakhir',
          'Meminta foto selfie memegang kartu ATM tampak depan belakang',
          'Langsung ubah nomornya'
        ],
        correctOptionIndex: 1,
        explanation: 'Verifikasi multi-faktor (Knowledge-based Authentication) sesuai matriks keamanan data tanpa meminta data sensitif CVV/PIN.'
      }
    ]
  }
];

export const initialRewards: RewardItem[] = [
  {
    id: 'reward-1',
    title: 'Voucher Kopi Starbucks Rp 50.000',
    description: 'Nikmati segelas Caramel Macchiato atau Kopi favoritmu untuk booster semangat kerja.',
    pointsRequired: 250,
    imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80',
    category: 'F&B Kuliner',
    stock: 25,
    claimedCount: 8,
  },
  {
    id: 'reward-2',
    title: 'E-Wallet OVO / GoPay Rp 100.000',
    description: 'Saldo e-wallet langsung cair ke nomor akun kamu untuk jajan, belanja, atau bayar tagihan.',
    pointsRequired: 500,
    imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&auto=format&fit=crop&q=80',
    category: 'Voucher Belanja',
    stock: 15,
    claimedCount: 5,
  },
  {
    id: 'reward-3',
    title: 'Headset CS Noise-Cancelling Anker',
    description: 'Headset profesional dengan mikrofon peredam bising untuk kenyamanan telepon pelanggan.',
    pointsRequired: 950,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
    category: 'Gadget & Tech',
    stock: 6,
    claimedCount: 2,
  },
  {
    id: 'reward-4',
    title: 'Voucher Belanja Tokopedia Rp 250.000',
    description: 'Belanja bebas apa saja di Tokopedia dengan voucher resmi tanpa minimum belanja.',
    pointsRequired: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&auto=format&fit=crop&q=80',
    category: 'Voucher Belanja',
    stock: 8,
    claimedCount: 1,
  },
  {
    id: 'reward-5',
    title: 'Tiket Bioskop XXI Premier (2 Tiket)',
    description: 'Nonton film blockbuster terbaru di bioskop Cinema XXI kelas Premier bersama teman atau pasangan.',
    pointsRequired: 650,
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80',
    category: 'Merchandise',
    stock: 12,
    claimedCount: 4,
  },
  {
    id: 'reward-6',
    title: 'Bonus Extra Cuti 1 Hari (Paid Leave)',
    description: 'Klaim 1 hari libur ekstra resmi berbayar yang bisa kamu gunakan kapan pun setelah approval tim.',
    pointsRequired: 1800,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=80',
    category: 'Bonus & Cuti',
    stock: 4,
    claimedCount: 1,
  }
];

export const initialClaims: ClaimRecord[] = [
  {
    id: 'claim-101',
    agentId: 'agent-1',
    agentName: 'Sarah Amelia',
    agentAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    rewardId: 'reward-1',
    rewardTitle: 'Voucher Kopi Starbucks Rp 50.000',
    rewardImageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80',
    pointsSpent: 250,
    claimedAt: '2025-05-11 14:20',
    claimCode: 'SBX-8829-CS',
    status: 'Selesai',
  },
  {
    id: 'claim-102',
    agentId: 'agent-3',
    agentName: 'Dinda Kirana',
    agentAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    rewardId: 'reward-2',
    rewardTitle: 'E-Wallet OVO / GoPay Rp 100.000',
    rewardImageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&auto=format&fit=crop&q=80',
    pointsSpent: 500,
    claimedAt: '2025-05-13 11:05',
    claimCode: 'EWL-9140-CS',
    status: 'Selesai',
  }
];

export const initialQuizHistories: QuizHistory[] = [
  {
    id: 'qh-1',
    agentId: 'agent-1',
    agentName: 'Sarah Amelia',
    quizId: 'quiz-1',
    quizTitle: 'SOP Penanganan Pelanggan Marah (De-escalation)',
    score: 3,
    totalQuestions: 3,
    pointsEarned: 150,
    timeSpentSeconds: 28,
    completedAt: '2025-05-11 10:15',
    passed: true
  },
  {
    id: 'qh-2',
    agentId: 'agent-3',
    agentName: 'Dinda Kirana',
    quizId: 'quiz-1',
    quizTitle: 'SOP Penanganan Pelanggan Marah (De-escalation)',
    score: 3,
    totalQuestions: 3,
    pointsEarned: 150,
    timeSpentSeconds: 22,
    completedAt: '2025-05-11 11:40',
    passed: true
  },
  {
    id: 'qh-3',
    agentId: 'agent-3',
    quizId: 'quiz-2',
    agentName: 'Dinda Kirana',
    quizTitle: 'Kebijakan Pengembalian Dana & Retur Barang (Refund SOP)',
    score: 2,
    totalQuestions: 2,
    pointsEarned: 100,
    timeSpentSeconds: 15,
    completedAt: '2025-05-12 16:30',
    passed: true
  }
];
