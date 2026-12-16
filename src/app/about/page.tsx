import type { Metadata } from "next";
import { ArrowLink, InquiryBand, PageHero, Photo } from "@/components/ui";
import { company, offices } from "@/lib/company";
import facade from "@/images/plant/building-facade.jpg";
import granulationRoom from "@/images/plant/granulation-room-wide.jpg";
import port from "@/images/port.jpg";

export const metadata: Metadata = {
  title: "Company profile",
  description:
    "Lexicare Pharma Pvt. Ltd., established in 2005 in Ankleshwar, Gujarat: a manufacturer, third-party manufacturer and exporter of nutraceutical and ayurvedic products.",
  alternates: { canonical: "/about" },
};

const record = [
  ["Legal name", company.name],
  ["Established", company.established],
  ["Nature of business", "Manufacturer, third-party manufacturer, supplier and exporter"],
  ["Registered office", offices[0].lines.join(", ")],
  ["Corporate office", offices[1].lines.join(", ")],
  ["GST number", company.gst],
];

const values = [
  ["Integrity", "We do business by clear principles and keep to them."],
  ["Mutual respect", "Clients, colleagues and partners are dealt with fairly."],
  ["Transparency", "Clients can see how an order is handled and on what terms."],
  ["Honesty", "We say plainly what we can make and what we cannot."],
  ["Punctuality", "Work is planned so that orders meet the agreed timeline."],
];

export default function About() {
  return (
    <>
      <PageHero
        title="A pharmaceutical manufacturer and exporter since 2005"
        lead="Lexicare Pharma Pvt. Ltd. is based in Ankleshwar, Gujarat. We make products under our own label and for other companies."
        trail={[{ label: "About us" }]}
        image={facade}
        imageAlt="The Lexicare Pharma Pvt. Ltd. building, with the company logo on its front"
        position="50% 30%"
      />

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2 className="t-h2">Company introduction</h2>
            <p className="t-lead mt-6 text-ink">
              Lexicare Pharma is a third-party manufacturer, label manufacturer and exporter of nutraceutical, ayurvedic,
              pharmaceutical and veterinary products.
            </p>
            <p className="mt-5">
              The company produces its own line and also manufactures for international companies in the pharmaceutical
              industry that sell under their own names. Research, quality control, production, packaging, warehousing and
              accounts each work as a separate division, run by qualified staff.
            </p>
            <p className="mt-5">
              Our export team prepares the commercial and customs documents for each consignment and works with a freight
              forwarding agency to deliver it.
            </p>
          </div>
          <dl className="self-start border-t-2 border-brand lg:col-span-5 lg:col-start-8">
            {record.map(([term, detail]) => (
              <div key={term} className="grid gap-x-6 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                <dt>{term}</dt>
                <dd className="font-medium text-ink">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-4">Background and business philosophy</h2>
          <div className="gap-10 lg:col-span-8 lg:columns-2 [&>p]:mb-5 [&>p]:break-inside-avoid">
            <p>
              Established in 2005, Lexicare has supplied pharmaceutical and nutraceutical products to overseas clients for
              more than a decade. In that time the team has put every part of exporting into a set procedure, from the
              shipping method and delivery terms to the mode of payment.
            </p>
            <p>
              Our business policy rests on transparency. Clients should be able to deal with us without difficulty, know
              where their order stands, and receive products that meet the requirement they gave us.
            </p>
            <p>
              We rely on people who know their work: production heads, quality controllers, R&amp;D staff and packers. Each
              order is carried out to a plan, so that the customer&rsquo;s demand is met on the timeline given.
            </p>
          </div>
        </div>
      </section>

      <section id="mission" className="on-dark bg-brand text-white">
        <div className="wrap grid lg:grid-cols-2">
          <div className="py-14 lg:py-24 lg:pe-16">
            <h2 className="text-lg font-semibold text-white">Mission</h2>
            <p className="mt-4 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] leading-snug font-medium tracking-[-0.012em] text-balance">
              To serve our clients with safe and reliable products, made to the requirement they bring us.
            </p>
          </div>
          <div className="border-t border-white/30 py-14 lg:border-t-0 lg:border-s lg:py-24 lg:ps-16">
            <h2 className="text-lg font-semibold text-white">Vision</h2>
            <p className="mt-4 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] leading-snug font-medium tracking-[-0.012em] text-balance">
              To keep the Lexicare name well regarded in international markets through the quality of what we supply.
            </p>
          </div>
        </div>
      </section>

      <section id="values" className="section">
        <div className="wrap">
          <h2 className="t-h2">Company values</h2>
          <dl className="mt-10 grid gap-x-8 border-t border-line lg:mt-12 lg:grid-cols-5 lg:border-t-0">
            {values.map(([name, text]) => (
              <div key={name} className="border-b border-line py-6 lg:border-t-2 lg:border-b-0 lg:border-t-brand">
                <dt className="t-h3">{name}</dt>
                <dd className="mt-2">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Photo
            src={granulationRoom}
            alt="Lexicare granulation room with a multimill, fluid bed dryer, rapid mixer granulator and vibro sifter"
            caption="The granulation room at our plant"
            position="50% 60%"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-72 sm:h-96 lg:col-span-6 lg:h-[32rem]"
          />
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="t-h2">Manufacturing, for ourselves and for others</h2>
            <p className="mt-5">
              The plant at Ankleshwar handles production, testing and packing for nutraceutical and ayurvedic products in
              several dosage forms, including softgels, tablets, capsules and syrups.
            </p>
            <h3 className="t-h3 mt-8">Third-party manufacturing</h3>
            <p className="mt-2">
              We act as a third-party or label manufacturer for companies that want a product made under their own brand.
              Our R&amp;D team can develop the formulation to the client&rsquo;s requirement.
            </p>
            <ArrowLink href="/manufacturing" className="mt-5 text-brand">
              Manufacturing capabilities
            </ArrowLink>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy text-brand-pale">
        <div className="on-dark wrap grid lg:min-h-[32rem] lg:grid-cols-12 lg:items-center">
          <div className="py-14 lg:col-span-5 lg:py-20">
            <h2 className="t-h2 text-white">International business</h2>
            <p className="mt-5">
              Overseas clients come to Lexicare both for finished products and to have their own manufactured. We prepare
              the pro-forma and commercial invoices, start production once the purchase order is received, and submit the
              documents needed for customs clearance.
            </p>
            <ArrowLink href="/global-presence" className="mt-5 text-white">
              Global presence
            </ArrowLink>
          </div>
        </div>
        <Photo
          src={port}
          alt="Cargo ship being loaded at a container terminal, seen from above"
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[52%]"
        />
      </section>

      <InquiryBand
        title="Talk to our business development team"
        text="For product supply, third-party manufacturing or export, send us your requirement."
      />
    </>
  );
}
