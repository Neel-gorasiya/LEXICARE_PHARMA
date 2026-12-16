import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { ArrowLink, ButtonLink, Photo } from "@/components/ui";
import { WorldMap } from "@/components/world-map";
import { company } from "@/lib/company";
import { segments } from "@/lib/catalogue";
import facade from "@/images/plant/building-facade.jpg";
import corridor from "@/images/plant/corridor-goods-lift.jpg";
import rapidMixer from "@/images/plant/rapid-mixer-granulator.jpg";
import blisterMachine from "@/images/plant/blister-packing-machine.jpg";
import microscope from "@/images/microscope-detail.jpg";
import softgelsBlue from "@/images/softgels-blue.jpg";
import softgelsGolden from "@/images/softgels-golden.jpg";
import mortarHerbs from "@/images/mortar-herbs.jpg";

const facts = [
  { term: "Established", detail: company.established },
  { term: "Based in", detail: "Ankleshwar, Gujarat" },
  { term: "Business", detail: "Manufacturer and exporter" },
];

// From the old site's "primary competitive advantages".
const goals = [
  { title: "Quality you can check", text: "Every product is tested on critical quality parameters, and its samples are verified before it is packed." },
  { title: "Delivery on time", text: "Each order is planned against the timeline the client gives us." },
  { title: "Cost-effective", text: "Production, packing and export are handled in one place, so clients deal with one supplier." },
  { title: "Easy terms", text: "Shipping method, delivery terms and payment mode are agreed at the start of every order." },
];

const reasons = [
  {
    title: "Your label or ours",
    text: "We produce our own line and manufacture for other companies as a third-party and label manufacturer.",
  },
  {
    title: "Departments under one organisation",
    text: "Research, quality control, production, packaging and warehousing each have their own division and qualified staff.",
  },
  {
    title: "Samples checked before packing",
    text: "Products go to packaging once their samples are verified. Packaging material and labels are inspected as well.",
  },
  {
    title: "Export documents prepared in-house",
    text: "Our team prepares the invoices and customs clearance papers, and ships with a freight forwarding partner.",
  },
  {
    title: "Clear terms from the start",
    text: "Shipping method, delivery terms and payment mode are set out as part of every export order.",
  },
];

const checks = [
  { title: "Test", text: "Products are tested regularly on critical quality parameters, using analytical equipment." },
  { title: "Verify", text: "Samples are verified before a product moves to packaging." },
  { title: "Pack", text: "Verified products are packed in the form the order calls for." },
  { title: "Inspect", text: "Packaging material and labelling are inspected before dispatch." },
];

