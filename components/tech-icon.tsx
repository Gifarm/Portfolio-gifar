import type { IconType } from "react-icons";
import {
  SiFigma,
  SiFramer,
  SiGit,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiObsstudio,
  SiPhp,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaNode } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";

const TECH_ICONS: Record<string, { Icon: IconType; color: string }> = {
  nextjs: { Icon: SiNextdotjs, color: "#0a0a0a" },
  typescript: { Icon: SiTypescript, color: "#3178c6" },
  tailwind: { Icon: SiTailwindcss, color: "#0ea5b7" },
  laravel: { Icon: SiLaravel, color: "#ff2d20" },
  php: { Icon: SiPhp, color: "#777bb4" },
  mysql: { Icon: SiMysql, color: "#4479a1" },
  figma: { Icon: SiFigma, color: "#f24e1e" },
  react: { Icon: SiReact, color: "#087ea4" },
  git: { Icon: SiGit, color: "#f05032" },
  javascript: { Icon: SiJavascript, color: "#c79a00" },
  prisma: { Icon: SiPrisma, color: "#2d3748" },
  nodejs: { Icon: FaNode, color: "#4f9a3f" },
  postgresql: { Icon: BiLogoPostgresql, color: "#336791" },
  framer: { Icon: SiFramer, color: "#0055ff" },
  obs: { Icon: SiObsstudio, color: "#302e2c" },
};

/** A tiny brand mark for the toolbox — colour only, no chip backgrounds. */
export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  if (name === "canva") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/icons/canva.jpeg"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className="shrink-0 rounded-[3px] object-contain"
      />
    );
  }

  const entry = TECH_ICONS[name];
  if (!entry) return null;

  const Icon = entry.Icon;

  return (
    <Icon
      size={size}
      style={{ color: entry.color }}
      className="shrink-0"
      aria-hidden="true"
    />
  );
}
