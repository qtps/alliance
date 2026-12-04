export const homeNavigation = [
  { label: "Home", href: "/", current: true },
  { label: "About Us", href: "/about-us", current: false },
  { label: "Buying House", href: "/buying-house", current: false },
  { label: "Factory & Machinery", href: "/factory-machinery", current: false },
] as const;

export const homePageContent = {
  brand: ["ALLIANCE", "SOURCING BD"],
  contactHref: "/contact-us",
  heroLabel: "House Of Fashion Stitching",
  learnMoreHref: "/about-us",
} as const;
