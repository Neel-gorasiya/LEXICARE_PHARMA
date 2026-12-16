import type { Metadata } from "next";
import Image from "next/image";
import { FileText } from "lucide-react";
import { InquiryBand, PageHero, Photo } from "@/components/ui";
import labCulture from "@/images/lab-culture.jpg";
import labSampling from "@/images/lab-sampling.jpg";
import labRecords from "@/images/lab-records.jpg";
import certWhoGmp from "@/images/cert-who-gmp.jpg";
import certHaccp from "@/images/cert-haccp.jpg";
import certHalal from "@/images/cert-halal.jpg";

export const metadata: Metadata = {
  title: "Certification",
  description:
    "Lexicare Pharma's WHO-GMP, HACCP and HALAL certificates, with issuing body, certificate number and validity, and how products are tested.",
  alternates: { canonical: "/certification" },
};

const scope =
  "Manufacturer, marketer and supplier of nutritional and food supplement products: tablets, capsules, syrups, powders, soft gel capsules, effervescent tablets and gummies";

// Every value below is copied from the certificate PDF in public/certificates.
const certificates = [
  {
    name: "WHO-GMP",
    full: "Good Manufacturing Practice",
    image: certWhoGmp,
    pdf: "/certificates/lexicare-who-gmp.pdf",
    issuer: "U.S. Certification",
    number: "US-MXRT-24-138139",
    issued: "13 June 2024",
    validUntil: "12 June 2027",
    audits: "12 June 2025, 12 June 2026",
    scope: `${scope}.`,
    verify: "www.uscertifications.uk",
  },
  {
    name: "HACCP",
    full: "Hazard Analysis and Critical Control Points",
    image: certHaccp,
    pdf: "/certificates/lexicare-haccp.pdf",
    issuer: "INDCS Certification",
    number: "IND-MSMP-24-2753012",
    issued: "27 March 2024",
    validUntil: "26 March 2027",
    audits: "26 March 2025, 26 March 2026",
    scope: `${scope}.`,
    verify: "www.ug-ac.org",
  },
  {
    name: "HALAL",
    full: "Halal compliance",
    image: certHalal,
    pdf: "/certificates/lexicare-halal.pdf",
    issuer: "U.S. Certification",
    number: "US-MXRA-26-10966",
    issued: "10 April 2026",
    validUntil: "9 April 2029",
    audits: "9 April 2027, 9 April 2028",
    scope: `${scope}, and oral dispersible film.`,
    verify: "www.uscertifications.uk",
  },
];

const process = [
  ["In-process testing", "Products are tested regularly while they are being processed, on critical quality parameters."],
  ["Sample analysis", "Samples are examined in the quality control division with analytical equipment."],
  ["Verification", "The product moves on only when its samples have been verified."],
  ["Packaging check", "Packaging material and labelling are inspected carefully."],
  ["Storage and dispatch", "Finished goods pass to the warehouse and are prepared for shipping."],
];

const documents = [
  ["Pro-forma invoice", "Prepared when your purchase order is received."],
  ["Commercial invoice", "Issued for the goods being shipped."],
  ["Customs clearance documents", "Prepared and submitted by our team for export."],
  ["Product documents", "Tell us what your authority or importer asks for, and we will confirm what can be supplied."],
];

