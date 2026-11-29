// ===== Lavender Royale — wedding invitation template =====
// Edit everything about the invitation here

export const invitation = {
  // How the couple is named across the page (cover, collage card, titles, monogram)
  coupleNames: "Kevin & Yalina",
  initials: "KY",

  bride: {
    short: "Yalina",
    full: "Yalina",
    parents: "Mrs. Jasmina Kalyani & Late Mr. Eugenio Pio",
    relation: "Beloved daughter of",
    instagram: "", // leave empty to hide the Instagram link
    photo: "/photos/bride-yalina.webp",
    // which part of the photo stays visible inside the frame (CSS object-position)
    photoPosition: "50% 30%",
  },
  groom: {
    short: "Kevin",
    full: "Kevin",
    parents: "Mr. & Mrs. Anthony Micheal",
    relation: "Beloved son of",
    instagram: "",
    photo: "/photos/groom-kevin.webp",
    photoPosition: "50% 30%",
  },
  // link-preview image (1200×630) shown when the invitation is shared, and the address it is served from
  heroPhoto: "/og.jpg",
  siteUrl: "https://kevin-yalina-wedding.vercel.app",

  // ISO date with Sri Lanka time (+05:30) — drives the countdown and calendar
  weddingDate: "2026-12-12T10:15:00+05:30",
  dateLabel: "Saturday · 12 · 12 · 2026",
  dateParts: { day: "12", month: "December", year: "2026" },

  // Line under the "The Couple" title
  blessing: "With the blessings of Almighty God, we request the honour of your presence to celebrate our marriage.",

  quote: {
    heading: "God's Blessing",
    text: "Therefore what God has joined together, let no one separate.",
    by: "Matthew 19:6",
  },

  events: [
    {
      name: "Wedding Mass",
      day: "Saturday, 12 December 2026",
      time: "10.15 AM",
      venue: "St. Mary's Church",
      address: "Kegalle, Sri Lanka",
      map: "https://maps.google.com/?q=St.+Mary%27s+Church+Kegalle",
    },
    {
      name: "Wedding Celebration",
      day: "Saturday, 12 December 2026",
      time: "12.00 PM – 4.00 PM",
      venue: "Hotel Shans",
      address: "Galigamuwa Town, Kegalle",
      map: "https://maps.google.com/?q=Hotel+Shans+Galigamuwa+Kegalle",
    },
  ],

  // Order of the day. icon: church | entrance | poruwa | buffet | dance | goingAway
  timeline: [
    { time: "10:15", title: "Wedding Mass", icon: "church" },
    { time: "12:00", title: "Wedding Celebration", icon: "entrance" },
    { time: "16:00", title: "Going Away", icon: "goingAway" },
  ] as const,

  calendar: {
    title: "Wedding of Kevin & Yalina",
    start: "20261212T044500Z", // 10:15 Sri Lanka time
    end: "20261212T103000Z", // 16:00 Sri Lanka time
    location: "St. Mary's Church, Kegalle, Sri Lanka",
  },

  // Love story timeline — leave empty to hide the section
  story: [
    { year: "24 November 2024", title: "The Day Our Paths Crossed", text: "We arrived as two strangers, carrying no idea that this ordinary day would one day mean everything." },
    { year: "04 January 2025", title: "The Day We Said Yes", text: "Somewhere between two families, two hearts were given a promise they had yet to understand." },
    { year: "11 January 2025", title: "The Days of Distance", text: "Just some days later, we belonged to two different skies, learning that love could live in unanswered hugs, long video calls and the quiet ache of missing someone." },
    { year: "24 November 2026", title: "The Day Time Came Full Circle", text: "After all the miles, all the waiting, and all the video calls, destiny brought us back to where our hearts belonged." },
    { year: "12 December 2026", title: "Where Waiting Ends", text: "And now, the distance ends, the waiting is over, and two separate lives become one beautiful forever." },
  ] as { year: string; title: string; text: string }[],

  // Pre-shoot photos in public/photos/pre-N.webp (made from public/pre). The 1st and 6th in this list get the large tiles.
  gallery: [1, 2, 3, 4, 6].map((n) => `/photos/pre-${n}.webp`),

  // RSVP contacts shown under the form
  rsvpContacts: [
    { name: "Hadson", phone: "076-7769322" },
    { name: "Hansana", phone: "077-9473747" },
  ],

  // Google Apps Script web app URL (ends in /exec) that saves RSVPs and wishes to the sheet.
  // Setup: google-apps-script/Code.gs. Set to "" to turn saving off.
  sheetUrl: "https://script.google.com/macros/s/AKfycbyLKi1OFV2AR6est_V0m-stRqlA_iyampsk5bzIMi-8u72UvejMaaBx9ru3dvnW0XA_FQ/exec" as string,

  // Put your song at public/music.mp3
  music: "/music.mp3",
};

export const calendarUrl = (() => {
  const c = invitation.calendar;
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(c.title)}&dates=${c.start}/${c.end}&location=${encodeURIComponent(c.location)}`
  );
})();
