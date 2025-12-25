export type NavLink = {
  title: string;
  href: string;
  external?: boolean;
};

export const navLinks: NavLink[] = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export const footerLinks = {
  company: [
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
  ],
  services: [
    { title: "Services", href: "/services" },
  ],
  connect: [
    { title: "Instagram", href: "#" },
    { title: "LinkedIn", href: "#" },
    { title: "Twitter", href: "#" },
  ],
};
