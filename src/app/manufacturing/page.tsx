import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ArrowLink, ButtonLink, InquiryBand, PageHero, Photo } from "@/components/ui";
import { PlantVideo, type Chapter } from "@/components/plant-video";
import labPair from "@/images/lab-pair.jpg";
import tabletInspection from "@/images/tablet-inspection.jpg";
import granulationRoom from "@/images/plant/granulation-room.jpg";
import rapidMixer from "@/images/plant/rapid-mixer-granulator.jpg";
import multimillDryer from "@/images/plant/multimill-fluid-bed-dryer.jpg";
import sifterKettle from "@/images/plant/vibro-sifter-kettle.jpg";
import tabletPress from "@/images/plant/rotary-tablet-press.jpg";
import coatingPan from "@/images/plant/coating-pan.jpg";
import capsuleStation from "@/images/plant/capsule-filling-station.jpg";
import blisterMachine from "@/images/plant/blister-packing-machine.jpg";
import teamBlister from "@/images/plant/team-blister-machine.jpg";
import corridor from "@/images/plant/corridor-goods-lift.jpg";
import { segments, type SegmentSlug } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Manufacturing capabilities",
  description:
    "Production, quality analysis, packaging, R&D and third-party manufacturing at Lexicare Pharma, Ankleshwar, Gujarat.",
  alternates: { canonical: "/manufacturing" },
};

const ranges: SegmentSlug[] = ["nutraceutical", "ayurvedic"];
const allForms = [...new Set(ranges.flatMap((r) => segments[r].forms))];

const thirdParty = [
  ["Requirement", "You send the product, dosage form, quantity and label you want."],
  ["Development", "Where a formulation is needed, our R&D team develops it to that requirement."],
  ["Order", "On receipt of your purchase order we prepare the invoice and begin production."],
  ["Testing", "Samples are tested and verified before the product goes to packaging."],
  ["Packing", "Products are packed and labelled under your brand, with materials and labels inspected."],
];

const divisions = [
  {
    name: "Production",
    text: "Products are made here in their dosage form.",
    className: "sm:col-span-2 lg:row-span-2 bg-brand text-white/90 [&_h3]:text-white lg:[&_h3]:text-[2rem]",
  },
  { name: "Quality control", text: "Testing with analytical equipment.", className: "bg-mist-deep" },
  { name: "Research and development", text: "New products and improvements.", className: "bg-mist" },
  { name: "Packaging", text: "Packing, labelling and inspection.", className: "bg-mist" },
  { name: "Warehouse", text: "Storage before dispatch.", className: "bg-mist-deep" },
];

// Start times (seconds) of each stage as it appears in the plant tour video.
const tour: Chapter[] = [
  { time: 83, title: "Raw material dispensing", text: "Materials are kept on racks in the store and weighed out in the dispensing room." },
  { time: 106, title: "Sifting and granulation", text: "Powders are sifted, mixed, granulated and dried with the granulation room equipment." },
  { time: 145, title: "Tablets, coating and capsules", text: "Tablet compression, the coating pan and capsule filling, each in a separate room." },
  { time: 203, title: "Packing", text: "Blister packing and sachet packing machines turn the product into finished packs." },
  { time: 257, title: "R&D and laboratory", text: "The R&D room and the laboratory, where products are checked on test apparatus." },
];

const equipment = [
  { src: tabletPress, position: "50% 62%", caption: "Rotary tablet press", alt: "Rotary tablet press with feed hopper and guard in a white production room" },
  { src: coatingPan, position: "50% 62%", caption: "Coating pan", alt: "Stainless steel tablet coating pan under an extraction hood" },
  { src: capsuleStation, caption: "Capsule filling station", alt: "Capsule filling equipment and filling plates on a stainless steel bench" },
  { src: rapidMixer, caption: "Rapid mixer granulator and blender", alt: "Rapid mixer granulator on a platform with access stairs, with a blender behind it" },
  { src: multimillDryer, caption: "Multimill and fluid bed dryer", alt: "Mobile multimill beside a fluid bed dryer and its product container" },
  { src: sifterKettle, caption: "Vibro sifter and jacketed kettle", alt: "Vibro sifter with collection bags next to a tilting jacketed kettle" },
];

