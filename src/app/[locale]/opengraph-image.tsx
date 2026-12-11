import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

/** Imagen para compartir en redes y WhatsApp (1200×630). */
export const alt = "Alejandro Sierra — Desarrollador de Software Full Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "OpenGraph" });
  const logo = await readFile(join(process.cwd(), "public/images/brand/logo-light.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #10151F 0%, #171F2D 60%, #10151F 100%)",
          color: "#F8FAFC",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={362} height={66} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#06B6D4", letterSpacing: 4, textTransform: "uppercase" }}>
            {t("eyebrow")}
          </div>
          <div style={{ marginTop: 20, fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 960 }}>
            {t("title")}
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#94A3B8", maxWidth: 900 }}>
            {t("subtitle")}
          </div>
        </div>
        <div style={{ display: "flex", height: 6, width: 160, background: "#2563EB" }} />
      </div>
    ),
    size,
  );
}
