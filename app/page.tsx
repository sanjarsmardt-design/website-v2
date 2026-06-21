import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Card } from "@/components/card";
import { FaqSection } from "@/components/faq-section";
import { SectionHeading } from "@/components/section-heading";
import { articles, industries, services } from "@/lib/site-data";

const reasons = [
  "Independent technical assessment",
  "Australian standards expertise",
  "Practical engineering solutions",
  "Fast turnaround",
  "Responsive customer support",
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-apv-blue text-white">
        <div className="absolute inset-0 opacity-28">
          <Image src="/images/pv-elite-hero.jpg" alt="" fill className="object-cover" priority sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-apv-blue via-apv-blue/90 to-apv-blue/50" />
        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-red-200">Australian Pressure Vessel Compliance</p>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Pressure Vessel Compliance You Can Trust</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
              Independent engineering review, design verification and compliance support for pressure vessels throughout Australia.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact">Get a Quote</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact Us
              </ButtonLink>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="rounded-lg border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
              <Image
                src="/images/pv-elite-hero.jpg"
                alt="PV Elite pressure vessel design model"
                width={958}
                height={493}
                className="rounded-md object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Why choose APV Compliance" title="Independent pressure vessel compliance support" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {reasons.map((reason) => (
              <div key={reason} className="rounded-lg border border-slate-200 bg-white p-5 text-center font-semibold text-apv-blue shadow-card transition hover:-translate-y-1">
                {reason}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-apv-mist px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Services overview" title="Compliance services for Australian pressure vessels" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.title} title={service.title}>
                <p>{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Industries served" title="Focused support for pressure equipment owners and manufacturers" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <div key={industry} className="rounded-lg bg-apv-blue p-6 text-lg font-bold text-white shadow-card transition hover:bg-apv-red">
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Recent articles" title="Engineering notes and compliance guidance" />
          <div className="grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <Card key={article.title} title={article.title} eyebrow="Article">
                <p>{article.excerpt}</p>
                <Link href="/blog" className="mt-5 inline-block font-bold text-apv-red hover:text-red-700">
                  Read more
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />

      <section className="bg-apv-blue px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-red-200">Need help with pressure vessel compliance?</p>
            <h2 className="mt-3 text-3xl font-bold">Contact APV Compliance today.</h2>
          </div>
          <ButtonLink href="/contact">Get a Quote</ButtonLink>
        </div>
      </section>
    </>
  );
}
