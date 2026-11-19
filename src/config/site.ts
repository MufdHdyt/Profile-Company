export interface ServiceItem {
  id: string;
  badge: string;
  badgeColor: 'primary' | 'secondary' | 'neutral';
  title: string;
  description: string;
  warranty: string;
  actionText: string;
  icon: string;
}

export interface NewsItem {
  id: string;
  category: string;
  categoryColor: 'primary' | 'secondary' | 'neutral';
  date: string;
  title: string;
  excerpt: string;
  image: string;
  slug: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  badge: string;
  hero: {
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    description: string;
    image: string;
    productName: string;
    productSeries: string;
    productStatus: string;
  };
  contact: {
    address: string;
    whatsapp: string;
    whatsappClean: string;
    email: string;
    emailB2b: string;
    hours: string;
    hoursNote: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectUrl: string;
    gpsCoords: string;
  };
  stats: Array<{ value: string; label: string; highlight?: boolean; star?: boolean }>;
  about: {
    badge: string;
    title: string;
    storyTitle: string;
    storyParagraph: string;
    image: string;
    storeName: string;
    storeLocation: string;
    strengths: Array<{
      id: number;
      title: string;
      description: string;
      icon: string;
      color: 'primary' | 'secondary' | 'neutral';
    }>;
    counters: Array<{ value: string; label: string; color: string }>;
  };
  services: ServiceItem[];
  news: NewsItem[];
  facilities: string[];
}

