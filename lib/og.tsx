import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ogSize } from "./og-pages";

// Shared renderer for every page's Open Graph / Twitter image, generated at build time.

const asset = (p: string) => readFile(path.join(process.cwd(), p));

const strataSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
<path fill="#d48a28" d="M0 26C180 12 390 52 600 48C810 44 1010 10 1200 20V120H0Z"/>
<path fill="#c75b17" d="M0 58C210 44 420 82 600 78C780 74 990 46 1200 52V120H0Z"/>
<path fill="#a44616" d="M0 90C220 80 430 108 600 106C770 104 980 84 1200 88V120H0Z"/>
</svg>`;

export async function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  const [gloock, inter, mono, lockup] = await Promise.all([
    asset("assets/fonts/Gloock-Regular.ttf"),
    asset("assets/fonts/Inter-Medium.ttf"),
    asset("assets/fonts/IBMPlexMono-Medium.ttf"),
    asset("brand/logo_lockup_transparent.png"),
  ]);
  const lockupSrc = `data:image/png;base64,${lockup.toString("base64")}`;
  const strataSrc = `data:image/svg+xml;base64,${Buffer.from(strataSvg).toString("base64")}`;
  const titleSize = title.length > 70 ? 58 : title.length > 44 ? 66 : 76;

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
            <div style={{ fontFamily: "Plex Mono", fontSize: 20, letterSpacing: 2, color: "#6b5544", textTransform: "uppercase" }}>
              ymirlabs.tech
            </div>
          </div>
          <div
            style={{
              marginTop: 70,
              fontFamily: "Plex Mono",
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#a44616",
            }}
          >
            {eyebrow}
          </div>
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
        <img src={strataSrc} width={1200} height={110} alt="" style={{ position: "absolute", left: 0, bottom: 0 }} />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Gloock", data: gloock, weight: 400, style: "normal" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
        { name: "Plex Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
