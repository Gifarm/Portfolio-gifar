export interface ProjectCopy {
  description: string;
  problem: string;
  solution: string;
  highlights: string[];
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  year: string;
  img: string;
  alt: string;
  accent: string;
  role: string;
  description: string;
  problem: string;
  solution: string;
  stack: string[];
  highlights: string[];
  liveUrl?: string;
  en: ProjectCopy;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "piradio",
    title: "Website Piradio",
    category: "NextJS with Figma",
    year: "2026",
    img: "/piradio.webp",
    alt: "Piradio streaming website shown on a laptop and phone",
    accent: "#2563EB",
    role: "Frontend Developer & UI Designer",
    description:
      "Platform radio streaming digital dengan desain yang difokuskan pada kenyamanan mendengarkan dan navigasi konten siaran yang cepat.",
    problem:
      "Piradio membutuhkan wajah digital baru yang lebih modern untuk menggantikan tampilan lama yang terasa kaku dan kurang ramah di perangkat mobile.",
    solution:
      "Desain UI dimulai dari Figma dengan pendekatan mobile-first, lalu diimplementasikan di Next.js agar navigasi antar halaman terasa instan tanpa reload.",
    stack: ["nextjs", "typescript", "tailwind", "figma"],
    highlights: [
      "Desain dibangun dari nol di Figma sebelum masuk tahap development",
      "Navigasi antar siaran tanpa reload berkat Next.js App Router",
      "Skor performa mobile yang stabil di atas 90 pada Lighthouse",
    ],
    en: {
      description:
        "A digital radio streaming platform designed around comfortable listening and fast show navigation.",
      problem:
        "Piradio needed a modern digital face to replace an old interface that felt stiff and clumsy on mobile.",
      solution:
        "The UI started in Figma with a mobile-first approach, then was built in Next.js so moving between pages feels instant without reloads.",
      highlights: [
        "Designed from scratch in Figma before development began",
        "No-reload show navigation thanks to the Next.js App Router",
        "Stable mobile Lighthouse performance score above 90",
      ],
    },
  },
  {
    id: 2,
    slug: "ecommerce-qrcode",
    title: "Ecommerce QRCode Based",
    category: "Mobile First With Laravel",
    year: "2025",
    img: "/prjct-toko.webp",
    alt: "QR-code based shop checkout interface",
    accent: "#38BDF8",
    role: "Fullstack Developer",
    description:
      "Sistem belanja berbasis QR code untuk toko fisik, memudahkan pelanggan memindai produk dan langsung menyelesaikan pembayaran dari ponsel.",
    problem:
      "Pemilik toko butuh cara agar pelanggan bisa berbelanja mandiri tanpa antre di kasir, terutama saat jam ramai.",
    solution:
      "Dibangun dengan Laravel sebagai backend dan tampilan mobile-first, setiap rak produk memiliki QR unik yang membuka katalog dan keranjang belanja instan.",
    stack: ["laravel", "php", "mysql", "tailwind"],
    highlights: [
      "Setiap produk punya QR unik yang terhubung ke katalog real-time",
      "Alur checkout dirancang selesai dalam kurang dari 3 langkah",
      "Dashboard admin untuk kelola stok dan riwayat transaksi",
    ],
    en: {
      description:
        "A QR-code shopping system for physical stores, letting customers scan a product and finish checkout from their phone.",
      problem:
        "Store owners needed a way for customers to shop independently without queueing at the register during busy hours.",
      solution:
        "Built with Laravel as the backend and a mobile-first interface; every shelf has a unique QR that opens the catalogue and cart instantly.",
      highlights: [
        "Each product has a unique QR linked to a real-time catalogue",
        "Checkout flow designed to finish in fewer than three steps",
        "Admin dashboard for managing stock and transaction history",
      ],
    },
  },
  {
    id: 3,
    slug: "dospem-web",
    title: "DOSPEM Web",
    category: "Laravel",
    year: "2026",
    img: "/lpkia.webp",
    alt: "DOSPEM academic supervision dashboard",
    accent: "#FACC15",
    role: "Backend & Frontend Developer",
    description:
      "Sistem manajemen bimbingan dosen pembimbing (DOSPEM) untuk kampus, mempermudah pelacakan progres mahasiswa dan jadwal konsultasi.",
    problem:
      "Proses bimbingan skripsi masih dicatat manual, membuat dosen dan mahasiswa kesulitan melacak progres dan jadwal temu.",
    solution:
      "Laravel digunakan untuk membangun sistem terpusat berisi log bimbingan, status revisi, dan notifikasi jadwal, dapat diakses dosen maupun mahasiswa.",
    stack: ["laravel", "php", "mysql"],
    highlights: [
      "Log bimbingan tersimpan otomatis dan bisa ditelusuri kapan saja",
      "Role terpisah untuk dosen, mahasiswa, dan admin akademik",
      "Notifikasi status revisi mempercepat komunikasi kedua pihak",
    ],
    en: {
      description:
        "A supervision management system for universities, making student progress and consultation schedules easier to track.",
      problem:
        "Thesis supervision was recorded by hand, so lecturers and students struggled to follow progress and meeting schedules.",
      solution:
        "Laravel powers a central system with supervision logs, revision status, and schedule notifications for both lecturers and students.",
      highlights: [
        "Supervision logs are stored automatically and can be reviewed anytime",
        "Separate roles for lecturers, students, and academic admins",
        "Revision notifications speed up communication on both sides",
      ],
    },
  },
  {
    id: 4,
    slug: "forum-osis-banjar-idaman",
    title: "Forum OSIS Banjar Idaman",
    category: "NextJS with TypeScript",
    year: "2026",
    img: "/prjct6.webp",
    alt: "Forum OSIS community discussion interface",
    accent: "#1D4ED8",
    role: "Frontend Developer",
    description:
      "Forum digital untuk komunikasi antar pengurus OSIS se-Kota Banjar, tempat berbagi program kerja dan dokumentasi kegiatan.",
    problem:
      "Koordinasi antar OSIS tersebar di banyak grup chat terpisah sehingga informasi program kerja mudah tenggelam.",
    solution:
      "Forum dibangun dengan Next.js dan TypeScript agar tipe data thread dan komentar konsisten, dengan struktur kategori per sekolah dan program kerja.",
    stack: ["nextjs", "typescript", "tailwind"],
    highlights: [
      "Struktur thread per sekolah memudahkan pelacakan diskusi",
      "Type-safe end-to-end berkat TypeScript di seluruh komponen",
      "Tampilan ringan agar tetap cepat diakses lewat data mobile",
    ],
    en: {
      description:
        "A digital forum for student council members across Banjar, a shared space for work programmes and activity documentation.",
      problem:
        "Coordination was scattered across separate chat groups, so programme information easily sank out of sight.",
      solution:
        "The forum is built with Next.js and TypeScript to keep thread and comment data consistent, with categories per school and programme.",
      highlights: [
        "Threads organised per school make discussions easy to follow",
        "End-to-end type safety thanks to TypeScript across components",
        "Lightweight layout that stays fast on mobile data",
      ],
    },
  },
  {
    id: 5,
    slug: "ecommerce-mobile-first",
    title: "Ecommerce Mobile First",
    category: "Laravel",
    year: "2025",
    img: "/prjct.webp",
    alt: "Mobile-first ecommerce product catalogue",
    accent: "#EAB308",
    role: "Fullstack Developer",
    description:
      "Toko online dengan tampilan yang dirancang khusus untuk pengalaman belanja lewat ponsel, dari katalog hingga pembayaran.",
    problem:
      "Mayoritas pengunjung toko berbelanja lewat HP, namun tampilan lama masih meniru layout desktop yang membuat scroll terasa berat.",
    solution:
      "Seluruh alur, dari grid produk, filter, hingga checkout, dirancang ulang dengan pendekatan mobile-first di atas Laravel.",
    stack: ["laravel", "php", "mysql", "tailwind"],
    highlights: [
      "Grid produk dioptimalkan untuk thumb-scroll satu tangan",
      "Filter kategori sticky agar pencarian lebih cepat",
      "Waktu muat halaman katalog ditekan lewat lazy-loading gambar",
    ],
    en: {
      description:
        "An online store designed specifically for shopping on a phone, from catalogue to payment.",
      problem:
        "Most visitors shopped on their phones, but the old interface still mimicked a desktop layout that made scrolling feel heavy.",
      solution:
        "The whole flow — product grid, filters, and checkout — was redesigned mobile-first on top of Laravel.",
      highlights: [
        "Product grid optimised for one-handed thumb scrolling",
        "Sticky category filters make browsing faster",
        "Catalogue load time reduced with lazy-loaded images",
      ],
    },
  },
  {
    id: 6,
    slug: "saas-mini",
    title: "Saas Mini",
    category: "Next With Laravel API",
    year: "2025",
    img: "/saas.webp",
    alt: "Saas Mini dashboard interface",
    accent: "#0B1B2B",
    role: "Fullstack Developer",
    description:
      "Aplikasi SaaS skala kecil dengan frontend Next.js yang mengonsumsi API dari Laravel, cocok untuk tim kecil yang butuh dashboard ringan.",
    problem:
      "Dibutuhkan dashboard internal yang cepat dibangun namun tetap bisa berkembang jadi produk multi-tenant di kemudian hari.",
    solution:
      "Next.js dipakai sebagai layer frontend yang berkomunikasi dengan REST API Laravel, dipisah agar frontend dan backend bisa berkembang independen.",
    stack: ["nextjs", "typescript", "laravel", "tailwind"],
    highlights: [
      "Arsitektur terpisah frontend-backend memudahkan scaling ke depan",
      "Autentikasi berbasis token antara Next.js dan Laravel API",
      "Dashboard ringan dengan pola loading skeleton di tiap widget",
    ],
    en: {
      description:
        "A small SaaS application with a Next.js frontend consuming a Laravel API, built for small teams that need a light dashboard.",
      problem:
        "The team needed an internal dashboard that could be built quickly but still grow into a multi-tenant product later.",
      solution:
        "Next.js acts as the frontend layer talking to a Laravel REST API, kept separate so both sides can evolve independently.",
      highlights: [
        "Separate frontend and backend make future scaling easier",
        "Token-based authentication between Next.js and the Laravel API",
        "Light dashboard with loading skeletons on every widget",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}

export function getProjectYears(): string[] {
  return Array.from(new Set(projects.map((p) => p.year))).sort((a, b) =>
    b.localeCompare(a),
  );
}
