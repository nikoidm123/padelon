import React, { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'en' | 'id'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string | string[]
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

interface LanguageProviderProps {
  children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('id')

  const t = (key: string): string | string[] => {
    const translations = language === 'en' ? englishTranslations : indonesianTranslations
    return getNestedTranslation(translations, key) || key
  }

  const getNestedTranslation = (obj: any, key: string): any => {
    return key.split('.').reduce((o, k) => o?.[k], obj) || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

// English Translations
const englishTranslations = {
  nav: {
    about: 'About Us',
    company: 'Company Profile',
    team: 'Management Team',
    service: 'Service',
    shop: 'Shop',
    membership: 'Membership',
    investor: 'Investor Calling',
    booking: 'Booking Court',
    contact: 'Contact Us',
    cart: 'Cart'
  },
  hero: {
    badge: '🏆 Bandung\'s Premier Padel Destination',
    comingSoon: 'COMING SOON',
    title1: 'PADEL',
    title2: 'ON',
    tagline: 'Let\'s Play & Slay',
    description: 'Where sport meets lifestyle. Experience premium padel courts, training, equipment, dining, and luxury amenities in the heart of Bandung\'s cultural district.',
    bookNow: '🎾 Book Court Now',
    investor: '💰 Investor Opportunity',
    courts: 'Premium Courts',
    services: 'Complete Services',
    location: 'From Braga',
    opening: 'Grand Opening',
    earlyBooking: 'Early Booking Available'
  },
  membership: {
    title: 'SLAY Membership Program',
    subtitle: 'Choose your perfect padel lifestyle package. From casual players to padel enthusiasts, we have the right membership tier for everyone.',
    monthly: '/month',
    popular: 'Most Popular',
    choosePlan: 'Choose Plan',
    features: {
      bookingHours: 'Monthly Booking',
      playingTime: 'Playing Hours',
      freeMerchandise: 'Free Merchandise',
      memberTournament: 'Member Tournaments',
      privateTraining: 'Private Training',
      vipLockerLounge: 'VIP Locker & Lounge',
      freeTowel: 'Free Towel',
      racketRental: 'Racket Rental Discount',
      ballPurchase: 'Ball Purchase Discount',
      ballRental: 'Ball Rental Discount',
      padelonProducts: 'PADELON Products Discount',
      membershipCard: 'Membership Card',
      welcomeDrink: 'Welcome Drink at Cafe',
      recoveryZone: 'Recovery Zone Access',
      exclusiveCommunity: 'Exclusive Community Group',
      birthdayGift: 'Birthday Gift'
    },
    benefits: {
      title: 'Membership Benefits',
      subtitle: 'Experience the ultimate padel lifestyle with exclusive perks and privileges designed for every level of play.',
      community: {
        title: 'Exclusive Community',
        desc: 'Join our private member community for networking, events, and padel partnerships.'
      },
      priority: {
        title: 'Priority Booking',
        desc: 'Get first access to court bookings and special event reservations.'
      },
      discounts: {
        title: 'Member Discounts',
        desc: 'Enjoy significant savings on equipment, merchandise, and cafe purchases.'
      },
      training: {
        title: 'Professional Training',
        desc: 'Access to certified coaches and exclusive training sessions for skill development.'
      }
    },
    cta: {
      title: 'Ready to Join the SLAY Movement?',
      subtitle: 'Start your padel journey with us and become part of Bandung\'s most exclusive padel community.',
      joinNow: 'Join Membership',
      learnMore: 'Learn More'
    }
  },
  investor: {
    badge: '💰 Investment Opportunity',
    title: 'Join the Padel Revolution',
    subtitle: 'Be part of Indonesia\'s fastest-growing sport. Invest in PADELON and capitalize on the explosive growth of padel culture in Bandung and beyond.',
    highlights: 'Investment Highlights',
    strategic: {
      title: '🎯 Strategic Investment',
      desc: 'IDR 500 million investment for 10% equity in Indonesia\'s premier padel destination.'
    },
    market: {
      title: '📈 Market Opportunity',
      desc: 'Padel is the fastest-growing sport globally, with 25 million players worldwide and rapid expansion in Asia.'
    },
    location: {
      title: '🏆 Proven Location',
      desc: 'Premium Tamblong location in Bandung\'s cultural heart, 500m from major tourist attractions.'
    },
    amount: {
      title: 'Investment Amount',
      value: 'IDR 500M',
      desc: 'For 10% equity stake in PADELON'
    },
    roi: {
      title: 'Projected ROI',
      value: '25-35%',
      desc: 'Annual return on investment'
    },
    timeline: {
      title: 'Timeline',
      value: 'Oct 2025',
      desc: 'Grand opening & operations begin'
    },
    ready: 'Ready to Invest in the Future of Padel?',
    readyDesc: 'Join us in creating Indonesia\'s premier padel destination. Limited partnership opportunities available.',
    requestDeck: '📧 Request Investment Deck',
    scheduleMeeting: '📞 Schedule Meeting',
    company: 'PT. Prima Raya Optima • Contact: 08888113746 • Bandung, Indonesia',
    faq: {
      title: 'Investment FAQ',
      subtitle: 'Comprehensive answers to common questions about PADELON investment opportunities',
      q1: {
        question: 'What is Padelon?',
        answer: 'Padelon is a premium sports & lifestyle complex strategically located in downtown Bandung. Main facilities include indoor/outdoor padel courts, café & restaurant, exclusive salon, equipment shop, and luxury shower facilities — all packaged in a modern lifestyle concept with the tagline: "Let\'s Play & Slay."'
      },
      q2: {
        question: 'What investment opportunities are offered?',
        answer: 'We offer investment opportunities in the form of: Cash Capital, Land/Property Contribution, Infrastructure & Equipment Provision, Strategic Partnerships (Branding, Sponsorship, Event Activation).'
      },
      q3: {
        question: 'What is the minimum investment value required?',
        answer: 'The minimum investment value is IDR 500 million, with a proportional investment structure according to contribution and profit-sharing scheme.'
      },
      q4: {
        question: 'What is the profit sharing scheme offered?',
        answer: 'Investors will receive: 80% of net profit, Management receives 20% as operator, Estimated return on investment (ROI) within 12-16 months.'
      },
      q5: {
        question: 'What is the legal status of Padelon business?',
        answer: 'Padelon has complete legality as follows: NIB: 2107250057017, KBLI: 93119 – Management of Other Sports Facilities, Operated under legal entity: PT. Prima Raya Optima. The "PADELON" trademark has been registered with DJKI with Application Number: JID2025075438 under the name: PT. Prima Raya Optima.'
      },
      q6: {
        question: 'What is the profit potential from this investment?',
        answer: 'With rental rates of IDR 350,000/hour (peak hour) and estimated occupancy of 60-80%, monthly revenue from courts can reach IDR 200-300 million. Additional revenue is also generated from: F&B sales (café & restaurant), Salon & care services, Equipment shop, Tournaments, sponsorship, and community activation.'
      },
      q7: {
        question: 'What makes Padelon different from other sports businesses?',
        answer: 'Premium location in downtown Bandung, "Sports meets luxury lifestyle" concept, Complete & instagrammable facilities, Target market: young executives, expatriates, padel community, to celebrities, Supported by expert team & integrated marketing strategy.'
      },
      q8: {
        question: 'Who is the team running Padelon?',
        answer: 'Padelon is managed by experienced professionals in the fields of: Property & facility management, Sports events & community, Culinary & hospitality, Branding, digital marketing, and sponsorship.'
      },
      q9: {
        question: 'When will Padelon start operating?',
        answer: 'Construction: August 2025, Soft Opening: October 1, 2025, Online booking opens from September 15, 2025 through: 🌐 www.padelon.id'
      },
      q10: {
        question: 'How is transparency and reporting to investors?',
        answer: 'Investors will receive: Monthly financial reports, Real-time dashboard for occupancy & transactions, Quarterly ROI reports, Invitations to strategic meetings and periodic evaluations.'
      },
      q11: {
        question: 'Can investors be directly involved?',
        answer: 'Yes, depending on the investment value: Access as supervisory board member, Right to provide strategic input, Priority use of facilities, branding, and name activation.'
      },
      q12: {
        question: 'How to register as an investor?',
        answer: 'Please contact our team for opportunity presentations & detailed briefings: 📧 Email: investment@padelon.id, 📞 WhatsApp: +628888113746, 🌐 Website: www.padelon.id/investor'
      }
    }
  },
  about: {
    title: 'PADELON is not just a place, but a "Movement."',
    subtitle: 'Born in Bandung—a city known for its creativity, progressive lifestyle, and strong youth culture. We transformed the gap at the intersection of sports, entertainment, and urban lifestyle into a relevant space for today\'s generation.',
    section1: {
      title: 'Sport, Lifestyle, and Culture Combined',
      desc1: 'Here, padel is not just a sport—it\'s a new way to play, connect, and express yourself. We build a hangout, a community meeting point, and a brand that grows with the dynamics of urban society.',
      desc2: 'From court to content. From style to community. Padel isn\'t just about movement—it\'s also about performance and connecting with the social life of urban youth.'
    },
    location: {
      title: 'Iconic Location in Bandung\'s Heart',
      facade: {
        title: 'Strategic Facade, Maximum Exposure',
        desc: 'Facing the main road—everyone who passes by sees it. The facade is a free promotional medium that works 24 hours a day.'
      },
      heritage: {
        title: 'Heritage, Tourism & Lifestyle District',
        desc: 'Only 500 meters from Braga and Asia Afrika. A place where stories are created, content is shared, and trends are started.'
      },
      traffic: {
        title: 'Natural Organic Traffic',
        desc: 'Being in the middle of a popular destination draws people in naturally. No need for major campaigns; it already has its own magnetism.'
      },
      market: {
        title: 'Surrounded by Ready Markets',
        desc: 'Campuses, hotels, cafes, coworking spaces, and offices—all within walking distance. The audience is already there.'
      },
      brand: {
        title: 'Always Visible Brand',
        desc: 'A strategic facade makes PADELON a visual landmark. Seen = Recorded = Tried.'
      },
      marketing: {
        title: 'Perfect for Momentum Marketing',
        desc: 'Live matches, food pop-ups, or TikTok content can come to life and spread instantly.'
      }
    },
    vision: {
      title: 'Our Vision',
      content: 'To become Indonesia\'s leading padel destination that revolutionizes how people experience sports, lifestyle, and community - creating a movement that transcends traditional boundaries and connects urban culture with athletic excellence.'
    },
    mission: {
      title: 'Our Mission',
      content: 'To provide world-class padel facilities, foster vibrant communities, and create memorable experiences that blend sport, entertainment, and lifestyle - making padel accessible and exciting for everyone while building sustainable business growth.'
    },
    values: {
      title: 'Our Core Values',
      excellence: {
        title: 'Excellence',
        desc: 'Delivering the highest quality in everything we do, from facilities to service.'
      },
      community: {
        title: 'Community',
        desc: 'Building connections and fostering relationships that last beyond the court.'
      },
      innovation: {
        title: 'Innovation',
        desc: 'Continuously evolving and setting new standards in the padel industry.'
      }
    }
  },
  team: {
    title: 'Management Team',
    subtitle: 'Meet the visionary leaders behind PADELON - a diverse team of experts bringing together decades of experience in business, technology, communications, and operations to drive the padel revolution in Indonesia.',
    achievements: 'Key Achievements:',
    background: 'Background:',
    contribution: 'Contribution to PADELON:',
    stats: {
      title: 'Combined Leadership Experience',
      experience: 'Years Combined Experience',
      companies: 'Companies Founded/Led',
      partnerships: 'Strategic Partnerships',
      network: 'Professional Network'
    }
  },
  services: {
    title: 'Complete Padel Experience',
    subtitle: 'Six integrated services designed to create the ultimate padel lifestyle destination. From court to café, training to luxury amenities - everything you need in one place.',
    why: {
      title: 'Why Choose PADELON?',
      subtitle: 'We\'re not just a padel facility - we\'re a complete lifestyle destination that brings together sport, culture, and community in an unmatched experience.',
      quality: {
        title: 'Premium Quality',
        desc: 'International standard courts and equipment for the best playing experience.'
      },
      integrated: {
        title: 'Integrated Services',
        desc: 'Six complementary services creating a complete lifestyle ecosystem.'
      },
      location: {
        title: 'Strategic Location',
        desc: 'Heart of Bandung\'s cultural district, easily accessible from anywhere.'
      }
    },
    features: 'Key Features:'
  },
  footer: {
    tagline: 'Let\'s Play & Slay',
    description: 'Indonesia\'s premier padel destination combining sport, lifestyle, and urban culture in the heart of Bandung.',
    quickLinks: 'Quick Links',
    services: 'Services',
    contact: 'Contact Info',
    address: 'Jl. Tamblong No.46 Bandung 40112, Kel. Kebon Pisang, Kec. Sumur Bandung, Kota Bandung, Jawa Barat, Indonesia',
    phone: 'Phone',
    email: 'Email',
    social: 'Follow Us',
    investor: 'Investor Report',
    rights: 'All rights reserved.',
    company: 'PT. Prima Raya Optima'
  }
}

// Indonesian Translations
const indonesianTranslations = {
  nav: {
    about: 'Tentang Kami',
    company: 'Profil Perusahaan',
    team: 'Tim Manajemen',
    service: 'Layanan',
    shop: 'Toko',
    membership: 'Membership',
    investor: 'Panggilan Investor',
    booking: 'Booking Lapangan',
    contact: 'Kontak Kami',
    cart: 'Keranjang'
  },
  hero: {
    badge: '🏆 Destinasi Padel Premier Bandung',
    comingSoon: 'SEGERA HADIR',
    title1: 'PADEL',
    title2: 'ON',
    tagline: 'Ayo Main & Bergaya',
    description: 'Dimana olahraga bertemu gaya hidup. Rasakan lapangan padel premium, pelatihan, peralatan, kuliner, dan fasilitas mewah di jantung distrik budaya Bandung.',
    bookNow: '🎾 Booking Lapangan',
    investor: '💰 Peluang Investasi',
    courts: 'Lapangan Premium',
    services: 'Layanan Lengkap',
    location: 'Dari Braga',
    opening: 'Grand Opening',
    earlyBooking: 'Early Booking Tersedia'
  },
  membership: {
    title: 'Program Membership SLAY',
    subtitle: 'Pilih paket gaya hidup padel yang sempurna. Dari pemain kasual hingga penggemar padel, kami memiliki tingkat membership yang tepat untuk semua orang.',
    monthly: '/bulan',
    popular: 'Paling Populer',
    choosePlan: 'Pilih Paket',
    features: {
      bookingHours: 'Booking Bulanan',
      playingTime: 'Jam Bermain',
      freeMerchandise: 'Merchandise Gratis',
      memberTournament: 'Turnamen Member',
      privateTraining: 'Pelatihan Pribadi',
      vipLockerLounge: 'VIP Locker & Lounge',
      freeTowel: 'Handuk Gratis',
      racketRental: 'Diskon Sewa Raket',
      ballPurchase: 'Diskon Beli Bola',
      ballRental: 'Diskon Sewa Bola',
      padelonProducts: 'Diskon Produk PADELON',
      membershipCard: 'Kartu Member',
      welcomeDrink: 'Welcome Drink di Cafe',
      recoveryZone: 'Akses Zona Pemulihan',
      exclusiveCommunity: 'Grup Komunitas Eksklusif',
      birthdayGift: 'Hadiah Ulang Tahun'
    },
    benefits: {
      title: 'Keuntungan Membership',
      subtitle: 'Rasakan gaya hidup padel ultimate dengan perks eksklusif dan privilese yang dirancang untuk setiap level permainan.',
      community: {
        title: 'Komunitas Eksklusif',
        desc: 'Bergabung dengan komunitas member privat untuk networking, acara, dan kemitraan padel.'
      },
      priority: {
        title: 'Booking Prioritas',
        desc: 'Dapatkan akses pertama untuk booking lapangan dan reservasi acara khusus.'
      },
      discounts: {
        title: 'Diskon Member',
        desc: 'Nikmati penghematan signifikan untuk peralatan, merchandise, dan pembelian di cafe.'
      },
      training: {
        title: 'Pelatihan Profesional',
        desc: 'Akses ke pelatih bersertifikat dan sesi pelatihan eksklusif untuk pengembangan skill.'
      }
    },
    cta: {
      title: 'Siap Bergabung dengan Gerakan SLAY?',
      subtitle: 'Mulai perjalanan padel Anda bersama kami dan menjadi bagian dari komunitas padel paling eksklusif di Bandung.',
      joinNow: 'Gabung Membership',
      learnMore: 'Pelajari Lebih Lanjut'
    }
  },
  investor: {
    badge: '💰 Peluang Investasi',
    title: 'Bergabunglah dengan Revolusi Padel',
    subtitle: 'Jadilah bagian dari olahraga dengan pertumbuhan tercepat di Indonesia. Investasi di PADELON dan manfaatkan pertumbuhan eksplosif budaya padel di Bandung dan sekitarnya.',
    highlights: 'Highlight Investasi',
    strategic: {
      title: '🎯 Investasi Strategis',
      desc: 'Investasi IDR 500 juta untuk 10% saham di destinasi padel premier Indonesia.'
    },
    market: {
      title: '📈 Peluang Pasar',
      desc: 'Padel adalah olahraga dengan pertumbuhan tercepat secara global, dengan 25 juta pemain di seluruh dunia dan ekspansi cepat di Asia.'
    },
    location: {
      title: '🏆 Lokasi Terbukti',
      desc: 'Lokasi premium Tamblong di jantung budaya Bandung, 500m dari atraksi wisata utama.'
    },
    amount: {
      title: 'Jumlah Investasi',
      value: 'IDR 500M',
      desc: 'Untuk 10% saham di PADELON'
    },
    roi: {
      title: 'Proyeksi ROI',
      value: '25-35%',
      desc: 'Return on investment tahunan'
    },
    timeline: {
      title: 'Timeline',
      value: 'Okt 2025',
      desc: 'Grand opening & operasional dimulai'
    },
    ready: 'Siap Berinvestasi di Masa Depan Padel?',
    readyDesc: 'Bergabunglah dengan kami dalam menciptakan destinasi padel premier Indonesia. Peluang kemitraan terbatas tersedia.',
    requestDeck: '📧 Minta Deck Investasi',
    scheduleMeeting: '📞 Jadwalkan Pertemuan',
    company: 'PT. Prima Raya Optima • Kontak: 08888113746 • Bandung, Indonesia',
    faq: {
      title: 'FAQ Investasi',
      subtitle: 'Jawaban lengkap atas pertanyaan umum tentang peluang investasi PADELON',
      q1: {
        question: 'Apa itu Padelon?',
        answer: 'Padelon adalah kompleks olahraga & gaya hidup premium yang berlokasi strategis di pusat kota Bandung. Fasilitas utama meliputi lapangan padel indoor/outdoor, café & resto, salon eksklusif, equipment shop, dan luxury shower — semua dikemas dalam konsep lifestyle modern dengan tagline: "Let\'s Play & Slay."'
      },
      q2: {
        question: 'Apa saja peluang investasi yang ditawarkan?',
        answer: 'Kami membuka peluang investasi dalam bentuk: Modal Tunai, Kontribusi Lahan / Properti, Penyediaan Infrastruktur & Peralatan, Kemitraan Strategis (Branding, Sponsorship, Aktivasi Event).'
      },
      q3: {
        question: 'Berapa nilai minimal investasi yang dibutuhkan?',
        answer: 'Nilai minimal investasi adalah Rp500 juta, dengan struktur investasi proporsional sesuai kontribusi dan skema bagi hasil.'
      },
      q4: {
        question: 'Apa skema bagi hasil (profit sharing) yang ditawarkan?',
        answer: 'Investor akan mendapatkan: 80% dari laba bersih, Manajemen memperoleh 20% sebagai operator, Estimasi pengembalian modal (ROI) dalam 12–16 bulan.'
      },
      q5: {
        question: 'Bagaimana status legalitas usaha Padelon?',
        answer: 'Padelon telah memiliki legalitas lengkap sebagai berikut: NIB: 2107250057017, KBLI: 93119 – Pengelolaan Fasilitas Olahraga Lainnya, Dioperasikan di bawah badan hukum: PT. Prima Raya Optima. Merek dagang "PADELON" telah didaftarkan di DJKI dengan Nomor Permohonan: JID2025075438 Atas nama: PT. Prima Raya Optima.'
      },
      q6: {
        question: 'Apa potensi keuntungan dari investasi ini?',
        answer: 'Dengan tarif sewa Rp350.000/jam (peak hour) dan estimasi okupansi 60–80%, pendapatan bulanan dari lapangan dapat mencapai Rp200–300 juta. Tambahan revenue juga dihasilkan dari: Penjualan F&B (café & resto), Jasa salon & perawatan, Equipment shop, Turnamen, sponsorship, dan aktivasi komunitas.'
      },
      q7: {
        question: 'Apa yang membuat Padelon berbeda dari bisnis olahraga lainnya?',
        answer: 'Lokasi premium di jantung kota Bandung, Konsep "sports meets luxury lifestyle", Fasilitas lengkap & instagramable, Market utama: eksekutif muda, ekspatriat, komunitas padel, hingga selebriti, Didukung tim ahli & strategi pemasaran terintegrasi.'
      },
      q8: {
        question: 'Siapa tim yang menjalankan Padelon?',
        answer: 'Padelon dikelola oleh profesional berpengalaman di bidang: Manajemen properti & fasilitas, Event olahraga & komunitas, Kuliner & hospitality, Branding, marketing digital, dan sponsorship.'
      },
      q9: {
        question: 'Kapan Padelon akan mulai beroperasi?',
        answer: 'Pembangunan: Agustus 2025, Soft Opening: 1 Oktober 2025, Booking online dibuka mulai 15 September 2025 melalui: 🌐 www.padelon.id'
      },
      q10: {
        question: 'Bagaimana transparansi dan pelaporan kepada investor?',
        answer: 'Investor akan mendapatkan: Laporan keuangan bulanan, Dashboard real-time okupansi & transaksi, Laporan ROI per kuartal, Undangan untuk rapat strategis dan evaluasi berkala.'
      },
      q11: {
        question: 'Apakah investor dapat ikut terlibat langsung?',
        answer: 'Ya, tergantung nilai investasinya: Akses sebagai anggota dewan pengawas, Hak memberikan input strategis, Prioritas penggunaan fasilitas, branding, dan aktivasi nama.'
      },
      q12: {
        question: 'Bagaimana cara mendaftar sebagai investor?',
        answer: 'Silakan hubungi tim kami untuk presentasi peluang & pemaparan detail: 📧 Email: investment@padelon.id, 📞 WhatsApp: +628888113746, 🌐 Website: www.padelon.id/investor'
      }
    }
  },
  about: {
    title: 'PADELON bukan hanya tempat, tapi sebuah "Gerakan."',
    subtitle: 'Lahir di Bandung—kota yang dikenal karena kreativitas, gaya hidup progresif, dan budaya anak muda yang kuat. Kami mengubah celah di persimpangan olahraga, hiburan, dan gaya hidup urban menjadi ruang yang relevan untuk generasi hari ini.',
    section1: {
      title: 'Olahraga, Gaya Hidup, dan Budaya Terpadu',
      desc1: 'Di sini, padel bukan hanya olahraga—ini adalah cara baru untuk bermain, terhubung, dan mengekspresikan diri. Kami membangun tempat nongkrong, titik pertemuan komunitas, dan brand yang tumbuh dengan dinamika masyarakat urban.',
      desc2: 'Dari lapangan ke konten. Dari gaya ke komunitas. Padel bukan hanya tentang gerakan—ini juga tentang performa dan terhubung dengan kehidupan sosial anak muda urban.'
    },
    location: {
      title: 'Lokasi Ikonik di Jantung Bandung',
      facade: {
        title: 'Facade Strategis, Eksposur Maksimal',
        desc: 'Menghadap jalan utama—semua orang yang lewat bisa melihatnya. Facade adalah media promosi gratis yang bekerja 24 jam sehari.'
      },
      heritage: {
        title: 'Distrik Heritage, Wisata & Lifestyle',
        desc: 'Hanya 500 meter dari Braga dan Asia Afrika. Tempat dimana cerita diciptakan, konten dibagikan, dan tren dimulai.'
      },
      traffic: {
        title: 'Traffic Organik Natural',
        desc: 'Berada di tengah destinasi populer menarik orang secara natural. Tidak perlu kampanye besar; sudah punya daya tarik sendiri.'
      },
      market: {
        title: 'Dikelilingi Pasar Siap',
        desc: 'Kampus, hotel, kafe, coworking space, dan kantor—semua dalam jarak jalan kaki. Audiensnya sudah ada di sana.'
      },
      brand: {
        title: 'Brand Selalu Terlihat',
        desc: 'Facade strategis menjadikan PADELON sebagai landmark visual. Terlihat = Terekam = Dicoba.'
      },
      marketing: {
        title: 'Sempurna untuk Marketing Momentum',
        desc: 'Pertandingan live, food pop-up, atau konten TikTok bisa hidup dan menyebar instant.'
      }
    },
    vision: {
      title: 'Visi Kami',
      content: 'Menjadi destinasi padel terdepan di Indonesia yang merevolusi cara orang mengalami olahraga, gaya hidup, dan komunitas - menciptakan gerakan yang melampaui batas tradisional dan menghubungkan budaya urban dengan keunggulan atletik.'
    },
    mission: {
      title: 'Misi Kami',
      content: 'Menyediakan fasilitas padel kelas dunia, membangun komunitas yang dinamis, dan menciptakan pengalaman berkesan yang memadukan olahraga, hiburan, dan gaya hidup - membuat padel dapat diakses dan menarik untuk semua orang sambil membangun pertumbuhan bisnis yang berkelanjutan.'
    },
    values: {
      title: 'Nilai-Nilai Inti Kami',
      excellence: {
        title: 'Keunggulan',
        desc: 'Memberikan kualitas tertinggi dalam segala yang kami lakukan, dari fasilitas hingga layanan.'
      },
      community: {
        title: 'Komunitas',
        desc: 'Membangun koneksi dan memupuk hubungan yang bertahan melampaui lapangan.'
      },
      innovation: {
        title: 'Inovasi',
        desc: 'Terus berkembang dan menetapkan standar baru dalam industri padel.'
      }
    }
  },
  team: {
    title: 'Tim Manajemen',
    subtitle: 'Kenali para pemimpin visioner di balik PADELON - tim ahli yang beragam membawa puluhan tahun pengalaman dalam bisnis, teknologi, komunikasi, dan operasi untuk mendorong revolusi padel di Indonesia.',
    achievements: 'Pencapaian Utama:',
    background: 'Latar Belakang:',
    contribution: 'Kontribusi untuk PADELON:',
    stats: {
      title: 'Pengalaman Kepemimpinan Gabungan',
      experience: 'Tahun Pengalaman Gabungan',
      companies: 'Perusahaan yang Didirikan/Dipimpin',
      partnerships: 'Kemitraan Strategis',
      network: 'Jaringan Profesional'
    }
  },
  services: {
    title: 'Pengalaman Padel Lengkap',
    subtitle: 'Enam layanan terintegrasi dirancang untuk menciptakan destinasi gaya hidup padel yang sempurna. Dari lapangan ke kafe, pelatihan ke fasilitas mewah - semua yang Anda butuhkan dalam satu tempat.',
    why: {
      title: 'Mengapa Memilih PADELON?',
      subtitle: 'Kami bukan hanya fasilitas padel - kami adalah destinasi gaya hidup lengkap yang mempertemukan olahraga, budaya, dan komunitas dalam pengalaman yang tak tertandingi.',
      quality: {
        title: 'Kualitas Premium',
        desc: 'Lapangan dan peralatan standar internasional untuk pengalaman bermain terbaik.'
      },
      integrated: {
        title: 'Layanan Terintegrasi',
        desc: 'Enam layanan komplementer menciptakan ekosistem gaya hidup yang lengkap.'
      },
      location: {
        title: 'Lokasi Strategis',
        desc: 'Jantung distrik budaya Bandung, mudah diakses dari mana saja.'
      }
    },
    features: 'Fitur Utama:'
  },
  footer: {
    tagline: 'Ayo Main & Bergaya',
    description: 'Destinasi padel premier Indonesia yang memadukan olahraga, gaya hidup, dan budaya urban di jantung Bandung.',
    quickLinks: 'Link Cepat',
    services: 'Layanan',
    contact: 'Info Kontak',
    address: 'Jl. Tamblong No.46 Bandung 40112, Kel. Kebon Pisang, Kec. Sumur Bandung, Kota Bandung, Jawa Barat, Indonesia',
    phone: 'Telepon',
    email: 'Email',
    social: 'Follow Us',
    investor: 'Laporan Investor',
    rights: 'Hak cipta dilindungi.',
    company: 'PT. Prima Raya Optima'
  }
}