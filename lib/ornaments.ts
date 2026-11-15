// Cut-out decorative images in /public/ornaments (backgrounds removed, trimmed).
// `inner` = the velvet area inside a frame, as % insets, so content can sit inside it.

export type Inner = { top: number; right: number; bottom: number; left: number };
export type Ornament = { src: string; w: number; h: number; inner?: Inner };

const o = (name: string, w: number, h: number, inner?: Inner): Ornament => ({
  src: `/ornaments/${name}.webp`,
  w,
  h,
  inner,
});

export const ORN = {
  archFloral: o("arch-floral", 1367, 1400),
  archLine: o("arch-line", 342, 404),
  branch: o("branch-leaves", 1195, 1400),
  butterflyBlue: o("butterfly-blue", 1400, 1105),
  butterflyIvory: o("butterfly-ivory", 1400, 1025),
  card: o("card-navy-gold", 1400, 1269, { top: 13.4, right: 7.1, bottom: 8.3, left: 8 }),
  curtain: o("curtain-velvet", 1245, 1400),
  envelope: o("envelope", 1177, 1400),
  envelopeClosed: o("envelope-closed", 702, 510),
  floralBlue: o("floral-blue", 1363, 1400),
  floralIvory: o("floral-ivory", 1400, 1208),
  floralLily: o("floral-lily", 905, 1400),
  frameArch: o("frame-arch", 1029, 1400, { top: 10.7, right: 11, bottom: 7.7, left: 11.2 }),
  frameRect: o("frame-rect", 1241, 1400, { top: 10.6, right: 12, bottom: 11.2, left: 12.3 }),
  frameRound: o("frame-round", 1383, 1400, { top: 9.5, right: 9.2, bottom: 9.7, left: 9.4 }),
  frameVelvet: o("frame-velvet", 747, 755, { top: 5.2, right: 4.7, bottom: 5.2, left: 5.1 }),
  frameScallop: o("frame-scallop", 1014, 1400, { top: 7.5, right: 10.1, bottom: 7.4, left: 10.2 }),
  key: o("key-tassel", 1400, 1329),
  plaque: o("plaque", 1400, 552, { top: 9.8, right: 3.8, bottom: 9.4, left: 3.7 }),
  ribbon: o("ribbon-satin", 1400, 461),
  satin: o("satin", 798, 371),
  timeDrape: o("time-drape", 1003, 896),
  seal: o("wax-seal", 1382, 1400),
} as const;

export type OrnName = keyof typeof ORN;
