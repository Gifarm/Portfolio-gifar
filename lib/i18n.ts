export type Lang = "en" | "id";

const en = {
  nav: {
    work: "Work",
    about: "About",
    contact: "Contact",
    language: "Switch language",
  },
  hero: {
    role: "Frontend developer & interface designer",
    headline: "I build interfaces that feel simple, fast, and considered.",
    intro:
      "Frontend developer and UI/UX designer based in Banjar, West Java. I turn rough ideas into clean digital products with Next.js, Laravel, and an attention to detail.",
    available: "Available for select projects",
    location: "Banjar, West Java, ID",
  },
  work: {
    label: "Selected work",
    moreOnGithub: "More on GitHub",
  },
  about: {
    label: "About",
    p1: "I started with code in 2023 and fell for interface design a year later. That mix still shapes how I work: sketch the flow, question every click, then build it cleanly in Next.js or Laravel.",
    p2: "Most of my work is for small teams and real users — school forums, campus tools, local stores. It taught me to keep things simple, fast, and kind to the person on the other side of the screen.",
    facts: [
      { label: "Based in", value: "Banjar, West Java" },
      { label: "Focus", value: "Frontend & interface design" },
      { label: "Response", value: "Usually within 24 hours" },
      { label: "Currently", value: "Building calm, useful web experiences" },
    ],
    toolboxLabel: "Toolbox",
    groups: [
      {
        label: "Frontend",
        techs: ["react", "nextjs", "typescript", "tailwind", "javascript", "git"],
      },
      {
        label: "Backend",
        techs: ["laravel", "php", "mysql", "postgresql", "nodejs", "prisma"],
      },
      { label: "Design", techs: ["figma", "framer", "canva", "obs"] },
    ],
    note: "Always learning — currently going deeper into motion and design systems.",
  },
  activity: {
    label: "Activity",
    description:
      "A year of commits, small fixes, and side projects, pulled straight from GitHub.",
    profile: "github.com/Gifarm",
    loading: "Loading contributions…",
    error: "Could not load GitHub activity right now.",
    totalCount: "{{count}} contributions in {{year}}",
    less: "Less",
    more: "More",
  },
  contact: {
    label: "Contact",
    title: "Let’s make something worth remembering.",
    lead: "Have a project, a half-formed idea, or just want to compare notes? My inbox is open.",
    copy: "Copy email",
    copied: "Copied",
    locationLabel: "Location",
    locationValue: "Banjar, West Java, ID",
    responseLabel: "Response",
    responseValue: "Within 24 hours",
    availabilityLabel: "Availability",
    availabilityValue: "Freelance & collaborations",
  },
  footer: {
    copyright: "© 2026 Muhammad Gifar",
    builtWith: "Next.js · Tailwind CSS",
    backToTop: "Back to top",
  },
  caseStudy: {
    back: "All work",
    role: "Role",
    year: "Year",
    stack: "Stack",
    status: "Status",
    statusValue: "Shipped",
    context: "Context",
    approach: "Approach",
    outcome: "Outcome",
    nextProject: "Next project",
    visit: "Visit live site",
    notFoundTitle: "This page doesn’t exist.",
    notFoundText:
      "The link may be old, or the page may have moved. The work is still one click away.",
  },
  sticker: {
    label: "GIFAR sticker",
    hint: "Drag me",
    aria: "GIFAR sticker. Drag or use the arrow keys to move it. Double-click or press Home to put it back.",
  },
  common: {
    skipToContent: "Skip to main content",
    email: "Email",
  },
};

export type Dictionary = typeof en;

