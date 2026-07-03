import type { SiteContent } from "./types";
import { hotelSite } from "./sites/hotel";
import { restaurantSite } from "./sites/restaurant";
import { realEstateSite } from "./sites/realEstate";
import { garageSite } from "./sites/garage";

export type SiteType = "hotel" | "restaurant" | "real-estate" | "garage";

const sites: Record<SiteType, SiteContent> = {
  hotel: hotelSite,
  restaurant: restaurantSite,
  "real-estate": realEstateSite,
  garage: garageSite,
};

// Pick which business this site is dressed up as. Easiest ways to switch:
//   1. Append ?site=restaurant (or real-estate / garage / hotel) to the URL.
//   2. Set VITE_SITE_TYPE in a .env file (falls back to "hotel").
function resolveSiteType(): SiteType {
  if (typeof window !== "undefined") {
    const param = new URLSearchParams(window.location.search).get("site");
    if (param && param in sites) return param as SiteType;
  }
  const envType = import.meta.env.VITE_SITE_TYPE as SiteType | undefined;
  if (envType && envType in sites) return envType;
  return "hotel";
}

export const siteType = resolveSiteType();
export const site = sites[siteType];

export const siteOptions: { value: SiteType; label: string }[] = (
  Object.keys(sites) as SiteType[]
).map((value) => ({ value, label: sites[value].typeLabel }));

export const {
  typeLabel,
  theme,
  brand,
  nav,
  hero,
  search,
  features,
  listingsSection,
  listingsIntro,
  listings,
  footer,
} = site;

export type {
  SiteContent,
  Brand,
  NavContent,
  NavLink,
  HeroContent,
  SearchContent,
  SearchField,
  FeatureContent,
  ListingContent,
  ListingsIntro,
  ListingsSection,
  FooterContent,
  ThemeContent,
} from "./types";