export default function Certification() {
  return (
    <>
      <PageHero
        title="Certification"
        lead="Our WHO-GMP, HACCP and HALAL certificates, and how products are tested, verified and inspected before they leave us."
        trail={[{ label: "Certification" }]}
        image={labCulture}
        imageAlt="Laboratory technician at a microscope behind stacks of culture dishes"
      />

      <section id="certificates" className="section bg-mist">
        <div className="wrap">
          <div className="max-w-3xl">
            <h2 className="t-h2">Certificates</h2>
            <p className="mt-5">
              Lexicare Pharma Pvt. Ltd. holds the certificates below for its registered office in Ankleshwar and corporate
              office in Surat, Gujarat. Each stays valid subject to the issuing body&apos;s surveillance audits. Open a
              certificate to see the full document, or check it with the issuing body.
            </p>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c) => (
              <li key={c.name} className="flex flex-col border border-line bg-white">
                <a
                  href={c.pdf}
                  target="_blank"
                  rel="noopener"
                  className="group block border-b border-line bg-mist-deep p-6"
                  aria-label={`Open the ${c.name} certificate (PDF, opens in a new tab)`}
                >
                  <Image
                    src={c.image}
                    alt=""
                    sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 90vw"
                    placeholder="blur"
                    className="mx-auto h-72 w-auto shadow-sm transition-transform duration-300 group-hover:-translate-y-1 sm:h-80"
                  />
                </a>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="t-h3">{c.name}</h3>
                  <p className="text-[0.9375rem]">{c.full}</p>
                  <dl className="mt-5 border-t border-line text-[0.9375rem]">
                    {[
                      ["Issued by", c.issuer],
                      ["Certificate no.", c.number],
                      ["Certified on", c.issued],
                      ["Valid until", c.validUntil],
                      ["Surveillance audits", c.audits],
                    ].map(([k, v]) => (
                      <div key={k} className="border-b border-line py-2.5">
                        <dt className="font-display text-sm font-semibold text-ink">{k}</dt>
                        <dd className="tabular-nums">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-[0.9375rem]">
                    <span className="font-display font-semibold text-ink">Scope: </span>
                    {c.scope}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-5 text-[0.9375rem]">
                    <a href={c.pdf} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                      <FileText aria-hidden strokeWidth={1.5} className="size-4" />
                      View certificate (PDF)
                    </a>
                    <a href={`https://${c.verify}`} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                      Verify at {c.verify}
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-5 lg:grid-cols-12 lg:gap-8">
          <h2 className="t-h3 lg:col-span-3 lg:pt-3">Quality philosophy</h2>
          <p className="font-display text-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] leading-[1.25] font-medium tracking-[-0.015em] text-balance text-ink lg:col-span-9">
            Our name in international markets rests on the quality of what we supply. Testing is part of production, and a
            product is packed once its samples are verified.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-mist">
        <div className="wrap grid lg:min-h-[34rem] lg:grid-cols-12 lg:items-center">
          <div className="py-14 lg:col-span-5 lg:py-20">
            <h2 className="t-h2">Quality control overview</h2>
            <p className="mt-5">
              Quality control is a division of its own within the facility, alongside production, R&amp;D, packaging and
              warehousing. Its staff use analytical equipment to check products while they are being processed.
            </p>
            <p className="mt-4">
              The same care extends to what surrounds the product: the packaging material it goes into and the label it
              carries.
            </p>
          </div>
        </div>
        <Photo
          src={labSampling}
          alt="Gloved hand loading a sample into a laboratory analyser"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[50%]"
        />
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="t-h2">Testing and inspection process</h2>
              <p className="mt-5">The order in which a product is checked, from processing to dispatch.</p>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {process.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[3.5rem_1fr] border-t border-line py-7 last:border-b sm:grid-cols-[6rem_1fr]">
                <span aria-hidden className="font-display text-4xl leading-none font-medium text-brand-light sm:text-5xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="t-h3">{title}</h3>
                  <p className="mt-2">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Photo
            src={labRecords}
            alt="Technician entering results at a laboratory computer"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="h-72 sm:h-96 lg:col-span-5 lg:h-full lg:min-h-[30rem]"
          />
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="t-h2">Documentation and compliance</h2>
            <p className="mt-5">
              Our team prepares the papers an order needs. Requirements differ from country to country, so please tell us
              early what yours asks for.
            </p>
            <dl className="mt-8 border-t border-line">
              {documents.map(([name, text]) => (
                <div key={name} className="border-b border-line py-4">
                  <dt className="font-display font-semibold text-ink">{name}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <InquiryBand
        title="Have a quality question?"
        text="Send us your specification or documentation requirement before you place an order."
      />
    </>
  );
}