const id: Dictionary = {
  nav: {
    work: "Karya",
    about: "Tentang",
    contact: "Kontak",
    language: "Ganti bahasa",
  },
  hero: {
    role: "Frontend developer & desainer antarmuka",
    headline: "Saya membangun antarmuka yang terasa sederhana, cepat, dan dipikirkan.",
    intro:
      "Frontend developer dan desainer UI/UX yang berbasis di Banjar, Jawa Barat. Saya mengubah ide mentah menjadi produk digital yang rapi dengan Next.js, Laravel, dan perhatian pada detail.",
    available: "Terbuka untuk proyek pilihan",
    location: "Banjar, Jawa Barat, ID",
  },
  work: {
    label: "Karya pilihan",
    moreOnGithub: "Lainnya di GitHub",
  },
  about: {
    label: "Tentang",
    p1: "Saya mulai menulis kode pada 2023 dan jatuh cinta pada desain antarmuka setahun setelahnya. Campuran itu masih membentuk cara saya bekerja: sketsa alurnya dulu, pertanyakan setiap klik, lalu bangun rapi di Next.js atau Laravel.",
    p2: "Sebagian besar karya saya untuk tim kecil dan pengguna nyata — forum sekolah, alat kampus, toko lokal. Dari situ saya belajar menjaga semuanya sederhana, cepat, dan ramah bagi orang di ujung layar.",
    facts: [
      { label: "Berbasis di", value: "Banjar, Jawa Barat" },
      { label: "Fokus", value: "Frontend & desain antarmuka" },
      { label: "Respon", value: "Biasanya dalam 24 jam" },
      { label: "Sekarang", value: "Membangun pengalaman web yang tenang dan berguna" },
    ],
    toolboxLabel: "Perangkat",
    groups: [
      {
        label: "Frontend",
        techs: ["react", "nextjs", "typescript", "tailwind", "javascript", "git"],
      },
      {
        label: "Backend",
        techs: ["laravel", "php", "mysql", "postgresql", "nodejs", "prisma"],
      },
      { label: "Desain", techs: ["figma", "framer", "canva", "obs"] },
    ],
    note: "Terus belajar — sekarang memperdalam motion dan design system.",
  },
  activity: {
    label: "Aktivitas",
    description:
      "Setahun commit, perbaikan kecil, dan proyek sampingan, langsung dari GitHub.",
    profile: "github.com/Gifarm",
    loading: "Memuat kontribusi…",
    error: "Tidak bisa memuat aktivitas GitHub sekarang.",
    totalCount: "{{count}} kontribusi pada {{year}}",
    less: "Sedikit",
    more: "Banyak",
  },
  contact: {
    label: "Kontak",
    title: "Mari bikin sesuatu yang layak diingat.",
    lead: "Punya proyek, ide setengah jadi, atau sekadar ingin bertukar pikiran? Kotak masuk saya terbuka.",
    copy: "Salin email",
    copied: "Tersalin",
    locationLabel: "Lokasi",
    locationValue: "Banjar, Jawa Barat, ID",
    responseLabel: "Respon",
    responseValue: "Dalam 24 jam",
    availabilityLabel: "Ketersediaan",
    availabilityValue: "Freelance & kolaborasi",
  },
  footer: {
    copyright: "© 2026 Muhammad Gifar",
    builtWith: "Next.js · Tailwind CSS",
    backToTop: "Kembali ke atas",
  },
  caseStudy: {
    back: "Semua karya",
    role: "Peran",
    year: "Tahun",
    stack: "Teknologi",
    status: "Status",
    statusValue: "Selesai",
    context: "Konteks",
    approach: "Pendekatan",
    outcome: "Hasil",
    nextProject: "Proyek berikutnya",
    visit: "Kunjungi situs",
    notFoundTitle: "Halaman ini tidak ada.",
    notFoundText:
      "Tautannya mungkin sudah lama, atau halamannya sudah dipindahkan. Karya tetap satu klik dari sini.",
  },
  sticker: {
    label: "Stiker GIFAR",
    hint: "Geser aku",
    aria: "Stiker GIFAR. Geser atau gunakan tombol panah untuk memindahkan. Klik dua kali atau tekan Home untuk mengembalikannya.",
  },
  common: {
    skipToContent: "Lewati ke konten utama",
    email: "Email",
  },
};

export const dictionary: Record<Lang, Dictionary> = { en, id };

export function getDictionary(lang: Lang): Dictionary {
  return dictionary[lang];
}
