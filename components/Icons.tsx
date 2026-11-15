const Svg = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

export const HomeIcon = () => <Svg d="M3 11 12 3l9 8v10h-6v-6H9v6H3Z" />;
export const HeartIcon = () => <Svg d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" />;
export const CalendarIcon = () => <Svg d="M7 2v3M17 2v3M3 9h18M5 5h14v16H5Z" />;
export const PhotoIcon = () => <Svg d="M3 5h18v14H3ZM3 16l5-5 4 4 3-3 6 6" />;
export const ChatIcon = () => <Svg d="M4 4h16v12H7l-3 3Z" />;
export const MusicIcon = () => (
  <Svg d="M9 18V5l12-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3Zm12-2a3 3 0 1 1-3-3 3 3 0 0 1 3 3Z" />
);

export const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style={{ fill: "currentColor", stroke: "none" }}>
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5Z" />
  </svg>
);
