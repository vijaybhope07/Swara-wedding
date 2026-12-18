// Central wedding configuration. Edit everything here — components read only
// from this file, so details never need to be hunted down in markup.

export const wedding = {
  bride: {
    firstName: "Swaranjali",
    fullName: "Swaranjali Jadhav",
    role: "The Bride",
    photo: "/photos/bride.jpg",
  },
  groom: {
    firstName: "Saurabh",
    fullName: "Saurabh Ahirekar",
    role: "The Groom",
    photo: "/photos/groom.jpg",
  },
  coupleInitials: "S & S",
  invitationFrom: "Jadhav & Ahirekar Family",
  families: {
    heading: "Jadhav Family & Ahirekar Family",
    signature: "Jadhav Family & Ahirekar Family",
  },
  date: {
    displayLong: "Friday, 1 January 2027",
    displayShort: "01.01.2027",
    // IST is fixed at +05:30 — no DST — so an explicit offset pins the muhurat
    // regardless of the viewer's local timezone.
    muhuratIso: "2027-01-01T15:43:00+05:30",
    muhuratLabel: "3:43 PM",
    muhuratLabelIst: "3:43 PM IST",
    dayLabel: "Friday",
  },
  venue: {
    name: "Shripati Mangal Karyalaya",
    addressLines: [
      "Pune-Bangalore Highway, Nisrale Phata (Khodad),",
      "Satara, Maharashtra, India.",
    ],
    addressOneLine:
      "Pune-Bangalore Highway, Nisrale Phata (Khodad), Satara, Maharashtra, India.",
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Shripati+Mangal+Karyalaya+Nisrale+Phata+Khodad+Satara",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Shripati+Mangal+Karyalaya+Nisrale+Phata+Khodad+Satara&output=embed",
  },
  events: [
    {
      number: "Event 01",
      title: "Supari – Sakhurpan",
      date: "1 January 2027",
      time: "11:00 AM",
      description: "Traditional Maharashtrian pre-wedding ritual.",
      featured: false,
      icon: "flower",
    },
    {
      number: "Event 02",
      title: "Engagement Ceremony",
      date: "1 January 2027",
      time: "11:15 AM",
      description: "A beautiful celebration of the union of two hearts.",
      featured: false,
      icon: "gem",
    },
    {
      number: "Event 03",
      title: "Haldi Ceremony",
      date: "1 January 2027",
      time: "1:00 PM",
      description: "A joyful celebration filled with turmeric, laughter and blessings.",
      featured: false,
      icon: "sun",
    },
    {
      number: "Event 04",
      title: "The Wedding Ceremony",
      date: "1 January 2027",
      time: "3:43 PM",
      description: "The sacred wedding muhurat of Swaranjali & Saurabh.",
      featured: true,
      icon: "heart",
    },
  ],
  mantras: {
    ganesh: "॥ श्री गणेशाय नमः ॥",
    closing: "॥ शुभमंगल सावधान ॥",
  },
  invitation: {
    heading: "With The Blessings Of The Almighty",
    paragraphs: [
      "With immense joy and the blessings of Lord Ganesha, the Jadhav & Ahirekar families cordially invite you to celebrate the auspicious wedding ceremony of Swaranjali and Saurabh.",
      "Your gracious presence and blessings will make this joyous occasion even more special as two hearts and two families unite in the sacred bond of marriage.",
      "We warmly invite you to join us in celebrating love, tradition, happiness and a lifetime of togetherness.",
    ],
  },
  family: {
    heading: "With Love & Blessings",
    eyebrow: "Invitation From",
    message:
      "Together, our families joyfully invite you to witness and bless this beautiful union of Swaranjali and Saurabh.",
    messageSecond:
      "Your presence, love and blessings are the most precious gifts we could receive.",
    // Editable placeholders — replace each label with real names when known.
    placeholders: [
      { title: "Bride's Parents", note: "Names to be added" },
      { title: "Groom's Parents", note: "Names to be added" },
      { title: "Grandparents", note: "Names to be added" },
      { title: "Beloved Family", note: "Names to be added" },
    ],
  },
  gallery: {
    heading: "A Glimpse Of Love",
    items: [
      { caption: "Swaranjali", ornament: "I",   photo: "/photos/bride.jpg" },
      { caption: "Saurabh",    ornament: "II",  photo: "/photos/groom.jpg" },
      { caption: "Together — I",    ornament: "III", photo: "/photos/c2.jpeg" },
      { caption: "Together — II",   ornament: "IV",  photo: "/photos/c3.jpeg" },
      { caption: "Together — III",  ornament: "V",   photo: "/photos/c4.jpeg" },
      { caption: "Together — IV",   ornament: "VI",  photo: "/photos/c5.jpeg" },
      { caption: "Together — V",    ornament: "VII", photo: "/photos/c6.jpeg" },
      { caption: "Together — VI",   ornament: "VIII",photo: "/photos/c7.jpeg" },
      { caption: "Together — VII",  ornament: "IX",  photo: "/photos/c8.jpeg" },
      { caption: "Together — VIII", ornament: "X",   photo: "/photos/c9.jpeg" },
      { caption: "Together — IX",   ornament: "XI",  photo: "/photos/c10.jpeg" },
      { caption: "Together — X",    ornament: "XII", photo: "/photos/c11.jpeg" },
    ],
  },
  footer: {
    heading: "Your Presence Is Our Greatest Gift",
    message:
      "With hearts full of happiness, we look forward to celebrating this beautiful beginning with you.",
  },
} as const;

export type WeddingEvent = (typeof wedding.events)[number];

// ---- Derived helpers -------------------------------------------------------

export function getWeddingShareMessage(siteUrl: string): string {
  return [
    "With immense joy, we invite you to the wedding of Swaranjali Jadhav & Saurabh Ahirekar.",
    "",
    `Date: ${wedding.date.displayLong}`,
    `Wedding Muhurat: ${wedding.date.muhuratLabelIst}`,
    `Venue: ${wedding.venue.name}, ${wedding.venue.addressOneLine}`,
    "",
    "Invitation From: Jadhav & Ahirekar Family.",
    "",
    "We look forward to your gracious presence and blessings.",
    "",
    "With love,",
    "Jadhav & Ahirekar Family",
    "",
    siteUrl,
  ].join("\n");
}

export function buildWhatsAppShareUrl(siteUrl: string): string {
  return `https://wa.me/?text=${encodeURIComponent(getWeddingShareMessage(siteUrl))}`;
}

// Muhurat 15:43 IST == 10:13 UTC. Block the ceremony for two hours.
export function buildGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Wedding of Swaranjali Jadhav & Saurabh Ahirekar",
    dates: "20270101T101300Z/20270101T121300Z",
    details:
      "Wedding Muhurat: 3:43 PM IST. Invitation From: Jadhav & Ahirekar Family.",
    location: `${wedding.venue.name}, ${wedding.venue.addressOneLine}`,
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getMuhuratTimestamp(): number {
  return Date.parse(wedding.date.muhuratIso);
}
