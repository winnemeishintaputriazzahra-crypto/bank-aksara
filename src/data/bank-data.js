/**
 * BANK AKSARA - DATA PRODUK & KONFIGURASI SISTEM (SIMULASI AKADEMIK)
 */

export const INITIAL_BANK_DATA = {
  bankProfile: {
    name: 'Bank Aksara',
    fullName: 'Bank Aksara Digital (Prototype Akademik)',
    acronym: 'Akses Keuangan Sederhana dan Terpercaya',
    tagline: 'Akses Keuangan Sederhana dan Terpercaya.',
    narrative:
      'Bank Aksara merupakan konsep layanan perbankan digital yang menghadirkan akses keuangan sederhana dan terpercaya. Melalui pemanfaatan teknologi digital, Bank Aksara berkomitmen memberikan kemudahan dalam mengakses layanan keuangan, mengelola dana, melakukan transaksi, serta memperoleh informasi produk perbankan secara praktis dan transparan. Bank Aksara hadir untuk mendukung kebutuhan finansial masyarakat melalui pengalaman perbankan digital yang mudah dipahami, nyaman, dan modern.',
    established: '2026',
    callCenter: '1500-888 (Simulasi)',
    email: 'care@bankaksara-simulasi.id',
    website: 'www.bankaksara-simulasi.id',
    address: 'Gedung Simulasi Perbankan Digital, Jl. Jenderal Sudirman No. 45, Palembang 30129',
    simulationNotice:
      'Website ini merupakan prototype/simulasi proyek akademik. Seluruh data rekening, saldo, transaksi, suku bunga, dan pengajuan kredit merupakan data simulasi dan bukan layanan perbankan resmi.'
  },

  currentUser: null,

  fundingProducts: [
    {
      id: 'tabungan',
      category: 'Tabungan',
      code: 'AKS-SAVER',
      name: 'Aksara Saver',
      badge: 'Paling Populer',
      tagline:
        'Tabungan digital tanpa biaya administrasi bulanan dengan bunga harian kompetitif.',
      interestRate: '3.75% p.a.',
      minDeposit: 50000,
      minBalance: 10000,
      adminFee: 'Gratis (Rp 0)',
      transferFee: 'Gratis BI-FAST 50x / bulan',
      benefits: [
        'Bebas biaya administrasi bulanan seumur hidup',
        'Bunga harian kompetitif hingga 3.75% p.a. cair setiap akhir bulan',
        'Gratis 50x transfer antar-bank dengan BI-FAST setiap bulan',
        'Kartu debit virtual instan & pengiriman kartu fisik gratis',
        'Tarik tunai tanpa kartu di jaringan ATM berlogo GPN, Bersama, & Alto'
      ],
      requirements: [
        'Warga Negara Indonesia (WNI) berusia minimal 17 tahun',
        'Memiliki e-KTP yang masih berlaku',
        'Nomor HP aktif dan alamat email pribadi',
        'Melakukan setoran awal minimal Rp 50.000'
      ],
      features: [
        'Buka Rekening Online Instan',
        'Informasi Saldo Real-Time',
        'Kartu Debit Virtual Aktif'
      ]
    },
    {
      id: 'giro',
      category: 'Giro',
      code: 'AKS-GIRO',
      name: 'Aksara Giro Bisnis',
      badge: 'Usaha & Korporasi',
      tagline:
        'Solusi kelancaran likuiditas bisnis dengan fasilitas warkat Cek, Bilyet Giro, & platform digital.',
      interestRate: '1.75% - 2.50% p.a.',
      minDeposit: 1000000,
      minBalance: 500000,
      adminFee: 'Rp 25.000 / bulan',
      transferFee: 'Tarif kliring SKN/RTGS & BI-FAST kompetitif',
      benefits: [
        'Kemudahan transaksi bisnis menggunakan Buku Cek dan Bilyet Giro',
        'Rekening koran digital otomatis dikirimkan tanggal 1 setiap bulan via email',
        'Fasilitas payroll terintegrasi untuk penggajian karyawan otomatis',
        'Akses Multi-User Aksara Bisnis Dashboard dengan approval matrix berjenjang',
        'Jasa giro harian berjenjang sesuai dengan saldo likuiditas mengendap'
      ],
      requirements: [
        'Perorangan Usaha atau Badan Usaha (CV, PT, Koperasi, Yayasan)',
        'e-KTP Pemilik / Pengurus Badan Usaha',
        'NPWP Usaha & Nomor Induk Berusaha (NIB)',
        'Akta Pendirian dan Perubahan Terakhir (bagi Badan Hukum)',
        'Setoran awal pembukaan giro minimal Rp 1.000.000'
      ],
      googleFormUrl: 'https://forms.google.com',
      features: [
        'Formulir Pembukaan Rekening Giro',
        'Buku Cek & Bilyet Giro',
        'Rekening Koran Digital'
      ]
    },
    {
      id: 'deposito',
      category: 'Deposito',
      code: 'AKS-DEPO',
      name: 'Aksara Maxima Deposito',
      badge: 'Imbal Hasil Tinggi',
      tagline:
        'Simulasi investasi berjangka dengan imbal hasil optimal, transparan, dan pilihan tenor fleksibel.',
      interestRate: '5.25% - 6.75% p.a.',
      minDeposit: 1000000,
      minBalance: 1000000,
      adminFee: 'Gratis (Rp 0)',
      transferFee: '-',
      tenorOptions: [
        { tenor: 1, rate: 5.25, label: '1 Bulan' },
        { tenor: 3, rate: 5.75, label: '3 Bulan' },
        { tenor: 6, rate: 6.25, label: '6 Bulan' },
        { tenor: 12, rate: 6.75, label: '12 Bulan' },
        { tenor: 24, rate: 6.50, label: '24 Bulan' }
      ],
      benefits: [
        'Suku bunga deposito simulasi kompetitif s.d 6.75% p.a.',
        'Pilihan perpanjangan otomatis fleksibel: ARO Pokok, ARO Pokok + Bunga, atau Non-ARO',
        'Bunga dapat langsung dicairkan ke rekening Aksara Saver setiap bulan',
        'Pembukaan 100% digital tanpa antre di kantor cabang',
        'Dapat dijadikan referensi agunan pinjaman kas bertempo'
      ],
      requirements: [
        'Memiliki rekening aktif Aksara Saver',
        'Penempatan dana deposito minimal Rp 1.000.000',
        'Menyetujui syarat dan jangka waktu penempatan dana'
      ],
      googleFormUrl: 'https://forms.google.com',
      features: [
        'Penempatan Deposito Digital',
        'Pilihan Tenor Fleksibel',
        'Sertifikat Bilyet Digital'
      ]
    }
  ],

  lendingProducts: [
    {
      id: 'kredit-konsumtif',
      category: 'Kredit Konsumtif',
      code: 'AKS-FLEXI',
      name: 'KTA Aksara Flexi (Personal Loan)',
      badge: 'Proses Cepat',
      tagline:
        'Kredit tanpa agunan untuk berbagai kebutuhan pribadi, pendidikan, renovasi, & keperluan keluarga.',
      maxPlafon: 100000000,
      minPlafon: 3000000,
      tenorRange: '6 s.d 36 Bulan',
      interestRate: '0.88% flat / bulan (10.56% p.a.)',
      adminFee: '1.5% dari plafon pinjaman',
      benefits: [
        'Tanpa agunan jaminan aset (KTA murni)',
        'Proses persetujuan cepat berbasis profil data digital',
        'Pilihan tenor fleksibel mulai 6, 12, 18, 24, hingga 36 bulan',
        'Plafon kredit hingga Rp 100.000.000',
        'Angsuran bulanan tetap dan transparan'
      ],
      requirements: [
        'WNI usia 21 - 55 tahun',
        'Penghasilan tetap minimal Rp 3.500.000 per bulan',
        'Foto e-KTP dan NPWP (untuk pengajuan di atas Rp 50 Juta)',
        'Slip gaji atau bukti mutasi rekening 3 bulan terakhir'
      ],
      features: [
        'Formulir Pengajuan Kredit',
        'Pencairan ke Rekening',
        'Cicilan Transparan'
      ]
    },
    {
      id: 'kredit-umkm',
      category: 'Kredit Produktif / UMKM',
      code: 'AKS-UMKM',
      name: 'Aksara Modal Usaha UMKM',
      badge: 'Bunga Subsidi Kemitraan',
      tagline:
        'Fasilitas kredit modal kerja dan investasi bagi pelaku wirausaha dan UMKM untuk percepatan bisnis.',
      maxPlafon: 500000000,
      minPlafon: 10000000,
      tenorRange: '12 s.d 60 Bulan',
      interestRate: '6.00% efektif p.a.',
      adminFee: 'Bebas biaya provisi program kemitraan',
      purpose:
        'Modal Kerja, Pengadaan Bahan Baku, Ekspansi Toko, & Pembelian Alat/Mesin Usaha',
      benefits: [
        'Suku bunga rendah program UMKM Tangguh hanya 6% p.a.',
        'Plafon kredit ekspansif hingga Rp 500.000.000',
        'Jangka waktu pengembalian panjang hingga 5 tahun (60 bulan)',
        'Pendampingan literasi keuangan & pencatatan pembukuan digital gratis',
        'Fleksibilitas skema angsuran untuk sektor perdagangan dan jasa'
      ],
      requirements: [
        'Usaha aktif telah berjalan minimal 6 bulan',
        'Nomor Induk Berusaha (NIB) atau Surat Keterangan Usaha (SKU)',
        'e-KTP Pemilik Usaha & Kartu Keluarga (KK)',
        'Catatan pembukuan kas sederhana atau mutasi rekening 6 bulan'
      ],
      features: [
        'Formulir Pengajuan Kredit Usaha',
        'Konsultasi Modal Kerja',
        'Bunga Efektif Rendah'
      ]
    }
  ],

  eWallets: [
    { id: 'gopay', name: 'GoPay', fee: 1000 },
    { id: 'ovo', name: 'OVO', fee: 1000 },
    { id: 'dana', name: 'DANA', fee: 0 },
    { id: 'shopeepay', name: 'ShopeePay', fee: 1000 },
    { id: 'linkaja', name: 'LinkAja', fee: 1000 }
  ],

  billCategories: [
    {
      id: 'pln',
      name: 'PLN Listrik (Token / Pascabayar)',
      fee: 2500,
      placeholder: 'Contoh IDPEL: 541209843211'
    },
    {
      id: 'pdam',
      name: 'PDAM Tirta Musi / Air Daerah',
      fee: 2500,
      placeholder: 'Contoh No Sambungan: 0918234'
    },
    {
      id: 'bpjs',
      name: 'BPJS Kesehatan',
      fee: 2500,
      placeholder: 'Contoh No Virtual Account: 8888801234567890'
    },
    {
      id: 'internet',
      name: 'IndiHome / Biznet / Telkom',
      fee: 2500,
      placeholder: 'Contoh No Pelanggan: 12245890123'
    },
    {
      id: 'pulsa',
      name: 'Paket Data & Pulsa Pascabayar',
      fee: 1500,
      placeholder: 'Contoh No HP: 081234567890'
    }
  ],

  bankList: [
    { code: 'AKSARA', name: 'Bank Aksara (Gratis)', fee: 0 },
    { code: 'BCA', name: 'Bank Central Asia (BCA)', fee: 2500 },
    { code: 'BRI', name: 'Bank Rakyat Indonesia (BRI)', fee: 2500 },
    { code: 'MANDIRI', name: 'Bank Mandiri', fee: 2500 },
    { code: 'BNI', name: 'Bank Negara Indonesia (BNI)', fee: 2500 },
    { code: 'BSI', name: 'Bank Syariah Indonesia (BSI)', fee: 2500 },
    { code: 'CIMB', name: 'CIMB Niaga', fee: 2500 }
  ]
};
