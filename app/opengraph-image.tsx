import { GLASS, S, eye, eyeCode } from "@/components/mosaic/tiles";
import { profile } from "@/content/profile";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} · ${profile.role}`;

/** The home page's mosaic eye as an SVG. */
function eyeSvg() {
  const side = S * 0.86;
  const tiles = eye.map((e, i) => {
    const turn = (-e.a * 180) / Math.PI;
    return `<rect x="${-side / 2}" y="${-side / 2}" width="${side}" height="${side}" fill="${GLASS[eyeCode(i)]}" transform="translate(${e.x.toFixed(2)} ${(-e.y).toFixed(2)}) rotate(${turn.toFixed(1)})"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7.8 -4.4 15.6 8.8" width="780" height="440">${tiles.join("")}</svg>`;
}

/** Kufam from Google Fonts. Without it the image falls back to the built-in font. */
async function kufam(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch("https://fonts.googleapis.com/css2?family=Kufam:wght@800");
    // Google serves TrueType, the kind this needs, to clients it doesn't know.
    const url = (await css.text()).match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Colours match --background and --text in app/globals.css.
export default async function OG() {
  const font = await kufam();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 56px 44px",
        background: "#f5e3de",
        color: "#2a1016",
      }}
    >
      {/* biome-ignore lint/a11y/useAltText: drawn into a picture that has its own alt */}
      <img
        width={660}
        height={372}
        src={`data:image/svg+xml;base64,${Buffer.from(eyeSvg()).toString("base64")}`}
      />
      <div style={{ display: "flex", flexDirection: "column", width: "100%", gap: 14 }}>
        <div style={{ fontSize: 64, lineHeight: 1.05, letterSpacing: -1.5 }}>{profile.pitch}</div>
        <div style={{ fontSize: 28 }}>{`${profile.name}, ${profile.role}`}</div>
      </div>
    </div>,
    { ...size, ...(font ? { fonts: [{ name: "Kufam", data: font, weight: 800 }] } : {}) },
  );
}
