import { GLASS, SAFFRON, TEAL, WINE } from "./tiles";

/** The mosaic's zigzag border as a strip, for the quiet reading pages. */
export function MosaicBand() {
  const tiles = Array.from({ length: 40 }, (_, i) => {
    const x = i % 8;
    const y = Math.floor(i / 8);
    const zigzag = Math.abs(x - 4);
    const code = y === zigzag || y === zigzag - 1 ? SAFFRON : y === 0 || y === 4 ? WINE : TEAL;
    // biome-ignore lint/suspicious/noArrayIndexKey: a fixed pattern
    return <rect key={i} x={x + 0.06} y={y + 0.06} width={0.88} height={0.88} fill={GLASS[code]} />;
  });
  return (
    <svg className="block h-[60px] w-full" aria-hidden="true">
      <defs>
        <pattern
          id="mosaic-band"
          width="8"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(12)"
        >
          {tiles}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mosaic-band)" />
    </svg>
  );
}
