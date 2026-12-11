"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { NAV_ITEMS, SECTION_IDS } from "@/lib/sections";
import { LanguageSwitcher } from "./language-switcher";

export function Navbar() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Las anclas apuntan a la página principal del idioma actual,
  // para que funcionen también desde el detalle de un proyecto.
  const href = (id: string) => `/${locale}#${id}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || open
          ? "border-line bg-graphite/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-control focus:bg-electric focus:px-4 focus:py-2 focus:text-sm"
      >
        {t("skip")}
      </a>

      <div className="container-site flex h-16 items-center justify-between gap-3 xl:h-18">
        <a href={href(SECTION_IDS.home)} className="shrink-0 rounded-sm" aria-label="Alejandro Sierra — Inicio">
          <Logo priority className="h-6 min-[360px]:h-8 xl:h-9" />
        </a>

        <nav aria-label={t("label")} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <a
                  href={href(SECTION_IDS[item])}
                  className="rounded-control px-3 py-2 text-sm text-slate-blue transition-colors duration-200 hover:text-frost"
                >
                  {t(item)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <span className="hidden sm:block">
            <a href={href(SECTION_IDS.contact)} className={buttonClasses({ size: "md" })}>
              {t("quote")}
            </a>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? t("closeMenu") : t("openMenu")}
            className="inline-flex size-10 items-center justify-center rounded-control border border-line text-frost xl:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id={menuId}
            aria-label={t("label")}
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line xl:hidden"
          >
            <ul className="container-site flex flex-col py-4">
              {NAV_ITEMS.map((item) => (
                <li key={item}>
                  <a
                    href={href(SECTION_IDS[item])}
                    onClick={() => setOpen(false)}
                    className="block rounded-control px-2 py-3 text-base text-slate-blue transition-colors hover:bg-surface hover:text-frost"
                  >
                    {t(item)}
                  </a>
                </li>
              ))}
              <li className="mt-3">
                <a
                  href={href(SECTION_IDS.contact)}
                  onClick={() => setOpen(false)}
                  className={buttonClasses({ size: "lg", className: "w-full" })}
                >
                  {t("quote")}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
