// Original line-art icons for the wedding timeline (64×64, stroke-based).

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

/** Church with a cross, arched door and bell window. */
export const ChurchIcon = () => (
  <Svg>
    <path d="M32 4 V14 M28 8 H36" />
    <path d="M24 30 L32 16 L40 30" />
    <path d="M26 58 V27 M38 58 V27" />
    <path d="M8 58 V38 L26 30 M56 58 V38 L38 30" />
    <path d="M4 58 H60" />
    <path d="M28 58 V48 A4 4 0 0 1 36 48 V58" />
    <circle cx="32" cy="36" r="3" />
    <path d="M14 46 V42 A2 2 0 0 1 18 42 V46 Z M46 46 V42 A2 2 0 0 1 50 42 V46 Z" />
  </Svg>
);

/** Couple walking in under a floral arch. */
export const EntranceIcon = () => (
  <Svg>
    <path d="M12 58 V30 A20 20 0 0 1 52 30 V58" />
    <path d="M16 58 V31 A16 16 0 0 1 48 31 V58" opacity=".5" />
    {[18, 24, 32, 40, 46].map((x, i) => (
      <circle key={x} cx={x} cy={[22, 15, 12, 15, 22][i]} r="1.8" />
    ))}
    {/* groom */}
    <circle cx="27" cy="31" r="3" />
    <path d="M27 34 V47 M24 37 L27 35 L30 37 M25 57 L27 47 L29 57" />
    {/* bride */}
    <circle cx="38" cy="31" r="3" />
    <path d="M38 34 L33.5 57 H42.5 Z M35 30 Q31 40 33 48" />
    <path d="M30 41 H35" />
  </Svg>
);

/** Poruwa: raised platform with pillars and a tiered roof. */
export const PoruwaIcon = () => (
  <Svg>
    <path d="M6 58 H58 M10 58 V54 H54 V58 M14 54 V50 H50 V54" />
    <path d="M17 50 V27 M47 50 V27 M25 50 V29 M39 50 V29" />
    <path d="M17 33 Q21 37 25 33 M39 33 Q43 37 47 33 M25 31 Q32 36 39 31" />
    <path d="M12 27 H52 M14 27 L20 19 H44 L50 27 M21 19 L27 12 H37 L43 19" />
    <path d="M32 12 V7 M30 9 H34" />
    <circle cx="32" cy="5" r="1.2" />
    {/* oil lamp */}
    <path d="M30 50 V45 M27 45 H37 M29 43 Q32 41 35 43 M32 41 Q31 39 32 37 Q33 39 32 41" />
  </Svg>
);

/** Covered serving dish with steam and cutlery. */
export const BuffetIcon = () => (
  <Svg>
    <path d="M8 46 H56 M12 50 H52" />
    <path d="M13 46 A19 19 0 0 1 51 46" />
    <path d="M20 40 A12 12 0 0 1 28 32" opacity=".5" />
    <circle cx="32" cy="24.5" r="2.2" />
    <path d="M32 26.7 V27.5" />
    <path d="M24 18 Q22 15 24 12 Q26 9 24 6 M32 16 Q30 13 32 10 M40 18 Q38 15 40 12 Q42 9 40 6" />
    {/* fork & knife */}
    <path d="M4 34 V58 M2 34 V39 Q4 41 6 39 V34" />
    <path d="M60 58 V34 Q63 38 60 46" />
  </Svg>
);

/** Couple dancing with music notes. */
export const DanceIcon = () => (
  <Svg>
    {/* groom */}
    <circle cx="24" cy="16" r="3.2" />
    <path d="M24 19.5 L25 36 M25 36 L21 57 M25 36 L29 57" />
    <path d="M24.5 24 L34 27" />
    {/* bride, leaning back */}
    <circle cx="37" cy="18" r="3.2" />
    <path d="M36.5 21.5 L33 34 Q30 46 26 57 H46 Q40 46 38 34 Z" />
    <path d="M36 25 L27 21" />
    {/* notes */}
    <path d="M48 20 V9 L56 7 V18" />
    <ellipse cx="46.3" cy="20.3" rx="2.3" ry="1.7" />
    <ellipse cx="54.3" cy="18.3" rx="2.3" ry="1.7" />
    <path d="M10 30 V23" />
    <ellipse cx="8.5" cy="30.3" rx="2" ry="1.5" />
  </Svg>
);

/** "Just married" car with trailing cans. */
export const GoingAwayIcon = () => (
  <Svg>
    <path d="M14 44 V36 L20 35 L26 27 H42 L49 35 H56 Q59 36 59 40 V44 Z" />
    <path d="M28 29 H34 V35 H23 Z M36 29 H41 L46 35 H36 Z" />
    <circle cx="23" cy="45" r="4.5" />
    <circle cx="49" cy="45" r="4.5" />
    <path d="M38 39 c -1.5 -2 -4 -.5 -2.4 1.4 L38 43 L40.4 40.4 C42 38.5 39.5 37 38 39 Z" />
    {/* cans */}
    <path d="M14 42 L6 50 M14 40 L4 44" />
    <rect x="2.5" y="50" width="4" height="5" rx="1" transform="rotate(-20 4.5 52.5)" />
    <rect x="1" y="43" width="4" height="5" rx="1" transform="rotate(10 3 45.5)" />
    {/* motion */}
    <path d="M32 54 H44 M36 58 H50" opacity=".5" />
  </Svg>
);

export const TIMELINE_ICONS = {
  church: ChurchIcon,
  entrance: EntranceIcon,
  poruwa: PoruwaIcon,
  buffet: BuffetIcon,
  dance: DanceIcon,
  goingAway: GoingAwayIcon,
} as const;
