import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { services, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact APV Compliance for pressure vessel compliance, design verification and registration support.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-apv-blue px-4 py-20 text-white sm:px-6 lg:px-8">
        <SectionHeading light eyebrow="Contact" title="Get a quote for pressure vessel compliance support" />
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold text-apv-blue">{site.companyName}</h2>
            <dl className="mt-8 grid gap-5 text-slate-700">
              <div>
                <dt className="text-sm font-bold uppercase tracking-wide text-apv-red">Business Name</dt>
                <dd className="mt-1">{site.businessName}</dd>
              </div>
              <div>
                <dt className="text-sm font-bold uppercase tracking-wide text-apv-red">Website</dt>
                <dd className="mt-1">
                  <a className="font-semibold text-apv-blue hover:text-apv-red" href={`https://${site.website}`}>
                    {site.website}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-bold uppercase tracking-wide text-apv-red">Email</dt>
                <dd className="mt-1">
                  <a className="font-semibold text-apv-blue hover:text-apv-red" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <form className="rounded-lg border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Name
                <input required name="name" className="rounded-md border border-slate-300 px-4 py-3 font-normal" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Company
                <input required name="company" className="rounded-md border border-slate-300 px-4 py-3 font-normal" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Email
                <input required type="email" name="email" className="rounded-md border border-slate-300 px-4 py-3 font-normal" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700">
                Phone
                <input required type="tel" name="phone" className="rounded-md border border-slate-300 px-4 py-3 font-normal" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2">
                Service Required
                <select required name="service" defaultValue="" className="rounded-md border border-slate-300 px-4 py-3 font-normal">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service.title}>{service.title}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2">
                Message
                <textarea required name="message" rows={6} className="rounded-md border border-slate-300 px-4 py-3 font-normal" />
              </label>
            </div>
            <button className="mt-6 rounded-md bg-apv-red px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-red-700" type="submit">
              Send enquiry
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
