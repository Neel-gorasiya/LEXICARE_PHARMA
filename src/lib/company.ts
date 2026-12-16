// Company facts, taken from www.lexicarepharma.com (company profile and contact pages).
export const company = {
  name: "Lexicare Pharma Pvt. Ltd.",
  shortName: "Lexicare Pharma",
  url: "https://www.lexicarepharma.com",
  established: "2005",
  email: "info@lexicarepharma.com",
  phone: { label: "+91 98984 58850", href: "tel:+919898458850" },
  otherPhones: [
    { label: "+91 93281 93001", href: "tel:+919328193001" },
    { label: "+91 79909 01405", href: "tel:+917990901405" },
  ],
  gst: "24AACCL0240Q1ZK",
  facebook: "https://www.facebook.com/Lexicare-Pharma-Pvt-Ltd-818087265216883/",
};

export type Office = { title: string; lines: string[]; mapQuery: string };

export const offices: Office[] = [
  {
    title: "Registered office",
    lines: [
      "No. U-3, Shree Gokulam Arcade",
      "Rajpipla, GIDC",
      "Ankleshwar 393002",
      "Gujarat, India",
    ],
    mapQuery: "Lexicare Pharma Pvt Ltd, Ankleshwar, Gujarat",
  },
  {
    title: "Corporate office",
    lines: [
      "104, Sunrise Commercial Center",
      "Near Savji Korat Bridge, Lajamni Chowk",
      "Mota Varacha, Surat 394101",
      "Gujarat, India",
    ],
    mapQuery: "Lajamni Chowk, Mota Varacha, Surat 394101",
  },
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; note: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Company profile", href: "/about", note: "Who we are and what we make" },
      { label: "Mission, vision and values", href: "/about#mission", note: "How we do business" },
      { label: "Global presence", href: "/global-presence", note: "Export and international inquiries" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Nutraceutical products", href: "/products/nutraceutical", note: "Softgels, tablets, syrups, gummies" },
      { label: "Ayurvedic products", href: "/products/ayurvedic", note: "Tablets, capsules, syrups, creams" },
    ],
  },
  {
    label: "Manufacturing",
    href: "/manufacturing",
    children: [
      { label: "Capabilities", href: "/manufacturing", note: "Dosage forms, departments and packing" },
      { label: "Third-party manufacturing", href: "/manufacturing#third-party", note: "Production under your label" },
      { label: "Research and development", href: "/manufacturing#research", note: "Products built to a requirement" },
    ],
  },
  { label: "Certification", href: "/certification" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];
