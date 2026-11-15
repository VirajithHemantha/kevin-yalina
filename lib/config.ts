// ===== Blue Royale — wedding invitation template =====
// Edit everything about the invitation here

export const invitation = {
  // How the couple is named across the page (cover, collage card, titles, monogram)
  coupleNames: "Dinith & Eshani",
  initials: "DE",

  bride: {
    short: "Eshani",
    full: "Eshani Perera",
    parents: "Mr. Sunil Perera & Mrs. Kumari Perera",
    relation: "Beloved daughter of",
    instagram: "eshani.perera",
    photo: "/photos/bride.webp",
    // which part of the photo stays visible inside the frame (CSS object-position)
    photoPosition: "62% 30%",
  },
  groom: {
    short: "Dinith",
    full: "Dinith Jayasinghe",
    parents: "Mr. Ranjith Jayasinghe & Mrs. Nilmini Jayasinghe",
    relation: "Beloved son of",
    instagram: "dinith.jayasinghe",
    photo: "/photos/groom.webp",
    photoPosition: "32% 35%",
  },
  // used as the link-preview image when the invitation is shared
  heroPhoto: "/photos/gallery-1.webp",

  // ISO date with Sri Lanka time (+05:30) — drives the countdown and calendar
  weddingDate: "2027-03-20T09:00:00+05:30",
  dateLabel: "Saturday · 20 · 03 · 2027",
  dateParts: { day: "20", month: "March", year: "2027" },

  quote: {
    heading: "Ayubowan",
    text:
      "With the blessings of the Triple Gem and the love of our families, we begin a new journey together. " +
      "Your presence on our special day would bring us immense joy.",
    by: "Dinith & Eshani",
  },

  events: [
    {
      name: "Poruwa Ceremony",
      day: "Saturday, 20 March 2027",
      time: "Auspicious time 09:42 AM",
      venue: "Lotus Grand Ballroom",
      address: "Galle Road, Colombo 03, Sri Lanka",
      map: "https://maps.google.com/?q=Colombo+03+Sri+Lanka",
    },
    {
      name: "Wedding Reception",
      day: "Saturday, 20 March 2027",
      time: "11:30 AM – 05:00 PM",
      venue: "Lotus Grand Ballroom",
      address: "Galle Road, Colombo 03, Sri Lanka",
      map: "https://maps.google.com/?q=Colombo+03+Sri+Lanka",
    },
  ],

  // Order of the day. icon: entrance | poruwa | buffet | dance | goingAway
  timeline: [
    { time: "09:00", title: "Grand Entrance", icon: "entrance" },
    { time: "09:42", title: "Poruwa Ceremony", icon: "poruwa" },
    { time: "12:30", title: "Lunch Buffet", icon: "buffet" },
    { time: "14:30", title: "First Dance", icon: "dance" },
    { time: "16:30", title: "Going Away", icon: "goingAway" },
  ] as const,

  calendar: {
    title: "Wedding of Dinith & Eshani",
    start: "20270320T033000Z", // 09:00 Sri Lanka time
    end: "20270320T113000Z", // 17:00 Sri Lanka time
    location: "Lotus Grand Ballroom, Galle Road, Colombo 03, Sri Lanka",
  },

  story: [
    { year: "2019", title: "First Meeting", text: "Two strangers in the same lecture hall at the University of Colombo, and one borrowed pen that was never returned." },
    { year: "2021", title: "Falling in Love", text: "Train rides to Ella, monsoon evenings over kottu and endless phone calls turned friendship into something more." },
    { year: "2025", title: "The Proposal", text: "On the ramparts of Galle Fort at sunset, Dinith asked the question — and Eshani said yes before he finished." },
    { year: "2027", title: "Forever Begins", text: "Now we begin our next chapter, and we would love for you to be part of it." },
  ],

  // Photos live in public/photos. The 1st and 6th get the large tiles.
  gallery: Array.from({ length: 7 }, (_, i) => `/photos/gallery-${i + 1}.webp`),

  // Number that receives RSVPs (country code, no +). Sri Lanka = 94
  whatsapp: "94771234567",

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
