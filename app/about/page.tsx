import type { Metadata } from "next";
import { Card } from "@/components/card";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About APV Compliance",
  description: "About Australian Pressure Vessel Compliance Pty Ltd and its independent pressure vessel compliance services throughout Australia.",
};

const expertise = [
  "AS 4343 Hazard Level Assessments",
  "AS 1210 Design Verification",
  "WorkSafe Design Registration",
  "MDR Review",
  "Imported Equipment Compliance",
];

const values = ["Integrity", "Technical Excellence", "Professionalism", "Customer Focus"];

export default function AboutPage() {
  return (
    <>
      <section className="bg-apv-blue px-4 py-20 text-white sm:px-6 lg:px-8">
        <SectionHeading light eyebrow="About APV Compliance" title="About APV Compliance" />
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <h2 className="text-3xl font-bold text-apv-blue">Australian pressure vessel compliance with practical industry focus.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Australian Pressure Vessel Compliance Pty Ltd provides independent engineering review and pressure vessel compliance services throughout Australia.
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Our mission is helping manufacturers and owners achieve pressure vessel compliance with confidence.
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Why choose us: independent engineering review with practical industry experience.
            </p>
          </div>
          <Card title="Our expertise includes">
            <ul className="grid gap-3">
              {expertise.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-2 rounded-full bg-apv-red" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
      <section className="bg-apv-mist px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Values" title="Professional standards in every review" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value} title={value}>
                <p>Clear, reliable and accountable pressure vessel compliance support.</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
