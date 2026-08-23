export type NavigationItem = {
  label: string;
  href: `/${string}` | "/";
};

export const primaryNavigation: NavigationItem[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Get involved", href: "/get-involved" },
  { label: "Impact", href: "/impact" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
];

export const audienceNavigation: NavigationItem[] = [
  { label: "Volunteers", href: "/volunteers" },
  { label: "Businesses", href: "/businesses" },
  { label: "Organizations", href: "/organizations" },
  { label: "Schools", href: "/schools" },
];

export const utilityNavigation: NavigationItem[] = [
  { label: "Download", href: "/download" },
];
