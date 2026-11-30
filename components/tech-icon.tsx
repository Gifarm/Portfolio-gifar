import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiFigma,
  SiReact,
  SiGit,
  SiPrisma,
  SiJavascript,
  SiFramer,
  SiObsstudio,
  SiGooglegemini,
} from "react-icons/si";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa6";
import { FaNode } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";
import type { IconType } from "react-icons";
import type { SocialKey } from "@/lib/site";

/** One place to add a new stack logo, reused across the site. */
export const TECH_ICONS: Record<
  string,
  { icon: IconType; label: string; color: string }
> = {
  nextjs: { icon: SiNextdotjs, label: "Next.js", color: "#0B1B2B" },
  typescript: { icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  tailwind: { icon: SiTailwindcss, label: "Tailwind CSS", color: "#2E9BB5" },
  laravel: { icon: SiLaravel, label: "Laravel", color: "#FF2D20" },
  php: { icon: SiPhp, label: "PHP", color: "#777BB4" },
  mysql: { icon: SiMysql, label: "MySQL", color: "#4479A1" },
  figma: { icon: SiFigma, label: "Figma", color: "#F24E1E" },
  react: { icon: SiReact, label: "React", color: "#0B8FA8" },
  git: { icon: SiGit, label: "Git", color: "#F05032" },
  javascript: { icon: SiJavascript, label: "JavaScript", color: "#C79A00" },
  prisma: { icon: SiPrisma, label: "Prisma", color: "#2D3748" },
  nodejs: { icon: FaNode, label: "Node.js", color: "#3C873A" },
  postgresql: { icon: BiLogoPostgresql, label: "PostgreSQL", color: "#336791" },
  framer: { icon: SiFramer, label: "Framer", color: "#0055FF" },
  obs: { icon: SiObsstudio, label: "OBS Studio", color: "#302E2C" },
  gemini: { icon: SiGooglegemini, label: "Google Gemini", color: "#6B5ACD" },
  canva: { icon: SiFigma, label: "Canva", color: "#00C4CC" },
};

export const SOCIAL_ICONS: Record<SocialKey, IconType> = {
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  github: FaGithub,
};

export function TechIcon({
  name,
  size = 20,
  showLabel = false,
  className = "",
}: {
  name: string;
  size?: number;
  showLabel?: boolean;
  className?: string;
}) {
  if (name === "canva") {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/canva.jpeg"
          alt="Canva"
          width={size}
          height={size}
          className="rounded-[3px] object-contain"
        />
        {showLabel && (
          <span className="text-xs font-bold uppercase tracking-widest text-ink-soft">
            Canva
          </span>
        )}
      </span>
    );
  }

  const entry = TECH_ICONS[name];
  if (!entry) return null;
  const Icon = entry.icon;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Icon size={size} style={{ color: entry.color }} aria-hidden="true" />
      {showLabel && (
        <span className="text-xs font-bold uppercase tracking-widest text-ink-soft">
          {entry.label}
        </span>
      )}
    </span>
  );
}

export function techLabel(name: string): string {
  return TECH_ICONS[name]?.label ?? name;
}
