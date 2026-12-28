/**
 * Brand artwork redrawn from the LinkedIn cover: golden waves and the </> symbol.
 * The waves are mirrored (glow on the right) because the site's text sits on the left.
 * Used by BrandWaves / CodeSymbol, on the site and in the og-image route.
 */
export const wavesViewBox = { width: 900, height: 350 };

/** Brightest first; `opacity` is the strength at the right edge, before the fade. */
export const wavePaths = [
  { d: "M900 42C840 150 740 277 530 277C470 277 420 259 345 259C240 259 150 310 50 350", opacity: 0.9 },
  { d: "M900 130C830 230 730 306 570 312C480 315 430 288 345 288C250 288 190 325 130 350", opacity: 0.45 },
  { d: "M900 185C830 265 760 334 630 338C520 341 450 317 350 317C290 317 250 335 215 350", opacity: 0.4 },
  { d: "M900 235C850 290 800 335 720 350", opacity: 0.45 },
  { d: "M900 283C850 315 810 335 760 350", opacity: 0.8 },
];

/** Area under the main wave, filled with the glow. */
export const glowPath = "M900 42C840 150 740 277 530 277C470 277 420 259 345 259L345 350H900Z";

export const codeSymbolViewBox = { width: 254, height: 174 };
export const codeSymbolPath = "M58 36L6 88L58 140M152 4L86 170M194 36L246 88L194 140";
