/* =====================================================================
   Edit everything here. Components read from this file only.
   Anything marked TODO is a placeholder, so replace it before sharing.
   ===================================================================== */

export type Person = { name: string; role?: string };
export type EighteenGroup = {
  title: string;
  subtitle?: string;
  people: Person[];
  /** Split a long list across several frames, this many names per frame. */
  perFrame?: number;
  /** Show each person's role under their name (used for Treasures' virtues). */
  roleBelow?: boolean;
};
export type Swatch = { name: string; hex: string };
export type ProgramItem = { time: string; title: string; note?: string };

export type InvitationConfig = {
  age: number;
  firstName: string;
  headline: string;
  middleName?: string;
  lastName?: string;
  coverText: string;
  tagline: string;
  heroPhoto?: string; // path in /public, e.g. "/hero.jpg"
  timeZone: string;
  event: { title: string; start: string; end: string };
  /** Leave src empty to use the built-in generated music-box lullaby.
   *  To use your own song: put it in /public and set src: "/song.mp3" */
  music: { src: string; title: string };
  venue: { name: string; address: string; mapsQuery: string };
  message: { title: string; body: string[]; signature: string };
  program: ProgramItem[];
  gallery: string[]; // e.g. ["/photos/1.jpg", "/photos/2.jpg"], hidden when empty
  dressCode: { guests: string; roses: string; girls: string };
  palette: Swatch[];
  gifts: string;
  eighteens: EighteenGroup[];
  wish: { idle: string; lit: string; blown: string };
  rsvp: { deadline: string; url: string };
  footer: string;
};

