import Image from "next/image";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { articles } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Placeholder pressure vessel compliance articles covering AS 4343, AS 1210, imported equipment and WorkSafe registration.",
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-apv-blue px-4 py-20 text-white sm:px-6 lg:px-8">
        <SectionHeading light eyebrow="Blog" title="Pressure vessel compliance articles" />
      </section>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card transition hover:-translate-y-1">
              <div className="relative h-44">
                <Image src="/images/pv-elite-hero.jpg" alt="PV Elite pressure vessel model" fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-apv-red">Article</p>
                <h2 className="mt-3 text-xl font-bold text-apv-blue">{article.title}</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
