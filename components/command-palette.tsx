"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Home,
  Languages,
  Mail,
  Search,
  UserRound,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { SOCIAL_ICONS } from "@/components/tech-icon";
import { projects } from "@/lib/projects";
import { site, type SectionId } from "@/lib/site";

type GroupKey = "sections" | "projects" | "socials" | "actions";

interface PaletteItem {
  id: string;
  label: string;
  hint?: string;
  group: GroupKey;
  icon: ReactNode;
  keepOpen?: boolean;
  run: () => void;
}

export default function CommandPalette() {
  const { t, toggle, lang } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  const goToSection = useCallback(
    (id: SectionId) => {
      if (pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${id}`);
      }
    },
    [pathname, router],
  );

  const items = useMemo<PaletteItem[]>(() => {
    const sectionItems: PaletteItem[] = [
      { id: "home", label: t.nav.home, group: "sections", icon: <Home size={16} />, run: () => goToSection("home") },
      { id: "about", label: t.nav.about, group: "sections", icon: <UserRound size={16} />, run: () => goToSection("about") },
      { id: "skills", label: t.nav.skills, group: "sections", icon: <Code2 size={16} />, run: () => goToSection("skills") },
      { id: "work", label: t.nav.work, group: "sections", icon: <Briefcase size={16} />, run: () => goToSection("work") },
      { id: "activity", label: t.nav.activity, group: "sections", icon: <Activity size={16} />, run: () => goToSection("activity") },
      { id: "contact", label: t.nav.contact, group: "sections", icon: <Mail size={16} />, run: () => goToSection("contact") },
    ];

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      hint: project.category,
      group: "projects",
      icon: <ArrowUpRight size={16} />,
      run: () => router.push(`/work/${project.slug}`),
    }));

    const socialItems: PaletteItem[] = site.socials.map((social) => {
      const Icon = SOCIAL_ICONS[social.key];
      return {
        id: `social-${social.key}`,
        label: social.label,
        hint: social.handle,
        group: "socials",
        icon: <Icon size={16} aria-hidden="true" />,
        run: () => window.open(social.href, "_blank", "noopener,noreferrer"),
      };
    });

    const actionItems: PaletteItem[] = [
      {
        id: "copy-email",
        label: copied ? t.palette.copied : t.palette.copyEmail,
        hint: site.email,
        group: "actions",
        icon: copied ? <Check size={16} /> : <Copy size={16} />,
        keepOpen: true,
        run: () => {
          void navigator.clipboard?.writeText(site.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        },
      },
      {
        id: "switch-language",
        label: t.palette.switchLanguage,
        hint: lang === "en" ? "English → Bahasa" : "Bahasa → English",
        group: "actions",
        icon: <Languages size={16} />,
        keepOpen: true,
        run: toggle,
      },
    ];

    return [...sectionItems, ...projectItems, ...socialItems, ...actionItems];
  }, [copied, goToSection, lang, router, t, toggle]);

  const groupLabels = useMemo<Record<GroupKey, string>>(
    () => ({
      sections: t.palette.sections,
      projects: t.palette.projects,
      socials: t.palette.socials,
      actions: t.palette.actions,
    }),
    [t],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint ?? ""} ${groupLabels[item.group]}`
        .toLowerCase()
        .includes(needle),
    );
  }, [items, query, groupLabels]);

  useEffect(() => {
    const show = () => {
      setQuery("");
      setSelected(0);
      setOpen(true);
    };
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) setOpen(false);
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", show);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    selectedRef.current?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const run = (item: PaletteItem) => {
    item.run();
    if (!item.keepOpen) close();
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((index) => (filtered.length ? (index + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((index) =>
        filtered.length ? (index - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = filtered[selected];
      if (item) run(item);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  };

  const groups: GroupKey[] = ["sections", "projects", "socials", "actions"];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-ink/35 px-4 pt-[10vh] backdrop-blur-sm sm:pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="palette-title"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-white p-0 shadow-[0_40px_100px_-24px_rgba(11,27,43,0.45)]"
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="palette-title" className="sr-only">
              {t.palette.title}
            </h2>

            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search size={18} className="shrink-0 text-ink-soft" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelected(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder={t.palette.placeholder}
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={
                  filtered.length ? `palette-item-${filtered[selected]?.id}` : undefined
                }
                aria-autocomplete="list"
                className="w-full bg-transparent text-base font-medium text-ink outline-none placeholder:text-ink-faint"
              />
              <kbd className="hidden shrink-0 rounded-md border border-line bg-paper px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-faint sm:block">
                esc
              </kbd>
            </div>

            <div
              id="palette-list"
              role="listbox"
              aria-label={t.palette.title}
              className="max-h-[52vh] overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-ink-soft">
                  {t.palette.noResults}
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-1">
                      <p className="px-3 pb-1 pt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                        {groupLabels[group]}
                      </p>
                      {groupItems.map((item) => {
                        const index = filtered.indexOf(item);
                        const isSelected = index === selected;
                        return (
                          <button
                            key={item.id}
                            id={`palette-item-${item.id}`}
                            ref={isSelected ? selectedRef : undefined}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setSelected(index)}
                            onClick={() => run(item)}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              isSelected
                                ? "bg-brand text-white"
                                : "text-ink hover:bg-paper"
                            }`}
                          >
                            <span
                              className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${
                                isSelected
                                  ? "border-white/30 bg-white/10"
                                  : "border-line bg-paper"
                              }`}
                            >
                              {item.icon}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-bold">
                                {item.label}
                              </span>
                              {item.hint && (
                                <span
                                  className={`block truncate text-[11px] ${
                                    isSelected ? "text-white/70" : "text-ink-faint"
                                  }`}
                                >
                                  {item.hint}
                                </span>
                              )}
                            </span>
                            {isSelected && (
                              <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-line bg-paper px-4 py-2.5 text-[11px] text-ink-faint">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-line bg-white px-1 py-0.5 font-mono text-[10px]">↑</kbd>
                <kbd className="rounded border border-line bg-white px-1 py-0.5 font-mono text-[10px]">↓</kbd>
                {t.palette.navigate}
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-line bg-white px-1 py-0.5 font-mono text-[10px]">↵</kbd>
                {t.palette.open}
              </span>
              <span className="ml-auto hidden text-[10px] font-medium sm:block">
                {lang === "en" ? "jump anywhere" : "lompat ke mana saja"}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
