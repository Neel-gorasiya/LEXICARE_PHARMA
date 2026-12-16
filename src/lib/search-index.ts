export type SearchEntry = { title: string; href: string; text: string };

export const searchIndex: SearchEntry[] = [
  { title: "Company profile", href: "/about", text: "Introduction, background and establishment of Lexicare Pharma" },
  { title: "Mission, vision and values", href: "/about#mission", text: "Business philosophy, integrity, transparency, punctuality" },
  { title: "Products", href: "/products", text: "Nutraceutical and ayurvedic product ranges" },
  { title: "Nutraceutical products", href: "/products/nutraceutical", text: "Softgel capsules, tablets, syrups, effervescent tablets, gummies, dietary supplements" },
  { title: "Ayurvedic products", href: "/products/ayurvedic", text: "Herbal tablets, capsules, syrups, tonics, creams" },
  { title: "Manufacturing capabilities", href: "/manufacturing", text: "Production, dosage forms, departments, packaging, infrastructure" },
  { title: "Third-party manufacturing", href: "/manufacturing#third-party", text: "Label manufacturing, private label, contract production" },
  { title: "Research and development", href: "/manufacturing#research", text: "R&D, product development, formulation" },
  { title: "Certification", href: "/certification", text: "WHO-GMP, HACCP, HALAL certificates, quality control, testing" },
  { title: "Certificates and documents", href: "/certification#certificates", text: "WHO-GMP, HACCP, HALAL, certificate numbers, validity, documentation" },
  { title: "Global presence", href: "/global-presence", text: "Export, shipping, international business, customs" },
  { title: "Careers", href: "/careers", text: "Jobs, openings, working at Lexicare, resume" },
  { title: "Contact us", href: "/contact", text: "Phone, email, address, registered office Ankleshwar, corporate office Surat, map" },
  { title: "Send an inquiry", href: "/contact#inquiry", text: "Inquiry form for products, third-party manufacturing and export" },
];

/** `extra` holds the product entries, which the layout passes in so that product records stay on the server. */
export function searchPages(query: string, extra: SearchEntry[] = []): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return searchIndex.concat(extra).filter((e) => {
    const hay = `${e.title} ${e.text}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
