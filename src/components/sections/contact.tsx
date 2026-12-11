import { Mail, MessageCircle, type LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siGithub } from "simple-icons";
import { QuoteForm } from "@/components/contact/quote-form";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact, whatsappUrl } from "@/data/profile";
import { SECTION_IDS } from "@/lib/sections";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d={siGithub.path} />
    </svg>
  );
}

/** LinkedIn ya no está en Simple Icons; se usa una marca genérica de texto. */
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <span aria-hidden className={className}>
      <span className="flex size-full items-center justify-center rounded-[3px] bg-current">
        <span className="text-[0.6rem] leading-none font-bold text-graphite">in</span>
      </span>
    </span>
  );
}

interface Channel {
  id: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
  icon: LucideIcon | typeof GithubIcon;
}

export async function Contact() {
  const t = await getTranslations("Contact");

  // Solo se muestran los canales con dato real (GitHub y LinkedIn aparecen cuando existan).
  const channels: Channel[] = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: contact.phoneDisplay,
      href: whatsappUrl(t("whatsappGreeting")),
      external: true,
      icon: MessageCircle,
    },
    {
      id: "email",
      label: t("emailLabel"),
      value: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
      icon: Mail,
    },
  ];
  if (contact.github)
    channels.push({
      id: "github",
      label: "GitHub",
      value: contact.github.replace(/^https?:\/\/(www\.)?/, ""),
      href: contact.github,
      external: true,
      icon: GithubIcon,
    });
  if (contact.linkedin)
    channels.push({
      id: "linkedin",
      label: "LinkedIn",
      value: contact.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      href: contact.linkedin,
      external: true,
      icon: LinkedinIcon,
    });

  return (
    <section
      id={SECTION_IDS.contact}
      aria-labelledby="contact-title"
      className="section-y relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-electric/10 blur-3xl"
      />
      <div className="container-site relative grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />

          <ul className="mt-8 space-y-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-card border border-line bg-surface p-4 transition-colors duration-200 hover:border-cyan/50"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-control border border-cyan/25 bg-cyan/10 text-cyan">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-blue">{channel.label}</span>
                      <span className="block truncate font-medium text-frost group-hover:text-cyan">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <p className="mt-6 text-sm text-slate-blue">{t("location")}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <QuoteForm whatsappNumber={contact.whatsapp} email={contact.email} />
        </Reveal>
      </div>
    </section>
  );
}
