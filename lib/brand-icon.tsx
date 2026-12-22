import { ImageResponse } from "next/og";

const COLOURS: Record<string, string> = {
  p: "#fbfbf6",
  s: "#f2a63b",
  t: "#3a9c8c",
  k: "#1c1013",
};
// The mosaic eye, small enough to read as an icon.
const EYE = ["..sss..", ".ptttp.", "pptktpp", ".ptttp.", "..sss.."];

/** The site's icon at any size: an eye in seven tiles by five on garnet. */
export function brandIcon(size: { width: number; height: number }) {
  const tile = size.width / 8;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#8e1f3c",
      }}
    >
      {EYE.map((row, y) => (
        <div key={`${y}-${row}`} style={{ display: "flex" }}>
          {[...row].map((code, x) => (
            <div
              key={`${x}-${code}`}
              style={{
                width: tile * 0.88,
                height: tile * 0.88,
                margin: tile * 0.06,
                background: COLOURS[code] ?? "transparent",
              }}
            />
          ))}
        </div>
      ))}
    </div>,
    size,
  );
}
