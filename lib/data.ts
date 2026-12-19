/**
 * Every editable detail of the invitation lives here.
 * Change a value and the card that uses it updates.
 */

export const couple = {
  bride: "Stuti",
  groom: "Kunal",
  /** Monogram shown on the rolled scroll. */
  monogram: ["K", "S"] as const,
};

export const wedding = {
  dateLabel: "13th Dec 2027, Monday",
  /** ISO date + local times, used to build the calendar file. */
  isoDate: "2027-12-13",
  startTime: "19:00",
  endTime: "23:00",
  venue: "Siddharth Farm, Vadodara",
};

export const blessings = [
  {
    side: "Stuti's grandparents",
    names: ["Shri Vinubhai", "Smt. Ramila"],
  },
  {
    side: "Kunal's grandparents",
    names: ["Late Smt. Sumati", "Late Shri Suryakant"],
  },
];

export const families = {
  brideParents: { father: "Chirag", mother: "Hemal" },
  groomParents: { father: "Dharmesh", mother: "Nisha" },
};

export type Celebration = {
  id: string;
  name: string;
  day: string;
  monthLine: string;
  blurb: string;
  times: { label?: string; value: string }[];
  venue: string[];
  theme: { label: string; dots: string[] };
  art: string;
  /** Which side of the card the artwork occupies, so text sits clear of it. */
  textSide: "left" | "right";
};

export const celebrations: Celebration[] = [
  {
    id: "mehndi",
    name: "Mehndi",
    day: "10TH",
    monthLine: "DEC 2027, FRIDAY",
    blurb: "Join us for a colorful morning of\nmehendi, laughter and music",
    times: [{ value: "11:00 am onwards" }],
    venue: ["at Siddharth Farm,", "Vadodara"],
    theme: { label: "shades of green", dots: ["#6b7a4a", "#9bab74", "#cdd6b0"] },
    art: "/art/fn-mehndi.webp",
    textSide: "left",
  },
  {
    id: "haldi",
    name: "Haldi",
    day: "11TH",
    monthLine: "DEC 2027, SATURDAY",
    blurb: "Join us for a bright and joyful haldi\nmorning filled with turmeric,\ntradition and smiles",
    times: [{ value: "10:00 am onwards" }],
    venue: ["at Siddharth Farm,", "Vadodara"],
    theme: { label: "yellow & white", dots: ["#e8bb3c", "#f3dd8e", "#fdf8ec"] },
    art: "/art/fn-haldi.webp",
    textSide: "left",
  },
  {
    id: "sangeet",
    name: "Sangeet",
    day: "11TH",
    monthLine: "DEC 2027, SATURDAY",
    blurb: "A night of song, dance, laughter\nand unforgettable memories",
    times: [
      { label: "Ring Exchange", value: "7:00 pm onwards" },
      { label: "Dinner", value: "8:00 pm onwards" },
    ],
    venue: ["at Siddharth Farm,", "Vadodara"],
    theme: { label: "jewel tones & sparkle", dots: ["#6b2d5b", "#1f5f73", "#b8912f"] },
    art: "/art/fn-sangeet.webp",
    textSide: "right",
  },
  {
    id: "shubh-vivah",
    name: "Shubh Vivah",
    day: "13TH",
    monthLine: "DEC 2027, MONDAY",
    blurb: "Join us for a lively wedding evening\nas the baraat arrives and the varmala\nmarks the beginning of a\nbeautiful journey together",
    times: [
      { label: "Baraat", value: "7:00 pm onwards" },
      { label: "Dinner", value: "8:00 pm onwards" },
    ],
    venue: ["at Siddharth Farm,", "Vadodara"],
    theme: { label: "royal pastels", dots: ["#c9b6d8", "#b7cbe0", "#efd8c8"] },
    art: "/art/fn-shubh.webp",
    textSide: "right",
  },
];

/**
 * Pre-wedding shoot. Drop your photos into /public/photos and list them here,
 * e.g. { src: "/photos/01.jpg", alt: "Kunal and Stuti" }.
 * Entries without a `src` render as a clearly marked empty frame.
 */
export type Photo = { src?: string; alt?: string };

export const preWeddingPhotos: Photo[] = [
  {}, {}, {}, {}, {}, {},
];

export const rsvp = {
  lines: [
    "Your gracious presence will make",
    "our celebration truly special",
  ],
  lines2: [
    "We look forward to celebrating",
    "this joyous occasion with you",
  ],
  contacts: [
    { name: "Shri Chirag", phone: "" },
    { name: "Shri Dharmesh", phone: "" },
    { name: "Smt. Hemal", phone: "" },
  ],
};

export const venue = {
  name: ["Siddharth", "Farm"],
  address: ["Vadodara,", "Gujarat"],
  note: ["All celebrations are held", "at the farm grounds"],
  mapsQuery: "Siddharth Farm, Vadodara, Gujarat",
};

export const shloka = {
  invocation: "ॐ श्री गणेशाय नमः",
  lines: [
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
    "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
  ],
};
