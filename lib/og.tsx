import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ogSize } from "./og-pages";

// Shared renderer for every page's Open Graph / Twitter image, generated at build time.

const asset = (p: string) => readFile(path.join(process.cwd(), p));

export async function renderOg({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  const [gloock, inter, lockup] = await Promise.all([
    asset("assets/fonts/Gloock-Regular.ttf"),
    asset("assets/fonts/Inter-Medium.ttf"),
    asset("brand/logo_lockup_transparent.png"),
  ]);
  const lockupSrc = `data:image/png;base64,${lockup.toString("base64")}`;
  const titleSize = title.length > 70 ? 58 : title.length > 44 ? 68 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#fef9ec",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 80px 0", flexGrow: 1 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src={lockupSrc} width={274} height={57} alt="" />
            <div style={{ fontFamily: "Inter", fontSize: 22, color: "#6b5544" }}>ymirlabs.tech</div>
          </div>
          <div style={{ marginTop: 90, fontFamily: "Inter", fontSize: 24, color: "#a44616" }}>{label === title ? "Ymir Labs" : label}</div>
          <div
            style={{
              marginTop: 20,
              fontFamily: "Gloock",
              fontSize: titleSize,
              lineHeight: 1.06,
              letterSpacing: -1.5,
              color: "#55270e",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ marginTop: 26, fontFamily: "Inter", fontSize: 27, lineHeight: 1.4, color: "#6b5544", maxWidth: 940 }}>{subtitle}</div>
          ) : null}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Gloock", data: gloock, weight: 400, style: "normal" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
      ],
    },
  );
}
