import type { SiteContent } from "../types";

export const garageSite: SiteContent = {
  typeLabel: "Auto Garage",
  theme: {
    accent: "#b5651d",
  },
  brand: {
    name: "TORQUE HOUSE GARAGE",
    shortName: "Torque House",
    established: "TORQUE HOUSE GARAGE, EST. 2011",
    tagline:
      "Torque House Garage is a five-bay independent shop staffed by ASE-certified mechanics. Every job comes with a written estimate before we touch the car, and a 12-month warranty on parts and labor.",
  },
  nav: {
    menu: "Menu",
    secondaryLabel: "Book a Service",
    secondaryHref: "#services",
    cta: "Book Now",
    ctaHref: "#footer",
    links: [
      { label: "Service Menu", href: "#services" },
      { label: "Our Workshop", href: "#workshop" },
      { label: "Diagnostics", href: "#diagnostics" },
      { label: "Contact", href: "#footer" },
    ],
  },
  hero: {
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=2000&q=80&auto=format&fit=crop",
    title: "TORQUE HOUSE GARAGE",
    caption:
      "Torque House runs five service bays out of a converted 1960s workshop downtown. Every car gets a written estimate before any work starts, and every repair is backed by a 12-month parts and labor warranty.",
  },
  search: {
    fields: [
      {
        label: "Service",
        placeholder: "Select service",
        options: ["Oil Change", "Brake Service", "Full Inspection", "Tire Rotation"],
      },
      {
        label: "Vehicle Type",
        placeholder: "Select vehicle",
        options: ["Sedan", "SUV", "Truck", "EV / Hybrid"],
      },
      {
        label: "Preferred Date",
        placeholder: "Select date",
        options: ["Mon, Aug 10", "Wed, Aug 12", "Fri, Aug 14"],
      },
    ],
    cta: "Book Service",
  },
  features: [
    {
      id: "workshop",
      eyebrow: "(GARAGE OBJECTS)",
      index: "01 — Workshop",
      headingLines: ["FULL-SERVICE", "WORKSHOP FLOOR"],
      description:
        "Five lifts, five bays, and a team of six ASE-certified mechanics who each specialize in a different part of the car — from EV drivetrains to classic carburetion.",
      centerImage:
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1400&q=80&auto=format&fit=crop",
      sideImageLeft:
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&q=80&auto=format&fit=crop",
      sideImageRight:
        "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=900&q=80&auto=format&fit=crop",
      credit: "PHOTOS BY STUDIO NOVAK & E. MARIN",
      ctaLabel: "Meet the Team",
      ctaHref: "#services",
    },
    {
      id: "diagnostics",
      eyebrow: "(GARAGE OBJECTS)",
      index: "02 — Diagnostics",
      headingLines: ["COMPUTER", "DIAGNOSTICS BAY"],
      description:
        "A dedicated diagnostics bay with dealer-level scan tools, so check-engine lights and sensor faults get an exact answer instead of a guess.",
      centerImage:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80&auto=format&fit=crop",
      sideImageLeft:
        "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=900&q=80&auto=format&fit=crop",
      sideImageRight:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=80&auto=format&fit=crop",
      credit: "PHOTOS BY STUDIO NOVAK & E. MARIN",
      ctaLabel: "See Equipment",
      ctaHref: "#services",
    },
  ],
  listingsSection: {
    id: "services",
    navLabel: "Service Menu",
    creditLine: "PHOTOS BY STUDIO NOVAK",
  },
  listingsIntro: {
    eyebrow: "(SERVICES)",
    description:
      "Every service below includes a free multi-point inspection and a loaner car for jobs over two hours. Parts are OEM or better unless you tell us otherwise, and every job is backed by our 12-month warranty.",
  },
  listings: [
    {
      id: "oil-change",
      headingLines: ["FULL SYNTHETIC", "OIL CHANGE"],
      subheading: "UP TO 5 QUARTS, ALL MAKES",
      image:
        "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=80&auto=format&fit=crop",
      price: "$59",
      tags: [
        "Full synthetic oil",
        "New oil filter",
        "21-point inspection",
        "Fluid top-off",
        "~30 min service",
        "12-month warranty",
      ],
    },
    {
      id: "brake-service",
      headingLines: ["FRONT & REAR", "BRAKE SERVICE"],
      subheading: "PADS, ROTORS, FULL INSPECTION",
      image:
        "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1600&q=80&auto=format&fit=crop",
      price: "$189",
      tags: [
        "OEM-spec pads",
        "Rotor resurfacing or replacement",
        "Brake fluid check",
        "Caliper inspection",
        "12-month warranty",
      ],
    },
    {
      id: "diagnostic-scan",
      headingLines: ["COMPUTER", "DIAGNOSTIC SCAN"],
      subheading: "CHECK ENGINE & SENSOR FAULTS",
      image:
        "https://images.unsplash.com/photo-1632823469850-2f77dd9c7f93?w=1600&q=80&auto=format&fit=crop",
      price: "$79",
      tags: [
        "Dealer-level scan tool",
        "Full fault code readout",
        "Written diagnosis",
        "Applied to repair if booked",
        "~45 min service",
      ],
    },
    {
      id: "full-inspection",
      headingLines: ["FULL VEHICLE", "INSPECTION"],
      subheading: "SAFETY, EMISSIONS, FLUIDS",
      image:
        "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=1600&q=80&auto=format&fit=crop",
      price: "$99",
      tags: [
        "50-point checklist",
        "Brakes, suspension & tires",
        "Fluid & belt inspection",
        "Emissions pre-check",
        "Printed report",
      ],
    },
  ],
  footer: {
    ctaEyebrow: "(READY WHEN YOU ARE)",
    ctaHeading: "BOOK YOUR NEXT SERVICE AT TORQUE HOUSE",
    ctaButton: "Book a Service",
    address: "77 Industrial Row, Millbrook District",
    phone: "+1 (415) 555-0161",
    email: "service@torquehousegarage.example",
    links: [
      { label: "Service Menu", href: "#services" },
      { label: "Our Workshop", href: "#workshop" },
      { label: "Diagnostics", href: "#diagnostics" },
    ],
    social: ["Instagram", "Facebook", "LinkedIn"],
    copyright: `© ${new Date().getFullYear()} Torque House Garage. All rights reserved.`,
  },
};
