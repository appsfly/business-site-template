import type { SiteContent } from "../types";

export const realEstateSite: SiteContent = {
  typeLabel: "Real Estate",
  theme: {
    accent: "#223b52",
  },
  brand: {
    name: "MERIDIAN PROPERTIES",
    shortName: "Meridian",
    established: "MERIDIAN PROPERTIES, EST. 2015",
    tagline:
      "Meridian Properties is a boutique brokerage representing a small, curated set of homes at any given time. Every listing is walked, photographed, and priced by the same two people who answer the phone.",
  },
  nav: {
    menu: "Menu",
    secondaryLabel: "Schedule a Viewing",
    secondaryHref: "#listings",
    cta: "List With Us",
    ctaHref: "#footer",
    links: [
      { label: "Current Listings", href: "#listings" },
      { label: "Neighborhoods", href: "#neighborhoods" },
      { label: "Interiors", href: "#interiors" },
      { label: "Contact", href: "#footer" },
    ],
  },
  hero: {
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=2000&q=80&auto=format&fit=crop",
    title: "MERIDIAN PROPERTIES",
    caption:
      "Meridian works across three neighborhoods on the west side of the city. Every home we list is shown by appointment, walked in person, and priced against what's actually sold nearby — not just what's listed.",
  },
  search: {
    fields: [
      {
        label: "Location",
        placeholder: "Select area",
        options: ["Downtown", "Coastal Ridge", "Hillside Estates"],
      },
      {
        label: "Property Type",
        placeholder: "Select type",
        options: ["House", "Condo", "Townhouse"],
      },
      {
        label: "Price Range",
        placeholder: "Select budget",
        options: ["$300k – $500k", "$500k – $900k", "$900k+"],
      },
    ],
    cta: "Search",
  },
  features: [
    {
      id: "neighborhoods",
      eyebrow: "(PROPERTY OBJECTS)",
      index: "01 — Exteriors",
      headingLines: ["CURATED", "NEIGHBORHOODS"],
      description:
        "Downtown, Coastal Ridge, and Hillside Estates: three neighborhoods, each with its own architecture, school zoning, and commute pattern, and each one we know block by block.",
      centerImage:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=80&auto=format&fit=crop",
      sideImageLeft:
        "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=900&q=80&auto=format&fit=crop",
      sideImageRight:
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=900&q=80&auto=format&fit=crop",
      credit: "PHOTOS BY STUDIO NOVAK & E. MARIN",
      ctaLabel: "Explore Areas",
      ctaHref: "#listings",
    },
    {
      id: "interiors",
      eyebrow: "(PROPERTY OBJECTS)",
      index: "02 — Interiors",
      headingLines: ["DESIGN-LED", "INTERIORS"],
      description:
        "Every listing is staged and shot the same way, so buyers can compare kitchens, light, and layout across properties instead of judging by photography alone.",
      centerImage:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80&auto=format&fit=crop",
      sideImageLeft:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&q=80&auto=format&fit=crop",
      sideImageRight:
        "https://images.unsplash.com/photo-1592595896616-c37162298647?w=900&q=80&auto=format&fit=crop",
      credit: "PHOTOS BY STUDIO NOVAK & E. MARIN",
      ctaLabel: "See Interiors",
      ctaHref: "#listings",
    },
  ],
  listingsSection: {
    id: "listings",
    navLabel: "Current Listings",
    creditLine: "PHOTOS BY STUDIO NOVAK",
  },
  listingsIntro: {
    eyebrow: "(LISTINGS)",
    description:
      "All current listings are shown by appointment only. Reach out through the contact details below to arrange a viewing or to ask about a property that isn't on the market yet.",
  },
  listings: [
    {
      id: "hillside-family-home",
      headingLines: ["MODERN HILLSIDE", "FAMILY HOME"],
      subheading: "4 BED, HILLSIDE ESTATES",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80&auto=format&fit=crop",
      price: "$875,000",
      tags: [
        "4 bedrooms",
        "3 bathrooms",
        "Open-plan kitchen",
        "Private pool",
        "2-car garage",
        "0.4 acre lot",
      ],
    },
    {
      id: "downtown-loft",
      headingLines: ["DOWNTOWN LOFT", "WITH SKYLINE VIEW"],
      subheading: "2 BED, DOWNTOWN",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80&auto=format&fit=crop",
      price: "$520,000",
      tags: [
        "2 bedrooms",
        "2 bathrooms",
        "Floor-to-ceiling windows",
        "Rooftop terrace access",
        "In-unit laundry",
        "1 assigned parking space",
      ],
    },
    {
      id: "coastal-cottage",
      headingLines: ["COASTAL RETREAT", "COTTAGE"],
      subheading: "3 BED, COASTAL RIDGE",
      image:
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1600&q=80&auto=format&fit=crop",
      price: "$690,000",
      tags: [
        "3 bedrooms",
        "2 bathrooms",
        "Ocean-facing deck",
        "Renovated 2023",
        "Detached studio",
        "Walk to beach",
      ],
    },
    {
      id: "hillside-townhouse",
      headingLines: ["RENOVATED", "TOWNHOUSE"],
      subheading: "3 BED, HILLSIDE ESTATES",
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=80&auto=format&fit=crop",
      price: "$610,000",
      tags: [
        "3 bedrooms",
        "2.5 bathrooms",
        "New roof & HVAC",
        "Private courtyard",
        "Shared amenity garden",
        "HOA: $180/mo",
      ],
    },
  ],
  footer: {
    ctaEyebrow: "(READY WHEN YOU ARE)",
    ctaHeading: "FIND YOUR NEXT HOME WITH MERIDIAN",
    ctaButton: "Schedule a Viewing",
    address: "48 Ridgeline Ave, Suite 3, Coastal Ridge",
    phone: "+1 (415) 555-0192",
    email: "hello@meridianproperties.example",
    links: [
      { label: "Current Listings", href: "#listings" },
      { label: "Neighborhoods", href: "#neighborhoods" },
      { label: "Interiors", href: "#interiors" },
    ],
    social: ["Instagram", "LinkedIn", "Pinterest"],
    copyright: `© ${new Date().getFullYear()} Meridian Properties. All rights reserved.`,
  },
};
