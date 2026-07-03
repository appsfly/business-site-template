import type { SiteContent } from "../types";

export const restaurantSite: SiteContent = {
  typeLabel: "Restaurant",
  theme: {
    accent: "#8c2a1f",
  },
  brand: {
    name: "BRACE & EMBER",
    shortName: "Brace & Ember",
    established: "BRACE & EMBER, EST. 2019",
    tagline:
      "Brace & Ember is a wood-fire kitchen built around one oak-burning hearth. Every dish that leaves it carries the same smoke, and the same short, seasonal menu that changes with the market.",
  },
  nav: {
    menu: "Menu",
    secondaryLabel: "Reservations",
    secondaryHref: "#menu",
    cta: "Reserve a Table",
    ctaHref: "#footer",
    links: [
      { label: "Tasting Menu", href: "#menu" },
      { label: "The Kitchen", href: "#kitchen" },
      { label: "Bar & Cellar", href: "#bar" },
      { label: "Contact", href: "#footer" },
    ],
  },
  hero: {
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=2000&q=80&auto=format&fit=crop",
    title: "BRACE & EMBER",
    caption:
      "Brace & Ember sits in a converted foundry downtown. The open hearth in the center of the room is visible from every table, and it's where nearly everything on the menu passes through before it reaches you.",
  },
  search: {
    fields: [
      {
        label: "Date",
        placeholder: "Select date",
        options: ["Fri, Aug 14", "Sat, Aug 15", "Sun, Aug 16"],
      },
      {
        label: "Time",
        placeholder: "Select time",
        options: ["18:00", "19:30", "21:00"],
      },
      {
        label: "Party Size",
        placeholder: "Select guests",
        options: ["2 Guests", "4 Guests", "6+ Guests"],
      },
    ],
    cta: "Reserve",
  },
  features: [
    {
      id: "kitchen",
      eyebrow: "(RESTAURANT OBJECTS)",
      index: "01 — Hearth",
      headingLines: ["OPEN", "WOOD-FIRE KITCHEN"],
      description:
        "The oak-burning hearth runs the length of the open kitchen. Every cook works facing the dining room, so the pass is the loudest, brightest corner of the restaurant.",
      centerImage:
        "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1400&q=80&auto=format&fit=crop",
      sideImageLeft:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80&auto=format&fit=crop",
      sideImageRight:
        "https://images.unsplash.com/photo-1508424757105-b6d5ad9329d0?w=900&q=80&auto=format&fit=crop",
      credit: "PHOTOS BY STUDIO NOVAK & E. MARIN",
      ctaLabel: "View Menu",
      ctaHref: "#menu",
    },
    {
      id: "bar",
      eyebrow: "(RESTAURANT OBJECTS)",
      index: "02 — Cellar",
      headingLines: ["NATURAL WINE", "& COCKTAIL BAR"],
      description:
        "A small-producer wine list, chosen to match the smoke and acid of the kitchen, poured at a nine-seat bar built from reclaimed foundry brick.",
      centerImage:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80&auto=format&fit=crop",
      sideImageLeft:
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=900&q=80&auto=format&fit=crop",
      sideImageRight:
        "https://images.unsplash.com/photo-1543353071-873f17a7a088?w=900&q=80&auto=format&fit=crop",
      credit: "PHOTOS BY STUDIO NOVAK & E. MARIN",
      ctaLabel: "See Wine List",
      ctaHref: "#menu",
    },
  ],
  listingsSection: {
    id: "menu",
    navLabel: "Tasting Menu",
    creditLine: "PHOTOS BY STUDIO NOVAK",
  },
  listingsIntro: {
    eyebrow: "(MENU)",
    description:
      "The menu changes with what the hearth and the market allow, usually every two to three weeks. Every dish below is finished over live fire, and most are built to share across the table.",
  },
  listings: [
    {
      id: "ribeye",
      headingLines: ["WOOD-FIRED", "RIBEYE STEAK"],
      subheading: "28-DAY DRY AGED, BONE MARROW BUTTER",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&q=80&auto=format&fit=crop",
      price: "$48",
      tags: [
        "28-day dry aged",
        "Bone marrow butter",
        "Charred leeks",
        "Serves 1",
        "Gluten-free",
        "Ember-roasted",
      ],
    },
    {
      id: "tagliatelle",
      headingLines: ["HANDMADE", "TAGLIATELLE"],
      subheading: "SLOW-BRAISED SHORT RIB RAGÙ",
      image:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80&auto=format&fit=crop",
      price: "$26",
      tags: [
        "Fresh egg pasta",
        "8-hour short rib ragù",
        "Aged parmesan",
        "Serves 1",
        "Made in-house daily",
      ],
    },
    {
      id: "sea-bream",
      headingLines: ["WHOLE ROASTED", "SEA BREAM"],
      subheading: "CITRUS, FENNEL, SALSA VERDE",
      image:
        "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1600&q=80&auto=format&fit=crop",
      price: "$34",
      tags: [
        "Whole fish, deboned tableside",
        "Charred fennel",
        "Salsa verde",
        "Dairy-free",
        "Serves 1–2",
      ],
    },
    {
      id: "burrata",
      headingLines: ["SMOKED BURRATA", "& HEIRLOOM TOMATO"],
      subheading: "SOURDOUGH, BASIL OIL, AGED BALSAMIC",
      image:
        "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1600&q=80&auto=format&fit=crop",
      price: "$19",
      tags: [
        "House-smoked burrata",
        "Heirloom tomato",
        "Grilled sourdough",
        "Vegetarian",
        "Good for the table",
      ],
    },
  ],
  footer: {
    ctaEyebrow: "(READY WHEN YOU ARE)",
    ctaHeading: "RESERVE YOUR TABLE AT BRACE & EMBER",
    ctaButton: "Reserve a Table",
    address: "212 Foundry Lane, Old Mill District",
    phone: "+1 (415) 555-0173",
    email: "hello@braceandember.example",
    links: [
      { label: "Tasting Menu", href: "#menu" },
      { label: "The Kitchen", href: "#kitchen" },
      { label: "Bar & Cellar", href: "#bar" },
    ],
    social: ["Instagram", "TikTok", "LinkedIn"],
    copyright: `© ${new Date().getFullYear()} Brace & Ember. All rights reserved.`,
  },
};
