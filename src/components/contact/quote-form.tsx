"use client";

import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState, type FormEvent } from "react";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/**
 * Formulario de cotización SIN almacenamiento: no hay backend ni base de datos.
 * Al enviarlo se valida en el navegador y se abre WhatsApp o el correo del visitante con el
 * mensaje ya redactado. Nada se guarda ni se envía a un servidor propio.
 */

export const PROJECT_TYPES = ["landing", "web", "system", "mobile", "automation", "other"] as const;

type Field = "name" | "email" | "type" | "description";
type Errors = Partial<Record<Field, string>>;
type Channel = "whatsapp" | "email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_DESCRIPTION = 20;

interface QuoteFormProps {
  whatsappNumber: string;
  email: string;
}

export function QuoteForm({ whatsappNumber, email }: QuoteFormProps) {
  const t = useTranslations("Contact.form");
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Channel | null>(null);

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const mail = String(data.get("email") ?? "").trim();
    const type = String(data.get("type") ?? "");
    const description = String(data.get("description") ?? "").trim();
    if (name.length < 2) e.name = t("errors.name");
    if (!EMAIL_RE.test(mail)) e.email = t("errors.email");
    if (!type) e.type = t("errors.type");
    if (description.length < MIN_DESCRIPTION)
      e.description = t("errors.description", { min: MIN_DESCRIPTION });
    return e;
  }

  function buildMessage(data: FormData): string {
    const v = (k: string) => String(data.get(k) ?? "").trim();
    const optionalLine = (key: string) => (v(key) ? `${t(`fields.${key}`)}: ${v(key)}` : null);
    const lines: (string | null)[] = [
      t("message.intro"),
      "",
      `${t("fields.name")}: ${v("name")}`,
      `${t("fields.email")}: ${v("email")}`,
      optionalLine("company"),
      `${t("fields.type")}: ${t(`types.${v("type")}`)}`,
      optionalLine("budget"),
      optionalLine("deadline"),
      "",
      `${t("fields.description")}:`,
      v("description"),
    ];
    return lines.filter((l) => l !== null).join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = submitter?.value === "email" ? "email" : "whatsapp";
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);

    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const text = buildMessage(data);
    const url =
      channel === "whatsapp"
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
        : `mailto:${email}?subject=${encodeURIComponent(t("message.subject"))}&body=${encodeURIComponent(text)}`;

    if (channel === "whatsapp") window.open(url, "_blank", "noopener,noreferrer");
    else window.location.href = url;
    setSent(channel);
  }

  if (sent) {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-start justify-center rounded-card border border-cyan/30 bg-cyan/5 p-8"
      >
        <CheckCircle2 aria-hidden className="size-8 text-cyan" />
        <h3 className="mt-4 text-h3 text-frost">{t("success.title")}</h3>
        <p className="mt-2 text-slate-blue">
          {sent === "whatsapp" ? t("success.whatsapp") : t("success.email")}
        </p>
        <button
          type="button"
          onClick={() => setSent(null)}
          className={buttonClasses({ variant: "secondary", className: "mt-6" })}
        >
          {t("success.again")}
        </button>
      </div>
    );
  }

  const fieldClass = (field?: Field) =>
    cn(
      "mt-1.5 w-full rounded-control border bg-graphite px-3.5 py-2.5 text-sm text-frost placeholder:text-slate-blue/60",
      "transition-colors focus:border-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan/30",
      field && errors[field] ? "border-red-400/70" : "border-line-strong",
    );
  const label = "text-sm font-medium text-frost";
  const optional = <span className="font-normal text-slate-blue"> ({t("optional")})</span>;
  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={`${id}-${field}-error`} className="mt-1.5 text-xs text-red-300">
        {errors[field]}
      </p>
    ) : null;
  const describedBy = (field: Field) => (errors[field] ? `${id}-${field}-error` : undefined);

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label={t("title")}
      className="rounded-card border border-line bg-surface p-6 shadow-card sm:p-8"
    >
      <h3 className="text-h3 text-frost">{t("title")}</h3>
      <p className="mt-1 text-sm text-slate-blue">{t("required")}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            {t("fields.name")}
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={fieldClass("name")}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            {t("fields.email")}
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={fieldClass("email")}
          />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor={`${id}-company`} className={label}>
            {t("fields.company")}
            {optional}
          </label>
          <input
            id={`${id}-company`}
            name="company"
            autoComplete="organization"
            className={fieldClass()}
          />
        </div>
        <div>
          <label htmlFor={`${id}-type`} className={label}>
            {t("fields.type")}
          </label>
          <select
            id={`${id}-type`}
            name="type"
            required
            defaultValue=""
            aria-invalid={!!errors.type}
            aria-describedby={describedBy("type")}
            className={fieldClass("type")}
          >
            <option value="" disabled>
              {t("selectType")}
            </option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`types.${type}`)}
              </option>
            ))}
          </select>
          {errorText("type")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-description`} className={label}>
            {t("fields.description")}
          </label>
          <textarea
            id={`${id}-description`}
            name="description"
            rows={5}
            required
            placeholder={t("descriptionPlaceholder")}
            aria-invalid={!!errors.description}
            aria-describedby={describedBy("description")}
            className={cn(fieldClass("description"), "resize-y")}
          />
          {errorText("description")}
        </div>
        <div>
          <label htmlFor={`${id}-budget`} className={label}>
            {t("fields.budget")}
            {optional}
          </label>
          <input
            id={`${id}-budget`}
            name="budget"
            placeholder={t("budgetPlaceholder")}
            className={fieldClass()}
          />
        </div>
        <div>
          <label htmlFor={`${id}-deadline`} className={label}>
            {t("fields.deadline")}
            {optional}
          </label>
          <input
            id={`${id}-deadline`}
            name="deadline"
            placeholder={t("deadlinePlaceholder")}
            className={fieldClass()}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button type="submit" value="whatsapp" className={buttonClasses({ size: "lg" })}>
          <MessageCircle aria-hidden className="size-4" />
          {t("sendWhatsapp")}
        </button>
        <button
          type="submit"
          value="email"
          className={buttonClasses({ variant: "secondary", size: "lg" })}
        >
          <Mail aria-hidden className="size-4" />
          {t("sendEmail")}
        </button>
      </div>
      <p className="mt-4 text-xs text-slate-blue">{t("privacy")}</p>
    </form>
  );
}
