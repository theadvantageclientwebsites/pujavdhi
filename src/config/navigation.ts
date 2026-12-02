export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Vedic Puja",
    href: "/puja-services/vedic-puja",
    children: [
      { label: "Ganesh Puja", href: "/puja-services/vedic-puja/ganesh-puja" },
      { label: "Rudrabhishek Puja", href: "/puja-services/vedic-puja/rudra-abhishek" },
      { label: "Satyanarayan Vrat Katha", href: "/puja-services/vedic-puja/satyanarayan-katha" },
      { label: "Maha Mrityunjaya Jaap Puja", href: "/puja-services/vedic-puja/maha-mrityunjaya-jaap" },
      { label: "Manglik Dosh Nivaran Puja", href: "/puja-services/vedic-puja/manglik-dosh-nivaran" },
      { label: "Kaal Sarp Dosh Shanti Puja", href: "/puja-services/vedic-puja/kaal-sarp-dosh-nivaran" },
      { label: "Baglamukhi Mata Puja", href: "/puja-services/vedic-puja/baglamukhi-mata-puja" },
      { label: "Navgrah Shanti Puja", href: "/puja-services/vedic-puja/navgrah-shanti-puja" },
      { label: "Pitru Dosh Shanti Puja", href: "/puja-services/vedic-puja/pitra-dosh-nivaran" },
      { label: "Shani Sade Sati Mantra Jaap", href: "/puja-services/vedic-puja/shani-sade-sati-jaap" },
    ],
  },
  {
    label: "Daan Punya",
    href: "/puja-services/daan-punya",
    children: [
      { label: "Brahman Bhoj",                  href: "/contact" },
      { label: "Kumari Kanya Bhoj",             href: "/contact" },
      { label: "Feed Underprivileged Children", href: "/contact" },
      { label: "Feed Cow",                      href: "/contact" },
      { label: "Donate Blanket",                href: "/contact" },
      { label: "Bandar Bhoj",                   href: "/contact" },
    ],
  },
  { label: "Group Puja", href: "/puja-services/group-puja" },
  { label: "Contact Us", href: "/contact" },
];
