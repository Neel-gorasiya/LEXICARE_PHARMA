import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { OfficeMap } from "@/components/office-map";
import { Breadcrumb } from "@/components/ui";
import { company, offices } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Contact Lexicare Pharma Pvt. Ltd.: registered office in Ankleshwar, corporate office in Surat, phone, email and inquiry form.",
  alternates: { canonical: "/contact" },
};

const help = [
  ["Product inquiries", "Name the product or dosage form, and the quantity you need."],
  ["Third-party manufacturing", "Describe the product and say that it will carry your label."],
  ["Export", "Add the country of delivery and any documents your importer requires."],
];

export default function Contact() {
  return (
    <>
      <section className="bg-mist">
        <div className="wrap grid gap-x-8 pt-6 pb-14 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-5">
            <Breadcrumb trail={[{ label: "Contact us" }]} />
            <h1 className="t-h1 enter mt-4">Contact Lexicare Pharma</h1>
            <p className="t-lead enter enter-2 mt-5 max-w-md">
              Call, write or send the form. Our business development team handles every inquiry.
            </p>
            <dl className="enter enter-3 mt-10 border-t border-brand-pale">
              <div className="border-b border-brand-pale py-5">
                <dt>Phone</dt>
                <dd>
                  <a href={company.phone.href} className="inline-flex min-h-11 items-center font-display text-2xl font-semibold text-brand hover:underline">
                    {company.phone.label}
                  </a>
                </dd>
                <dd className="flex flex-wrap gap-x-6">
                  {company.otherPhones.map((p) => (
                    <a key={p.href} href={p.href} className="inline-flex min-h-11 items-center text-brand hover:underline">
                      {p.label}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="border-b border-brand-pale py-5">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center font-display text-xl font-semibold text-brand hover:underline sm:text-2xl">
                    {company.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div id="inquiry" className="mt-10 scroll-mt-28 bg-white p-6 sm:p-10 lg:col-span-7 lg:mt-12 lg:ms-8">
            <h2 className="t-h3 mb-7 !text-2xl">Send an inquiry</h2>
            <InquiryForm />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-h2">Our offices</h2>
          <div className="mt-10 grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {offices.map((o) => (
              <div key={o.title} className="flex flex-col gap-7">
                <div className="border-t-2 border-brand pt-5">
                  <h3 className="t-h3">{o.title}</h3>
                  <address className="mt-2 not-italic">
                    {o.lines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                </div>
                <OfficeMap office={o} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark section bg-navy text-brand-pale">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="t-h2 text-white">Before you write</h2>
            <p className="mt-4 max-w-md">A few details help us give you a useful first answer.</p>
          </div>
          <dl className="border-t border-white/20 lg:col-span-6 lg:col-start-7">
            {help.map(([name, text]) => (
              <div key={name} className="border-b border-white/20 py-5">
                <dt className="font-display text-lg font-semibold text-white">{name}</dt>
                <dd className="mt-1">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