const textCell = "px-[clamp(1.25rem,4vw,3rem)] py-14 lg:flex lg:min-h-[30rem] lg:flex-col lg:justify-center lg:py-20";

export default function Manufacturing() {
  return (
    <>
      <PageHero
        title="Manufacturing in Ankleshwar, Gujarat"
        lead="Production, testing and packing of nutraceutical and ayurvedic products, for our own label and for other companies."
        trail={[{ label: "Manufacturing" }]}
        image={granulationRoom}
        imageAlt="Lexicare granulation room with a multimill, fluid bed dryer, rapid mixer granulator and sifter"
        position="50% 62%"
      >
        <ButtonLink href="#third-party">Third-party manufacturing</ButtonLink>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-5">Manufacturing overview</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-lead text-ink">
              Lexicare&rsquo;s manufacturing is set up in Ankleshwar, an industrial town in the Bharuch district of Gujarat.
            </p>
            <p className="mt-5">
              Daily operations run from one facility, divided into departments with their own qualified staff. Every order
              follows a plan, so that production, testing and packing meet the timeline given to the customer.
            </p>
          </div>
        </div>
      </section>

      <section id="plant-tour" className="section scroll-mt-24 border-t border-line">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <h2 className="t-h2 lg:col-span-5">Inside Lexicare Pharma &ndash; From Manufacturing to Delivery</h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="t-lead text-ink">A six-minute tour of our plant, filmed on site.</p>
              <p className="mt-5">
                It opens with the building and offices and a word from Rajesh Mavani, then follows the work through the
                plant: raw material dispensing, granulation, tablets and capsules, packing, and the R&amp;D and testing
                rooms. Choose a stage below to jump straight to it.
              </p>
            </div>
          </div>
          <div className="mt-10 lg:mt-14">
            <PlantVideo
              src="/videos/lexicare-plant-tour.mp4"
              poster={rapidMixer}
              posterAlt="Rapid mixer granulator and blender in the Lexicare granulation room"
              label="Inside Lexicare Pharma, plant tour video, 5 minutes 53 seconds"
              chapters={tour}
            />
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Production capabilities</h2>
            <p className="mt-5">The dosage forms in each of our ranges. Ask us if the form you need is not listed.</p>
            <ArrowLink href="/products" className="mt-4 text-brand">
              View the product ranges
            </ArrowLink>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <table className="w-full text-left">
              <caption className="sr-only">Dosage forms by product range</caption>
              <thead className="border-b-2 border-brand font-display text-ink max-sm:text-[0.9375rem]">
                <tr>
                  <th scope="col" className="py-3 pe-3 font-semibold">Dosage form</th>
                  <th scope="col" className="w-[30%] py-3 pe-3 font-semibold">Nutraceutical</th>
                  <th scope="col" className="w-[24%] py-3 font-semibold">Ayurvedic</th>
                </tr>
              </thead>
              <tbody>
                {allForms.map((form) => (
                  <tr key={form} className="border-b border-line">
                    <th scope="row" className="py-4 pe-3 font-medium text-ink">{form}</th>
                    {ranges.map((s) => (
                      <td key={s}>
                        {segments[s].forms.includes(form) ? (
                          <>
                            <Check aria-hidden className="size-5 text-brand" />
                            <span className="sr-only">Yes</span>
                          </>
                        ) : (
                          <>
                            <span aria-hidden className="text-field">–</span>
                            <span className="sr-only">Not listed</span>
                          </>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <h2 className="t-h2 lg:col-span-5">Equipment on our production floor</h2>
            <p className="lg:col-span-6 lg:col-start-7">
              Photographs taken in our plant. Each machine carries its own equipment number and an instrument status card.
            </p>
          </div>
          <ul className="mt-10 grid gap-1.5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {equipment.map((e) => (
              <li key={e.caption} className="group">
                <Photo
                  src={e.src}
                  alt={e.alt}
                  caption={e.caption}
                  position={e.position}
                  still
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-4/3"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="third-party" className="section bg-mist">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <h2 className="t-h2 lg:col-span-5">Third-party manufacturing</h2>
            <p className="lg:col-span-6 lg:col-start-7">
              Lexicare manufactures for companies that sell under their own name. This is how an order moves from requirement
              to finished pack.
            </p>
          </div>
          <ol className="mt-12 lg:mt-16 lg:grid lg:grid-cols-5">
            {thirdParty.map(([title, text], i) => (
              <li
                key={title}
                className="relative border-s-2 border-brand-light pb-9 ps-7 last:pb-0 lg:border-t-2 lg:border-s-0 lg:pt-8 lg:pe-7 lg:pb-0 lg:ps-0"
              >
                <span aria-hidden className="absolute top-1.5 -start-[9px] grid size-4 place-items-center bg-mist lg:-top-[9px] lg:start-0 lg:w-5 lg:justify-start">
                  <span className="cross" />
                </span>
                <h3 className="t-h3">
                  <span className="sr-only">Step {i + 1}: </span>
                  {title}
                </h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <Photo
          src={tabletInspection}
          alt="Technician in gloves picking a tablet from a glass dish with tweezers"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-72 sm:h-96 lg:h-auto"
        />
        <div className={`${textCell} lg:ps-16 xl:pe-[max(3rem,calc((100vw-84rem)/2+3rem))]`}>
          <h2 className="t-h2">Quality analysis</h2>
          <p className="mt-5">
            Products are tested regularly during processing on critical quality parameters, using analytical equipment. Once
            the samples have been verified, the product is released for packaging.
          </p>
          <ArrowLink href="/certification" className="mt-4 self-start text-brand">
            Certification and quality
          </ArrowLink>
        </div>
        <div className={`${textCell} order-last lg:order-none lg:pe-16 xl:ps-[max(3rem,calc((100vw-84rem)/2+3rem))]`}>
          <h2 className="t-h2">Packaging and processing</h2>
          <p className="mt-5">
            Verified products move to the packaging division. Packaging material and labelling are inspected carefully before
            goods are passed to the warehouse or prepared for shipping.
          </p>
          <Photo
            src={blisterMachine}
            alt="Pari Engineering blister packing machine with feed hopper, forming station and output conveyor"
            caption="Blister packing machine"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="mt-8 aspect-video"
          />
        </div>
        <Photo
          src={teamBlister}
          alt="Lexicare staff in hairnets and shoe covers gathered at the blister packing machine"
          caption="Our team at the blister packing machine"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-72 sm:h-96 lg:h-auto"
        />
      </section>

      <section id="research" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-6">
            <h2 className="t-h2">Research and development</h2>
            <p className="t-lead mt-6 text-ink">Lexicare R&amp;D develops products to the individual requirement of a client.</p>
            <p className="mt-5">
              The department brings together qualified staff and current equipment, and works to keep development time short.
              Alongside client projects, the team continues to review and upgrade existing products.
            </p>
            <ul className="mt-8 border-t border-line">
              {["New products to a client’s requirement", "Upgrades to existing products"].map((t) => (
                <li key={t} className="flex items-center gap-4 border-b border-line py-4 font-display font-semibold text-ink">
                  <span aria-hidden className="cross" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Photo
            src={labPair}
            alt="Two laboratory staff reviewing notes beside a microscope"
            sizes="(min-width: 1024px) 40vw, 100vw"
            position="50% 40%"
            className="arc-bl h-96 lg:col-span-5 lg:col-start-8 lg:h-[36rem]"
          />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <h2 className="t-h2 lg:col-span-5">Infrastructure overview</h2>
            <p className="lg:col-span-6 lg:col-start-7">
              The facility is divided into separate divisions, each managed by qualified personnel. An accounts division
              handles orders and invoices alongside them.
            </p>
          </div>
          <ul className="mt-10 grid gap-1.5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {divisions.map((d) => (
              <li key={d.name} className={`flex min-h-28 flex-col justify-end p-6 lg:min-h-48 ${d.className}`}>
                <h3 className="t-h3">{d.name}</h3>
                <p className="mt-1">{d.text}</p>
              </li>
            ))}
          </ul>
          <Photo
            src={corridor}
            alt="Clean corridor of the Lexicare plant with the goods lift, room doors and emergency exit"
            caption="Plant corridor with the goods lift"
            sizes="(min-width: 1344px) 1248px, 100vw"
            position="50% 55%"
            className="mt-1.5 h-64 lg:h-[26rem]"
          />
        </div>
      </section>

      <InquiryBand
        title="Discuss a manufacturing requirement"
        text="Send us the product, the dosage form and the quantity, and say whether it will carry your label or ours."
      />
    </>
  );
}