export const invitation: InvitationConfig = {
  age: 18,
  firstName: "Stacey",
  headline: "Fabulous Stacey at 18th",
  middleName: "",
  lastName: "",
  coverText: "You are cordially invited",
  tagline: "The journey to eighteen begins",
  heroPhoto: "", // "/hero.jpg"
  timeZone: "Asia/Manila",

  event: {
    title: "Fabulous Stacey at 18th",
    start: "2026-12-21T15:00:00+08:00",
    end: "2026-12-21T20:00:00+08:00", // TODO: confirm end time
  },

  music: { title: "Blooming at Eighteen", src: "/audio/song.mp3" },

  venue: {
    name: "Manuel's Restaurant",
    address: "Full address here", // TODO
    mapsQuery: "Manuel's Restaurant", // TODO: add the city so the pin lands on the right branch
  },

  message: {
    title: "A little note",
    body: [
      "Eighteen years of laughter, growing up and being loved by people like you.",
      "This chapter feels brighter with you in it, so come celebrate with me.",
    ], // TODO: replace with Stacey's own words
    signature: "Stacey",
  },

  // TODO: confirm the real program and times
  program: [
    {
      time: "3:00 PM",
      title: "Guest arrival",
      note: "Registration and welcome drinks",
    },
    {
      time: "3:30 PM",
      title: "Grand entrance",
      note: "The celebrant makes her entrance",
    },
    { time: "4:00 PM", title: "Dinner", note: "Good food, better company" },
    {
      time: "5:00 PM",
      title: "18 Roses",
      note: "Dances with the special men in her life",
    },
    {
      time: "6:00 PM",
      title: "18 Candles",
      note: "Messages and wishes from loved ones",
    },
    { time: "7:00 PM", title: "Cake & toast", note: "Make a wish with us" },
    {
      time: "7:30 PM",
      title: "Party time",
      note: "Photos, games and the dance floor",
    },
  ],

  gallery: [],

  dressCode: {
    guests:
      "Semi-formal attire in blush pink, black, or gold. Polished and elegant, please.",
    roses: "Black suit or tuxedo, with a blush pink or gold accent.",
    girls: "Blush pink or gold semi-formal dress.",
  },

  palette: [
    { name: "Blush Pink", hex: "#f4c6cf" },
    { name: "Black", hex: "#0a0a0a" },
    { name: "Gold", hex: "#c9a14a" },
  ],

  gifts:
    "Your presence is the greatest gift. But if you wish to give something, a little note of what Stacey would appreciate goes here.", // TODO

  eighteens: [
    {
      title: "Candles",
      subtitle: "Wishes",
      people: [
        { name: "Guest One" },
        { name: "Guest Two" },
        { name: "Guest Three", role: "Mother" },
      ], // TODO: send the 18 Candles names
    },
    {
      title: "Treasures",
      subtitle: "Gifts",
      perFrame: 6,
      roleBelow: true, // role = the virtue, shown under each name
      people: [
        { name: "Jhilian Carla Sibug", role: "Love" },
        { name: "Kristine Esber", role: "Beauty" },
        { name: "Kaycee Duaqui", role: "Humility" },
        { name: "Crystal Mae Carreon", role: "Friendship" },
        { name: "Kathleen Lopez", role: "Courage" },
        { name: "Mara Castro", role: "Hope" },
        { name: "Lailanie Dalit", role: "Respect" },
        { name: "Jenny Santiago", role: "Wisdom" },
        { name: "Joann Lee Jose", role: "Success" },
        { name: "Azcelle Espinosa", role: "Education" },
        { name: "Sofia Terible", role: "Confidence" },
        { name: "Faith Dela Cruz", role: "Faith" },
        { name: "Lulubhele Pangilinan", role: "Perseverance" },
        { name: "Georgina Mercado", role: "Gratitude" },
        { name: "Alysa Japon", role: "Happiness" },
        { name: "Jelly Cayetano", role: "Independence" },
        { name: "Janan Arceo", role: "Kindness" },
        { name: "Kelsey Pimentel", role: "Patience" },
      ],
    },
    {
      title: "Roses",
      subtitle: "Dances",
      perFrame: 9,
      people: [
        { name: "Marc Yuri Esber" },
        { name: "John Michael Sibug" },
        { name: "Echo Angelo Miranda" },
        { name: "Sean Labong" },
        { name: "Giro Canlas" },
        { name: "Donewell BJ Chan" },
        { name: "Jhian Cayabyab" },
        { name: "Danny Vargas, Jr." },
        { name: "Justin Dave Cayanan" },
        { name: "Arvy Napo" },
        { name: "John Benedict Balingit" },
        { name: "Jan Cris Angelo Cabusao" },
        { name: "Malcom Chase Tragico" },
        { name: "Nickson Cayabyab" },
        { name: "Zach Dungca" },
        { name: "Jade Ondivilla" },
        { name: "To be announced" }, // TODO: Rose #17 name
        { name: "Mr. Fernando Sibug" },
      ],
    },
    {
      title: "Blue Bills",
      subtitle: "Blessings",
      perFrame: 9,
      people: [
        { name: "Marjorie Duaqui" },
        { name: "Marvin Sibug" },
        { name: "Susan Sison" },
        { name: "Elvira Esber" },
        { name: "Michael Anthony Esber" },
        { name: "Maricris Esber" },
        { name: "Jennie Chan" },
        { name: "Geraldine Maglalang" },
        { name: "Ma. Alondra Vargas" },
        { name: "Pauline Navarro" },
        { name: "Flordeliza Carreon" },
        { name: "Loreli Vargas" },
        { name: "Helen Grace Daet" },
        { name: "Joy Tugade" },
        { name: "Juliet Villanueva" },
        { name: "Goldie Jane David" },
        { name: "Claudia Toledo" },
        { name: "Engr. Rolando Manuel" },
      ],
    },
    {
      title: "Cheers",
      subtitle: "Toasts",
      people: [{ name: "Guest One" }, { name: "Guest Two" }], // TODO: send the 18 Cheers names
    },
  ],

  wish: {
    idle: "Light the candles and make a wish with me.",
    lit: "Close your eyes. Make a wish. Then blow.",
    blown: "Your wish is on its way. See you on the 21st.",
  },

  rsvp: {
    deadline: "December 7, 2026", // TODO
    url: "https://forms.gle/your-form-id", // TODO
  },

  footer: "With love, Stacey",
};