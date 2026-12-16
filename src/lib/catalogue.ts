import type { StaticImageData } from "next/image";
import softgelsGolden from "@/images/softgels-golden.jpg";
import softgelsLight from "@/images/softgels-light.jpg";
import tabletsWhite from "@/images/tablets-white.jpg";
import syrup from "@/images/syrup.jpg";
import effervescent from "@/images/effervescent.jpg";
import gummies from "@/images/gummies.jpg";
import mortarHerbs from "@/images/mortar-herbs.jpg";
import herbalCapsules from "@/images/herbal-capsules.jpg";
import spiceSpoons from "@/images/spice-spoons.jpg";

export type SegmentSlug = "nutraceutical" | "ayurvedic";

export type Segment = {
  slug: SegmentSlug;
  label: string;
  name: string;
  title: string;
  summary: string;
  intro: string;
  image: StaticImageData;
  imageAlt: string;
  forms: string[];
  /** Photographs for the range page. `form` names the dosage form a picture shows, if it shows one. */
  pictures: { image: StaticImageData; alt: string; span: string; form?: string }[];
  /** Forms without a photograph, listed below the pictures. */
  otherForms: string[];
};

// Dosage forms are the ones the official website lists for each range.
export const segments: Record<SegmentSlug, Segment> = {
  nutraceutical: {
    slug: "nutraceutical",
    label: "Nutraceutical",
    name: "Nutraceutical Products",
    title: "Nutraceutical products",
    summary: "Dietary and food supplements in softgel, tablet, liquid and chewable forms.",
    intro:
      "Dietary and food supplements, made under the Lexicare label and for companies that sell under their own.",
    image: softgelsGolden,
    imageAlt: "Golden softgel capsules beside an open glass jar",
    forms: ["Softgel capsules", "Tablets", "Capsules", "Syrups", "Effervescent tablets", "Gummies"],
    pictures: [
      { form: "Softgel capsules", image: softgelsLight, alt: "Clear softgel capsules on a white surface", span: "lg:col-span-7" },
      { form: "Tablets and capsules", image: tabletsWhite, alt: "White tablets on a pale blue surface", span: "lg:col-span-5" },
      { form: "Syrups", image: syrup, alt: "Bottles of amber syrup", span: "lg:col-span-4" },
      { form: "Effervescent tablets", image: effervescent, alt: "An effervescent tablet dissolving in a glass of water", span: "lg:col-span-4" },
      { form: "Gummies", image: gummies, alt: "Red gummies spilling from an unlabelled jar", span: "lg:col-span-4" },
    ],
    otherForms: [],
  },
  ayurvedic: {
    slug: "ayurvedic",
    label: "Ayurvedic",
    name: "Ayurvedic Products",
    title: "Ayurvedic products",
    summary: "Herbal and ayurvedic preparations as tablets, capsules, syrups, tonics and creams.",
    intro:
      "Herbal and ayurvedic preparations in modern dosage forms, for the Indian market and for export.",
    image: mortarHerbs,
    imageAlt: "Fresh green herbs in a stone mortar with a pestle",
    forms: ["Tablets", "Capsules", "Syrups", "Tonics", "Creams"],
    pictures: [
      { form: "Capsules", image: herbalCapsules, alt: "Herbal capsules with ginkgo leaves on marble", span: "lg:col-span-7" },
      { image: spiceSpoons, alt: "Wooden spoons of ground turmeric and spices", span: "lg:col-span-5" },
    ],
    otherForms: ["Tablets", "Syrups", "Tonics", "Creams"],
  },
};

export const segmentList = Object.values(segments);

/** `fit` holds the object-fit classes: some pack shots are cut-outs on white, others are wide photographs. */
export type Picture = { image: StaticImageData; alt: string; fit: string };

/** What a catalogue card shows. */
export type Product = {
  slug: string;
  name: string;
  form: string;
  pictures?: Picture[];
};

/** A full product page. The records are in the database (see products.ts). */
export type ProductRecord = Product & {
  segment: SegmentSlug;
  category: string;
  moq: string;
  pictures: Picture[];
  about?: string;
  ingredients?: string[];
  specification: [term: string, value: string][];
  trade: [term: string, value: string][];
  questions?: [question: string, answer: string][];
  /** The old-site page the record was copied from. Kept for checking, never shown. */
  source: string;
};

export const categorySlug = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
