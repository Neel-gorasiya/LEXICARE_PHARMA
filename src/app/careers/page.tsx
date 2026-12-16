import type { Metadata } from "next";
import { ButtonLink, PageHero, Photo } from "@/components/ui";
import { ResumeForm } from "@/components/resume-form";
import { company } from "@/lib/company";
import labTechnician from "@/images/lab-technician.jpg";
import teamBlister from "@/images/plant/team-blister-machine.jpg";

export const metadata: Metadata = {
  title: "Careers",
  description: "Working at Lexicare Pharma in Gujarat: areas of work, openings and how to send your resume.",
  alternates: { canonical: "/careers" },
};

const areas = [
  ["Production", "Making products in their dosage form, to plan."],
  ["Quality control", "Testing samples and inspecting packaging and labels."],
  ["Research and development", "Developing new products and upgrading existing ones."],
  ["Packaging and warehouse", "Packing, labelling, storing and preparing goods for dispatch."],
  ["Export and business development", "Client inquiries, invoices and customs documents."],
];

export default function Careers() {
  return (
    <>
      <PageHero
        title="Work at Lexicare Pharma"
        lead="Our work is carried by production heads, quality controllers, R&D staff and packers. Tell us where you would fit."
        trail={[{ label: "Careers" }]}
        image={labTechnician}
        imageAlt="Laboratory technician in a white coat looking into a microscope"
        position="50% 28%"
      >
        <ButtonLink href="#apply">Send your resume</ButtonLink>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-4">Company culture</h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="t-lead text-ink">
              The values we ask of our people are the ones we hold to with clients: integrity, mutual respect, transparency,
              honesty and punctuality.
            </p>
            <p className="mt-5">
              The company has reached this point with the support of its team. Colleagues in different divisions work towards
              the same order, and stand by one another when conditions are difficult.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line lg:grid lg:grid-cols-2">
        <Photo
          src={teamBlister}
          alt="Lexicare staff in hairnets and shoe covers gathered at the blister packing machine"
          caption="Our team at the blister packing machine"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-72 sm:h-96 lg:h-auto"
        />
        <div className="px-[clamp(1.25rem,4vw,3rem)] py-14 lg:py-24 lg:ps-16 xl:pe-[max(3rem,calc((100vw-84rem)/2+3rem))]">
          <h2 className="t-h2">Where you could work</h2>
          <dl className="mt-8 border-t border-line">
            {areas.map(([name, text]) => (
              <div key={name} className="border-b border-line py-4">
                <dt className="font-display font-semibold text-ink">{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="apply" className="section bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Current openings</h2>
            <p className="mt-5">
              No positions are listed at the moment. You can still send your resume for the area you would like to work in.
            </p>
            <p className="mt-5">
              Questions about working here can go to{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand underline">
                {company.email}
              </a>
              .
            </p>
          </div>
          <div className="bg-white p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <h3 className="t-h3 mb-7 !text-2xl">Send your resume</h3>
            <ResumeForm />
          </div>
        </div>
      </section>
    </>
  );
}
