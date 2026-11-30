export const site = {
  name: "Muhammad Gifar",
  shortName: "Gifar",
  initials: "MG",
  role: "Frontend Developer & UI/UX Designer",
  email: "fargifar2007@gmail.com",
  location: "Banjar, West Java, Indonesia",
  locationShort: "Banjar, ID",
  githubUsername: "Gifarm",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  socials: [
    {
      key: "github" as const,
      label: "GitHub",
      handle: "@Gifarm",
      href: "https://github.com/Gifarm",
    },
    {
      key: "linkedin" as const,
      label: "LinkedIn",
      handle: "Muhammad Gifar",
      href: "https://www.linkedin.com/in/muhammad-gifar-92241a381/",
    },
    {
      key: "instagram" as const,
      label: "Instagram",
      handle: "@gifarrrrrrr._",
      href: "https://www.instagram.com/gifarrrrrrr._",
    },
  ],
} as const;

export type SocialKey = (typeof site.socials)[number]["key"];

export const sectionIds = [
  "home",
  "about",
  "skills",
  "work",
  "activity",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];
