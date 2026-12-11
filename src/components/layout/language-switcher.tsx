"use client";

import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** Selector ES / EN que conserva la página actual (y la sección, si hay ancla). */
export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("Nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: AppLocale) {
    if (next === locale) return;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    startTransition(() => {
      router.replace(
        // pathname y params pertenecen a la ruta actual, así que son compatibles
        // @ts-expect-error -- next-intl no puede inferir la combinación en tiempo de compilación
        { pathname, params, hash: hash ? hash.slice(1) : undefined },
        { locale: next, scroll: false },
      );
    });
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn(
        "inline-flex h-9 items-center rounded-control border border-line bg-surface p-0.5 text-xs font-semibold",
        isPending && "opacity-70",
        className,
      )}
    >
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            onClick={() => switchTo(l)}
            aria-pressed={active}
            className={cn(
              "h-full rounded-[0.5rem] px-2.5 uppercase transition-colors duration-200",
              active ? "bg-surface-raised text-frost" : "text-slate-blue hover:text-frost",
            )}
          >
            {l}
            <span className="sr-only"> ({l === "es" ? "Español" : "English"})</span>
          </button>
        );
      })}
    </div>
  );
}