export const siteConfig: SiteConfig = {
  name: "BClub",
  tagline: "Pusat Smartphone & Ekosistem Gadget Terdepan di Indonesia",
  description: "Destinasi utama produk smartphone flagship resmi, layanan reparasi kilat 30-60 menit bersertifikasi, dan program tukar tambah dengan taksiran harga tertinggi.",
  badge: "Destinasi Utama Smartphone & Servis Resmi",
  hero: {
    titlePrefix: "Pusat Smartphone & ",
    titleHighlight: "Ekosistem Gadget",
    titleSuffix: " Terdepan di Indonesia",
    description: "Dapatkan produk smartphone flagship resmi, layanan reparasi kilat 30 menit bersertifikasi, dan program tukar tambah dengan taksiran harga tertinggi.",
    image: "/images/hero-flagship.png",
    productName: "Titanium Edition Gen 9",
    productSeries: "BClub HyperSeries",
    productStatus: "Tersedia",
  },
  contact: {
    address: "Jl. Boulevard Barat Raya Blok LC7 No. 42, Kelapa Gading, Jakarta Utara 14240",
    whatsapp: "+62 857-7130-4430",
    whatsappClean: "6285771304430",
    email: "care@bclub.co.id",
    emailB2b: "b2b@bclub.co.id",
    hours: "Senin - Minggu: 10:00 - 22:00 WIB",
    hoursNote: "Buka Setiap Hari Libur",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15866.772591605335!2d106.90040776977539!3d-6.158309999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698b532d847847%3A0xc07a827050dc57bf!2sMall%20Kelapa%20Gading!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid",
    googleMapsDirectUrl: "https://maps.google.com/?q=Mall+Kelapa+Gading+Jakarta+Utara",
    gpsCoords: "-6.1583° S, 106.9082° E",
  },
  stats: [
    { value: "50+", label: "Outlet Resmi" },
    { value: "120K+", label: "Pelanggan Puas" },
    { value: "4.9", label: "Rating Servis", star: true },
    { value: "100%", label: "Garansi Resmi", highlight: true },
  ],
  about: {
    badge: "Tentang BClub",
    title: "Pionir Solusi Smartphone Terpadu & Presisi",
    storyTitle: "Inovasi & Komitmen Tanpa Kompromi Sejak 2018",
    storyParagraph: "BClub hadir sebagai jawaban atas keraguan konsumen terhadap transparansi servis dan keaslian gadget di Indonesia. Menggabungkan rantai pasok distributor resmi dengan fasilitas teknis bersertifikasi kelas laboratorium micro-soldering, kami menetapkan tolok ukur baru kecepatan servis dan kepuasan pelanggan di setiap sentuhan.",
    image: "/images/service-lounge.png",
    storeName: "Service Bar & Lounge",
    storeLocation: "BClub Flagship Store Kelapa Gading, Jakarta Utara",
    strengths: [
      {
        id: 1,
        title: "Garansi Resmi & Unit 100% Original",
        description: "Seluruh produk smartphone dan aksesoris dijamin bergaransi resmi prinsipal dengan nomor IMEI terdaftar sah di Kemenperin.",
        icon: "verified_user",
        color: "primary",
      },
      {
        id: 2,
        title: "Teknisi Tersertifikasi Apple & Android",
        description: "Didukung fasilitas lab modern berstandar anti-statis (ESD-safe) dan mikroskop industri resolusi tinggi untuk perbaikan akurat.",
        icon: "precision_manufacturing",
        color: "secondary",
      },
      {
        id: 3,
        title: "Trade-In Smart dengan Valuasi Tertinggi",
        description: "Algoritma valuasi otomatis dan transparan. Dapatkan nilai tukar tambah maksimal untuk perangkat lama tanpa potongan tersembunyi.",
        icon: "currency_exchange",
        color: "neutral",
      },
    ],
    counters: [
      { value: "7+", label: "Tahun Pengalaman", color: "text-primary" },
      { value: "85.000+", label: "Unit Diperbaiki", color: "text-secondary" },
      { value: "98.2%", label: "Selesai Tepat Waktu", color: "text-on-surface" },
    ],
  },
  services: [
    {
      id: "retail",
      badge: "Official Retail",
      badgeColor: "primary",
      title: "Retail Flagship & Aksesoris Original",
      description: "Smartphone terbaru bergaransi resmi TAM, iBox, SEIN dengan promo cashback menarik, perlindungan aksesoris MFi, dan adaptor ultra-fast charging asli.",
      warranty: "Garansi 1 Tahun",
      actionText: "Katalog",
      icon: "smartphone",
    },
    {
      id: "repair",
      badge: "30-60 Menit",
      badgeColor: "secondary",
      title: "Express Repair Service",
      description: "Ganti layar Super Retina / AMOLED, baterai high-capacity, kamera, dan perbaikan motherboard dalam 30-60 menit langsung ditunggu di lounge ber-AC.",
      warranty: "Garansi s/d 90 Hari",
      actionText: "Cek Biaya",
      icon: "speed",
    },
    {
      id: "tradein",
      badge: "Instant Valuation",
      badgeColor: "neutral",
      title: "Trade-In Plus (Tukar Tambah)",
      description: "Tukar smartphone lama Anda dengan proses inspeksi digital 10 menit tanpa ribet. Valuasi jujur, terima kondisi unit lecet atau batangan sekalipun.",
      warranty: "Bonus Taksiran +10%",
      actionText: "Estimasi",
      icon: "published_with_changes",
    },
    {
      id: "care",
      badge: "Proteksi Penuh",
      badgeColor: "primary",
      title: "BClub Total Gadget Care",
      description: "Perlindungan menyeluruh dari risiko jatuh tidak disengaja, layar retak, dan kemasukan cairan hingga 12 bulan penuh dengan klaim instan.",
      warranty: "Klaim Tanpa Batas",
      actionText: "Detail Polis",
      icon: "security",
    },
    {
      id: "migration",
      badge: "Zero Data Loss",
      badgeColor: "secondary",
      title: "Data Migration & Pro Setup",
      description: "Transfer riwayat chat WhatsApp lengkap, media, kontak, serta foto antar platform iOS dan Android tanpa risiko korup data secara cuma-cuma untuk setiap pembelian.",
      warranty: "Gratis Konsultasi",
      actionText: "Lihat Prosedur",
      icon: "sync_alt",
    },
    {
      id: "b2b",
      badge: "Enterprise Fleet",
      badgeColor: "neutral",
      title: "B2B & Pengadaan Korporat",
      description: "Solusi pengadaan gadget untuk tim sales lapangan, armada logistik, dan eksekutif perusahaan dengan skema leasing fleksibel, MDM setup, serta SLA maintenance VIP.",
      warranty: "Dedicated Account Mgr",
      actionText: "Hubungi B2B",
      icon: "corporate_fare",
    },
  ],
  news: [
    {
      id: "1",
      category: "Tips & Trik",
      categoryColor: "secondary",
      date: "24 Mei 2025",
      title: "5 Kebiasaan Penting Menjaga Battery Health Smartphone Tetap 100%",
      excerpt: "Ulasan mendalam tentang manajemen suhu, siklus pengisian 20-80%, dan dampak penggunaan adaptor pihak ketiga tanpa sertifikasi resmi terhadap degradasi lithium.",
      image: "/images/news-1.svg",
      slug: "menjaga-battery-health-smartphone",
    },
    {
      id: "2",
      category: "Ulasan Gadget",
      categoryColor: "primary",
      date: "18 Mei 2025",
      title: "Uji Performa Kamera Flagship 2025: Siapa Raja Night Mode?",
      excerpt: "Komparasi sensor 1-inch dan ISP AI terbaru dalam menangkap detail minim cahaya ekstrem di sudut metropolitan Jakarta dengan noise reduction terkini.",
      image: "/images/news-2.svg",
      slug: "uji-performa-kamera-flagship-2025",
    },
    {
      id: "3",
      category: "Promo Komunitas",
      categoryColor: "neutral",
      date: "10 Mei 2025",
      title: "BClub Member TechFest 2025: Tukar Tambah Ekstra Diskon 15%",
      excerpt: "Dapatkan merchandise eksklusif dan voucher servis bernilai jutaan rupiah khusus pemegang kartu member digital BClub selama akhir pekan ini.",
      image: "/images/news-3.svg",
      slug: "bclub-member-techfest-2025",
    },
  ],
  facilities: [
    "Ultra-Fast Wi-Fi 6",
    "Complimentary Espresso",
    "Valet Parking Area",
    "Cicilan 0% s/d 24 Bln",
  ],
};
