export interface Brand {
  name: string;
  shortName: string;
  established: string;
  tagline: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavContent {
  menu: string;
  secondaryLabel: string;
  secondaryHref: string;
  cta: string;
  ctaHref: string;
  links: NavLink[];
}

export interface HeroContent {
  image: string;
  title: string;
  caption: string;
}

export interface SearchField {
  label: string;
  placeholder: string;
  options: string[];
}

export interface SearchContent {
  fields: SearchField[];
  cta: string;
}

export interface FeatureContent {
  id: string;
  eyebrow: string;
  index: string;
  headingLines: string[];
  description: string;
  centerImage: string;
  sideImageLeft: string;
  sideImageRight: string;
  credit: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ListingContent {
  id: string;
  headingLines: string[];
  subheading: string;
  image: string;
  price: string;
  tags: string[];
}

export interface ListingsIntro {
  eyebrow: string;
  description: string;
}

export interface ListingsSection {
  id: string;
  navLabel: string;
  creditLine: string;
}

export interface FooterContent {
  ctaEyebrow: string;
  ctaHeading: string;
  ctaButton: string;
  address: string;
  phone: string;
  email: string;
  links: NavLink[];
  social: string[];
  copyright: string;
}

export interface ThemeContent {
  accent: string;
}

export interface SiteContent {
  typeLabel: string;
  theme: ThemeContent;
  brand: Brand;
  nav: NavContent;
  hero: HeroContent;
  search: SearchContent;
  features: FeatureContent[];
  listingsSection: ListingsSection;
  listingsIntro: ListingsIntro;
  listings: ListingContent[];
  footer: FooterContent;
}
