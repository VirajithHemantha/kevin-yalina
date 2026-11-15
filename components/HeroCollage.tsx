import type { CSSProperties } from "react";
import { invitation as inv } from "@/lib/config";
import type { OrnName } from "@/lib/ornaments";
import { Framed, Orn } from "./Ornaments";

type Piece = {
  name: OrnName;
  /** position & size as % of the collage box */
  left?: number;
  right?: number;
  top: number;
  width: number;
  rotate?: number;
  z?: number;
  delay: number;
  float?: boolean;
  flip?: boolean;
};

// Layered decoration around the envelope + card. Tweak numbers to rearrange.
const pieces: Piece[] = [
  // satin drapes sit behind the envelope (z 2) and card (z 3)
  { name: "satin", left: -12, top: 15, width: 78, rotate: 62, z: 0, delay: 0.1 },
  { name: "satin", right: -14, top: 33, width: 78, rotate: -118, z: 0, delay: 0.2, flip: true },
  { name: "branch", left: 18, top: 1, width: 18, rotate: -20, z: 1, delay: 0.3 },
  { name: "branch", right: 22, top: 50, width: 22, rotate: 10, z: 1, delay: 0.3 },
  { name: "floralLily", right: 14, top: 2, width: 24, rotate: 12, z: 4, delay: 0.7, float: true },
  { name: "floralBlue", left: 12, top: 17, width: 14, rotate: -10, z: 4, delay: 0.8, float: true },
  { name: "floralBlue", left: 13, top: 31, width: 22, z: 4, delay: 0.9, float: true },
  { name: "floralBlue", right: 16, top: 30, width: 20, rotate: 15, z: 4, delay: 1.0, float: true },
  { name: "floralBlue", right: 21, top: 50, width: 21, rotate: -8, z: 5, delay: 1.1, float: true },
  { name: "floralBlue", left: 37, top: 58, width: 13, z: 6, delay: 1.3, float: true },
  { name: "floralIvory", left: 35, top: 71, width: 16, z: 6, delay: 1.4, float: true },
  { name: "key", left: 2, top: 40, width: 24, rotate: -28, z: 3, delay: 1.2 },
];

const flutters: { left: number; top: number; width: number; delay: number; ivory?: boolean }[] = [
  { left: 84, top: 31, width: 7, delay: 0 },
  { left: 22, top: 42, width: 5, delay: -2 },
  { left: 88, top: 44, width: 6, delay: -4 },
  { left: 48, top: 70, width: 8, delay: -1 },
  { left: 66, top: 74, width: 5, delay: -3, ivory: true },
];

function style(p: Piece): CSSProperties {
  return {
    left: p.left !== undefined ? `${p.left}%` : undefined,
    right: p.right !== undefined ? `${p.right}%` : undefined,
    top: `${p.top}%`,
    width: `${p.width}%`,
    zIndex: p.z ?? 1,
    ["--r" as string]: `${p.rotate ?? 0}deg`,
    ["--sx" as string]: p.flip ? -1 : 1,
    ["--d" as string]: `${p.delay}s`,
  };
}

export default function HeroCollage() {
  const { groom, bride, dateParts, initials, coupleNames } = inv;
  return (
    <div className="collage" aria-label={`The wedding of ${coupleNames}`}>
      {pieces.map((p, i) => (
        <div key={i} className={`piece pop${p.float ? " float" : ""}`} style={style(p)}>
          <Orn name={p.name} sizes="(max-width: 600px) 40vw, 200px" />
        </div>
      ))}

      {/* open envelope with the invitation card sliding out */}
      <div className="piece pop c-envelope" style={{ ["--d" as string]: "0.35s" }}>
        <Orn name="envelope" priority sizes="(max-width: 600px) 52vw, 220px" />
      </div>
      <div className="c-card pop-card">
        <p className="c-card-eyebrow">The Wedding of</p>
        <p className="c-card-name script">{groom.short}</p>
        <p className="c-card-amp script">&amp;</p>
        <p className="c-card-name script">{bride.short}</p>
      </div>
      <div className="piece pop c-seal" style={{ ["--d" as string]: "1.5s" }}>
        <Orn name="seal" sizes="70px" />
      </div>

      {/* date badge */}
      <div className="piece pop c-date" style={{ ["--d" as string]: "1.6s", ["--r" as string]: "-6deg" }}>
        <Framed name="frameRound" sizes="(max-width: 600px) 36vw, 160px">
          <span className="c-day">{dateParts.day}</span>
          <span className="c-month script">{dateParts.month}</span>
          <span className="c-year">{dateParts.year}</span>
        </Framed>
      </div>

      {/* monogram badge */}
      <div className="piece pop c-mono" style={{ ["--d" as string]: "1.8s", ["--r" as string]: "5deg" }}>
        <Framed name="frameScallop" sizes="(max-width: 600px) 30vw, 130px">
          <span className="script">
            {initials}
          </span>
        </Framed>
      </div>

      {flutters.map((b, i) => (
        <div
          key={`b${i}`}
          className="c-fly"
          style={{ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, animationDelay: `${b.delay}s` }}
          aria-hidden="true"
        >
          <Orn name={b.ivory ? "butterflyIvory" : "butterflyBlue"} sizes="40px" />
        </div>
      ))}

      <Skyline />
    </div>
  );
}

/** Simple original line-art townscape along the bottom edge. */
function Skyline() {
  return (
    <svg className="c-skyline" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        {/* ground & water */}
        <path d="M0 96 H400" />
        <path d="M20 103 H120 M150 103 H260 M290 103 H380" opacity=".6" />
        {/* left lamp */}
        <path d="M24 96 V58 M18 58 H30 M20 58 L24 50 L28 58" />
        {/* row houses */}
        <path d="M44 96 V70 L54 62 L64 70 V96 M64 96 V74 H84 V96 M50 80 h6 v8 h-6z M70 80 h8 v6 h-8z" />
        {/* domed hall */}
        <path d="M92 96 V72 H150 V96 M98 72 C 98 52, 144 52, 144 72 M121 52 V44 M118 47 h6 M104 96 V82 h10 v14 M128 96 V82 h10 v14" />
        {/* clock tower */}
        <path d="M160 96 V40 L168 28 L176 40 V96 M160 40 H176 M168 52 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M168 52 v-3 M168 52 h3" />
        {/* bridge arc */}
        <path d="M182 96 C 205 76, 235 76, 258 96 M190 90 V96 M202 84 V96 M214 81 V96 M226 81 V96 M238 84 V96 M250 90 V96" />
        {/* twin spires */}
        <path d="M266 96 V48 L271 34 L276 48 V96 M300 96 V48 L305 34 L310 48 V96 M276 96 V66 H300 V96 M283 96 V82 h10 v14" />
        {/* tall block & trees */}
        <path d="M320 96 V60 H346 V96 M326 66 h4 v4 h-4z M336 66 h4 v4 h-4z M326 76 h4 v4 h-4z M336 76 h4 v4 h-4z" />
        <path d="M356 96 V84 M356 84 m-8 -4 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0" />
        {/* right lamp */}
        <path d="M380 96 V58 M374 58 H386 M376 58 L380 50 L384 58" />
        {/* birds */}
        <path d="M120 22 q4 -4 8 0 q4 -4 8 0 M250 14 q3 -3 6 0 q3 -3 6 0 M210 30 q3 -3 6 0 q3 -3 6 0" />
      </g>
    </svg>
  );
}
