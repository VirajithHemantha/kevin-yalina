"use client";

import { useEffect, useState } from "react";
import { CalendarIcon, ChatIcon, HeartIcon, HomeIcon, PhotoIcon } from "./Icons";

const links = [
  { id: "home", label: "Home", Icon: HomeIcon },
  { id: "couple", label: "Couple", Icon: HeartIcon },
  { id: "event", label: "Events", Icon: CalendarIcon },
  { id: "gallery", label: "Gallery", Icon: PhotoIcon },
  { id: "rsvp", label: "RSVP", Icon: ChatIcon },
];

export default function BottomNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className="bottom-nav" aria-label="Sections">
      {links.map(({ id, label, Icon }) => (
        <a key={id} href={`#${id}`} title={label} aria-label={label} className={active === id ? "active" : undefined}>
          <Icon />
        </a>
      ))}
    </nav>
  );
}
