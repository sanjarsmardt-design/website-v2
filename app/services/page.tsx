import type { Metadata } from "next";
import { Card } from "@/components/card";
import { FaqSection } from "@/components/faq-section";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description: "AS 4343 hazard level calculations, AS 1210 design verification, WorkSafe design registration, MDR review and imported equipment compliance.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-apv-blue px-4 py-20 text-white sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Services"
          title="Pressure vessel compliance and design verification services"
          text="Independent technical review and documentation support for Australian pressure equipment requirements."
        />
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Card key={service.title} title={service.title} eyebrow={`0${index + 1}`}>
              <p>{service.description}</p>
            </Card>
          ))}
        </div>
      </section>
      <FaqSection />
    </>
  );
}