function SegmentPanel({
  segment,
  image,
  position,
  className,
  sizes,
}: {
  segment: (typeof segments)["nutraceutical"];
  image: typeof softgelsGolden;
  position?: string;
  className: string;
  sizes: string;
}) {
  return (
    <Link href={`/products/${segment.slug}`} className={`group flex flex-col ${className}`}>
      <span className="relative block h-72 overflow-hidden bg-mist-deep sm:h-96 lg:h-[30rem]">
        <Image
          src={image}
          alt={segment.imageAlt}
          fill
          placeholder="blur"
          sizes={sizes}
          style={{ objectPosition: position }}
          className="object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.03]"
        />
      </span>
      <span className="mt-6 flex items-center justify-between gap-4">
        <h3 className="t-h3 !text-2xl group-hover:text-brand">{segment.name}</h3>
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-brand text-brand transition-colors group-hover:bg-brand group-hover:text-white">
          <ArrowRight aria-hidden className="size-5 rtl:-scale-x-100" />
        </span>
      </span>
      <span className="mt-2 max-w-xl">{segment.summary}</span>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="wrap grid lg:min-h-[min(43rem,calc(100svh-8rem))] lg:grid-cols-12">
          <div className="flex flex-col pt-12 pb-10 lg:col-span-6 lg:pt-20 lg:pe-6 lg:pb-12">
            <h1 className="t-h1 enter">Nutraceutical and ayurvedic manufacturing from Gujarat, India</h1>
            <p className="t-lead enter enter-2 mt-6 max-w-[33rem]">
              Lexicare Pharma manufactures under its own label and for other companies, and exports to clients overseas.
            </p>
            <div className="enter enter-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact#inquiry">Send an inquiry</ButtonLink>
              <ButtonLink href="/products" style="outline">
                View products
              </ButtonLink>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-[auto_auto_1fr] sm:gap-x-10 lg:mt-auto">
              {facts.map((f) => (
                <div key={f.term}>
                  <dt className="text-[0.9375rem]">{f.term}</dt>
                  <dd className="font-display font-semibold text-ink">{f.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <Photo
          src={facade}
          alt="The Lexicare Pharma Pvt. Ltd. building, with the company logo on its front"
          priority
          position="50% 28%"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="arc-bl unveil ms-[10%] h-72 sm:h-[26rem] lg:absolute lg:inset-y-0 lg:end-0 lg:ms-0 lg:h-auto lg:w-[47.5%]"
        />
      </section>

      {/* Company overview */}
      <section className="section bg-mist">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <h2 className="t-h2 lg:col-span-5">An overview</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-lead text-ink">
              Lexicare Pharma Pvt. Ltd. was established in 2005 in Ankleshwar, Gujarat, with a corporate office in Surat. We
              manufacture nutraceutical and ayurvedic products, from softgels, capsules and tablets to syrups, effervescent
              tablets and powders, under the Lexicare name and as a third-party and label manufacturer for other companies.
            </p>
            <p className="mt-5">
              Research, quality control, production, packaging, warehousing and accounts each run as a separate division with
              qualified staff. For overseas clients, our team prepares the invoices and customs clearance documents and ships
              through a freight forwarding partner.
            </p>
            <ArrowLink href="/about" className="mt-5 text-brand">
              Read the company profile
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="section">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <h2 className="t-h2 lg:col-span-5">What we work towards</h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="t-lead text-ink">
                To serve our clients with safe and reliable products, made to the requirement they bring us, and to keep the
                Lexicare name well regarded in international markets through the quality of what we supply.
              </p>
              <ArrowLink href="/about#mission" className="mt-5 text-brand">
                Mission, vision and values
              </ArrowLink>
            </div>
          </div>
          <ul className="mt-10 grid border-t border-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {goals.map((g) => (
              <li key={g.title} className="border-line py-7 max-sm:border-b sm:pe-6 lg:not-first:border-s lg:not-first:ps-7">
                <h3 className="t-h3">{g.title}</h3>
                <p className="mt-2">{g.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Business segments */}
      <section className="section border-t border-line">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="t-h2 max-w-xl">Two product ranges</h2>
            <ArrowLink href="/products">See how the ranges are organised</ArrowLink>
          </div>
          <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-8">
            <SegmentPanel
              segment={segments.nutraceutical}
              image={softgelsGolden}
              className="lg:col-span-7"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <SegmentPanel
              segment={segments.ayurvedic}
              image={mortarHerbs}
              position="50% 62%"
              className="lg:col-span-5"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* Why choose Lexicare */}
      <section className="section border-t border-line">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className="t-h2">Why companies choose Lexicare</h2>
              <Photo
                src={corridor}
                alt="Clean corridor of the Lexicare plant with the goods lift and room doors"
                caption="A corridor in our plant"
                position="50% 55%"
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="arc-tr mt-9 hidden h-[26rem] max-w-md lg:block"
              />
            </div>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-6 lg:col-start-7">
            {reasons.map((r) => (
              <li key={r.title} className="flex gap-5 py-7 lg:py-8">
                <span aria-hidden className="cross mt-2" />
                <div>
                  <h3 className="t-h3">{r.title}</h3>
                  <p className="mt-2">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Manufacturing and quality */}
      <section className="relative">
        <Photo
          src={rapidMixer}
          alt="Rapid mixer granulator and blender in the Lexicare granulation room"
          sizes="100vw"
          position="50% 45%"
          className="h-72 sm:h-96 lg:h-[36rem]"
        />
        <div className="wrap relative">
          <div className="on-dark -mt-16 bg-brand p-7 text-white/90 sm:p-10 lg:-mt-64 lg:max-w-[38rem] lg:p-12">
            <h2 className="t-h2 text-white">Manufacturing and quality run side by side</h2>
            <p className="mt-4">
              Production, quality control, packaging and warehousing are separate divisions. A product passes through four
              stages of checking on its way from one to the next.
            </p>
            <ArrowLink href="/manufacturing" className="mt-4 text-white">
              Manufacturing capabilities
            </ArrowLink>
          </div>
          <ol className="grid border-line pt-6 pb-16 sm:grid-cols-2 lg:grid-cols-4 lg:pt-12 lg:pb-24">
            {checks.map((c, i) => (
              <li key={c.title} className="border-line py-6 max-sm:border-b sm:pe-6 lg:not-first:border-s lg:not-first:ps-7">
                <h3 className="t-h3 flex items-baseline gap-3">
                  <span className="text-brand">{i + 1}</span>
                  {c.title}
                </h3>
                <p className="mt-2">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Plant tour video preview */}
      <section className="section border-t border-line">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="t-h2">Inside Lexicare Pharma</h2>
            <p className="mt-5">
              A six-minute video tour of our plant, from raw material dispensing and granulation to tablets, capsules,
              packing and the laboratory.
            </p>
            <ArrowLink href="/manufacturing#plant-tour" className="mt-5 text-brand">
              Watch the plant tour
            </ArrowLink>
          </div>
          <Link
            href="/manufacturing#plant-tour"
            aria-label="Watch the plant tour video on the manufacturing page"
            className="group relative block aspect-video overflow-hidden bg-navy lg:col-span-7"
          >
            <Image
              src={blisterMachine}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-[scale] duration-700 ease-brand group-hover:scale-[1.03]"
            />
            <span aria-hidden className="absolute inset-0 bg-navy/30 transition-colors group-hover:bg-navy/20" />
            <span aria-hidden className="absolute inset-0 grid place-items-center">
              <span className="grid size-20 place-items-center rounded-full bg-white text-brand shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="ms-1 size-8 fill-current" />
              </span>
            </span>
            <span aria-hidden className="absolute bottom-4 start-4 bg-navy/80 px-3 py-1 font-display text-[0.9375rem] font-semibold text-white">
              5:53
            </span>
          </Link>
        </div>
      </section>

      {/* Research and development */}
      <section className="relative overflow-hidden bg-mist">
        <div className="wrap grid lg:min-h-[34rem] lg:grid-cols-12 lg:items-center">
          <div className="order-2 py-12 lg:order-none lg:col-span-5 lg:col-start-8 lg:py-20">
            <h2 className="t-h2">Research that starts from your requirement</h2>
            <p className="mt-5">
              Our R&amp;D team develops products to a client&rsquo;s own specification: the dosage form, the composition and
              the pack. The work is ongoing, with existing formulations reviewed and improved as well as new ones prepared.
            </p>
            <ArrowLink href="/manufacturing#research" className="mt-5 text-brand">
              How product development works
            </ArrowLink>
          </div>
        </div>
        <Photo
          src={microscope}
          alt="Gloved hand placing a slide under a laboratory microscope"
          sizes="(min-width: 1024px) 54vw, 100vw"
          className="arc-tr me-[10%] h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:start-0 lg:me-0 lg:h-auto lg:w-[53%]"
        />
      </section>

      {/* Global presence */}
      <section className="on-dark section overflow-hidden bg-navy text-brand-pale">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <h2 className="t-h2 text-white lg:col-span-6">Made in Ankleshwar, shipped overseas</h2>
            <div className="lg:col-span-5 lg:col-start-8">
              <p>
                We have supplied overseas clients for more than a decade. We handle the order from
                pro-forma invoice to customs clearance, and a freight forwarding partner carries it to its destination.
              </p>
              <ArrowLink href="/global-presence" className="mt-4 text-white">
                Exporting with Lexicare
              </ArrowLink>
            </div>
          </div>
          <WorldMap className="mt-10 text-white lg:mt-14" />
        </div>
      </section>

      {/* Inquiry */}
      <section className="relative overflow-hidden bg-[#c9cbd6]">
        <Photo
          src={softgelsBlue}
          alt=""
          sizes="100vw"
          position="0% 92%"
          className="h-64 sm:h-80 max-xl:[&_img]:object-[0%_40%]! xl:absolute xl:inset-0 xl:h-auto"
        />
        <div className="wrap relative grid py-12 xl:min-h-[34rem] xl:grid-cols-12 xl:items-center xl:py-20">
          <div className="max-w-2xl xl:col-span-5 xl:col-start-8">
            <h2 className="t-h2">Tell us what you need made</h2>
            <p className="mt-4 text-ink">
              Send the product, the dosage form, the quantity and the destination. Our business development team will reply
              with the next steps.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact#inquiry">Send an inquiry</ButtonLink>
              <a
                href={company.phone.href}
                className="inline-flex min-h-12 items-center justify-center rounded-ctl px-4 font-display font-semibold text-brand-dark hover:underline"
              >
                {company.phone.label}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
