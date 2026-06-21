import { faqs } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function FaqSection() {
  return (
    <section className="bg-apv-mist px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="FAQ" title="Pressure vessel compliance questions" />
        <div className="grid gap-5 md:grid-cols-2">
          {faqs.map((faq) => (
            <article key={faq.question} className="rounded-lg border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="text-lg font-bold text-apv-blue">{faq.question}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
