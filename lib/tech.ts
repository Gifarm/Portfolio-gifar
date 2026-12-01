const TECH_LABELS: Record<string, string> = {
  nextjs: "Next.js",
  typescript: "TypeScript",
  tailwind: "Tailwind CSS",
  laravel: "Laravel",
  php: "PHP",
  mysql: "MySQL",
  figma: "Figma",
  react: "React",
  git: "Git",
  javascript: "JavaScript",
  prisma: "Prisma",
  nodejs: "Node.js",
  postgresql: "PostgreSQL",
  framer: "Framer",
  obs: "OBS Studio",
  gemini: "Google Gemini",
  canva: "Canva",
};

export function techLabel(name: string): string {
  return TECH_LABELS[name] ?? name;
}
