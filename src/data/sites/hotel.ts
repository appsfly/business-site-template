import type { SiteContent } from "../types";

export const hotelSite: SiteContent = {
  typeLabel: "Hotel",
  theme: {
    accent: "#a8562f",
  },
  brand: {
    name: "SOLARA HOTEL",
    shortName: "Solara",
    established: "SOLARA HOTEL, EST. 2024",
    tagline:
      "Solara Hotel sits above a quiet cove on the coast, where the old pine forest meets the water. The lobby's suspended olive tree is the first thing every guest remembers.",
  },
  nav: {
    menu: "Menu",
    secondaryLabel: "Our Locations",
    secondaryHref: "#rooms",
    cta: "Book Now",
    ctaHref: "#footer",
    links: [
      { label: "Rooms & Suites", href: "#rooms" },
      { label: "Guest Areas", href: "#experience" },
      { label: "Food & Bar", href: "#dining" },
      { label: "Contact", href: "#footer" },
    ],
  },
  hero: {
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2000&q=80&auto=format&fit=crop",
    title: "SOLARA HOTEL",
    caption:
      "Solara Hotel is part of the new Solara Resort on the northern coast. The suspended olive tree in the atrium, with its roots reaching toward the floor below, is the defining image of the whole property.",
  },
  search: {
    fields: [
      {
        label: "Dates",
        placeholder: "Select dates",
        options: ["Aug 12 — Aug 15", "Aug 20 — Aug 24", "Sep 03 — Sep 07"],
      },
      {
        label: "Rooms",
        placeholder: "Select rooms",
        options: ["1 Room", "2 Rooms", "3+ Rooms"],
      },
      {
        label: "Adults / Children",
        placeholder: "Select guests",
        options: ["2 Adults", "2 Adults, 1 Child", "4 Adults"],
      },
    ],
    cta: "Let's Go",
  },
  features: [
    {
      id: "experience",
      eyebrow: "(HOTEL OBJECTS)",
      index: "01 — Lobby",
      headingLines: ["HOTEL", "GUEST AREA"],
      description:
        "The suspended olive tree runs through five storeys. Its organic silhouette plays against the rhythmic geometry of the interior architecture.",
      centerImage:
        "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=1400&q=80&auto=format&fit=crop",
      sideImageLeft:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80&auto=format&fit=crop",
      sideImageRight:
        "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&q=80&auto=format&fit=crop",
      credit: "PHOTOS BY STUDIO NOVAK & E. MARIN",
      ctaLabel: "Learn More",
      ctaHref: "#rooms",
    },
    {
      id: "dining",
      eyebrow: "(HOTEL OBJECTS)",
      index: "02 — Terrace",
      headingLines: ["CHILLY", "FOOD & BAR"],
      description:
        "One of the restaurants of the new Solara Resort on the coast. The venue keeps a casual format, tuned to the pace of the surrounding pine forest and open water.",
      centerImage:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&q=80&auto=format&fit=crop",
      sideImageLeft:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80&auto=format&fit=crop",
      sideImageRight:
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=900&q=80&auto=format&fit=crop",
      credit: "PHOTOS BY STUDIO NOVAK & E. MARIN",
      ctaLabel: "Learn More",
      ctaHref: "#rooms",
    },
  ],
  listingsSection: {
    id: "rooms",
    navLabel: "Rooms & Suites",
    creditLine: "PHOTOS BY STUDIO NOVAK",
  },
  listingsIntro: {
    eyebrow: "(ROOMS)",
    description:
      "Every room at Solara is fitted with air conditioning, a writing desk, a kettle, a minibar, a safe and a flat-screen TV. Bed linen and towels are provided throughout, and a buffet breakfast is served each morning at the resort.",
  },
  listings: [
    {
      id: "king-lake",
      headingLines: ["KING-SIZE BED", "COVE-VIEW ROOM"],
      subheading: "SUIT WITH THE OPEN COVE VIEW",
      image:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80&auto=format&fit=crop",
      price: "$200/day",
      tags: [
        "1 king-size bed",
        "Balcony",
        "Cove view",
        "Flat-screen TV",
        "Air conditioning",
        "Mini-bar",
        "Free wifi",
        "Freestanding tub in the room",
      ],
    },
    {
      id: "private-suite",
      headingLines: ["PRIVATE SUITE", "WITH THE PINE VIEW"],
      subheading: "SUITE FACING THE OLD PINE FOREST",
      image:
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1600&q=80&auto=format&fit=crop",
      price: "$260/day",
      tags: [
        "Private suite",
        "66 m²",
        "Forest view",
        "Ensuite bathroom",
        "Terrace",
        "Coffee machine",
        "King-size bed",
        "Walk-in wardrobe",
      ],
    },
    {
      id: "garden-double",
      headingLines: ["DOUBLE ROOM", "OVERLOOKING THE GARDEN"],
      subheading: "QUIET ROOM ABOVE THE COURTYARD",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&q=80&auto=format&fit=crop",
      price: "$170/day",
      tags: [
        "2 single beds",
        "Garden view",
        "Work desk",
        "Air conditioning",
        "Safe",
        "Free wifi",
        "Rain shower",
        "Daily housekeeping",
      ],
    },
    {
      id: "penthouse",
      headingLines: ["ROOFTOP PENTHOUSE", "WITH PRIVATE TERRACE"],
      subheading: "TOP-FLOOR SUITE WITH PANORAMIC VIEW",
      image:
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1600&q=80&auto=format&fit=crop",
      price: "$340/day",
      tags: [
        "Private suite",
        "88 m²",
        "Panoramic view",
        "Private terrace",
        "Outdoor jacuzzi",
        "King-size bed",
        "Butler service",
        "Ensuite bathroom",
      ],
    },
  ],
  footer: {
    ctaEyebrow: "(READY WHEN YOU ARE)",
    ctaHeading: "PLAN YOUR STAY AT SOLARA",
    ctaButton: "Book Now",
    address: "14 Cove Road, Solara Bay",
    phone: "+1 (415) 555-0148",
    email: "stay@solarahotel.example",
    links: [
      { label: "Rooms & Suites", href: "#rooms" },
      { label: "Guest Areas", href: "#experience" },
      { label: "Food & Bar", href: "#dining" },
    ],
    social: ["Instagram", "Pinterest", "LinkedIn"],
    copyright: `© ${new Date().getFullYear()} Solara Hotel. All rights reserved.`,
  },
};
