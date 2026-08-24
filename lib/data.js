export const GENRES = [
  "Action",
  "Romance",
  "Fantasy",
  "Sci-Fi",
  "Horror",
  "Slice of Life",
  "Historical",
];

export const COVERS = {
  marionette: { from: "#3b0764", via: "#6b21a8", to: "#a855f7", motif: "royal" },
  shadow: { from: "#0f172a", via: "#1e293b", to: "#334155", motif: "figure" },
  nano: { from: "#0a0a0f", via: "#701a75", to: "#d946ef", motif: "circuit" },
  afterschool: { from: "#fb923c", via: "#f472b6", to: "#38bdf8", motif: "horizon" },
  dragon: { from: "#042f2e", via: "#0f766e", to: "#134e4a", motif: "coil" },
  apex: { from: "#4c1d95", via: "#7e22ce", to: "#c4b5fd", motif: "peak" },
  ash: { from: "#1c1917", via: "#7c2d12", to: "#f97316", motif: "blade" },
  neon: { from: "#1e0a3c", via: "#6d28d9", to: "#ec4899", motif: "window" },
};

function chapterList(n, titles) {
  const out = [];
  const start = new Date("2026-08-20T00:00:00");
  for (let i = n; i >= 1; i--) {
    const d = new Date(start);
    d.setDate(d.getDate() - (n - i) * 7);
    out.push({
      number: i,
      title: titles[(i - 1) % titles.length],
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    });
  }
  return out;
}

export const SERIES = [
  {
    id: "marionette",
    title: "The Marionette Empress",
    type: "Manhwa",
    status: "Ongoing",
    genres: ["Fantasy", "Romance", "Historical"],
    author: "Story by Yoon Hae-rin \u2022 Art by Studio Aster",
    synopsis:
      "Reborn as the villainess she once despised, Seraphine has one lifetime to cut the strings that bind her house to the throne \u2014 and to the puppeteer who tied them.",
    badge: "NEW",
    cover: COVERS.marionette,
    chapters: chapterList(24, [
      "Strings of Silver",
      "A Court of Quiet Knives",
      "The Second Waltz",
      "What the Mirror Kept",
    ]),
  },
  {
    id: "shadow",
    title: "Shadow Boundary",
    type: "Manga",
    status: "Ongoing",
    genres: ["Horror", "Action"],
    author: "Story & Art by K. Amano",
    synopsis:
      "Something crossed over the day the streetlights stopped working. Ren can see it. Ren is the only one who can send it back.",
    badge: null,
    cover: COVERS.shadow,
    chapters: chapterList(18, ["Beneath the Overpass", "No Reflection", "The Boundary Line", "Old Debts"]),
  },
  {
    id: "nano",
    title: "Nano Covenant",
    type: "Manhwa",
    status: "Ongoing",
    genres: ["Sci-Fi", "Action"],
    author: "Story by Priest-9 \u2022 Art by Lumen Studio",
    synopsis:
      "Every citizen carries a Covenant \u2014 nanomachines that enforce the city's laws in their blood. Vex's just went rogue.",
    badge: null,
    cover: COVERS.nano,
    chapters: chapterList(30, ["Firmware", "Rogue Protocol", "Blacksite", "Override"]),
  },
  {
    id: "afterschool",
    title: "After School Lessons",
    type: "Manga",
    status: "Completed",
    genres: ["Romance", "Slice of Life"],
    author: "Story & Art by M. Tachibana",
    synopsis:
      "Two rooftop strangers, one shared study schedule, and a whole year of almost-saying-it before the cherry blossoms fall again.",
    badge: null,
    cover: COVERS.afterschool,
    chapters: chapterList(12, ["Rooftop Introductions", "Exam Season", "Fireworks, Probably", "Graduation"]),
  },
  {
    id: "dragon",
    title: "Dragon Inheritor",
    type: "Manhua",
    status: "Ongoing",
    genres: ["Fantasy", "Action"],
    author: "Story by Chen Wei \u2022 Art by Studio Longyin",
    synopsis:
      "The last of the Nine Coil bloodline never asked to inherit a dying god's war. He inherited it anyway.",
    badge: "NEW",
    cover: COVERS.dragon,
    chapters: chapterList(9, ["The Coil Wakes", "Ash Mountain", "Old Names", "The First Debt"]),
  },
  {
    id: "apex",
    title: "Apex of the Nine Clouds",
    type: "Manhua",
    status: "Ongoing",
    genres: ["Historical", "Fantasy"],
    author: "Story & Art by Studio Yunfeng",
    synopsis:
      "Exiled from his sect for a crime he didn't commit, Lian climbs the Nine Clouds alone \u2014 to power, and to the truth.",
    badge: null,
    cover: COVERS.apex,
    chapters: chapterList(40, ["The Lower Peak", "Sword Trial", "Cloudstep", "The Elder's Price"]),
  },
  {
    id: "ash",
    title: "Ash Cathedral",
    type: "Manga",
    status: "Hiatus",
    genres: ["Action", "Horror"],
    author: "Story & Art by R. Kurosaki",
    synopsis:
      "The Cathedral doesn't burn. It never has. Brother Ashe intends to be the first thing that changes that.",
    badge: null,
    cover: COVERS.ash,
    chapters: chapterList(15, ["Vespers", "The Unburnt", "Confession", "Bell Tower"]),
  },
  {
    id: "neon",
    title: "Neon Cat Hours",
    type: "Manhwa",
    status: "Ongoing",
    genres: ["Slice of Life", "Romance"],
    author: "Story & Art by Bo-ram",
    synopsis:
      "A tiny midnight caf\u00e9, two stray cats, and a bartender who's convinced none of her regulars are actually human.",
    badge: "NEW",
    cover: COVERS.neon,
    chapters: chapterList(11, ["Closing Shift", "The Regular", "Stray", "Rainy Tuesdays"]),
  },
];

export const byId = (id) => SERIES.find((s) => s.id === id);
