import Link from "next/link";
import { navItems, site } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-apv-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-xl font-bold">{site.businessName}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-blue-100">{site.companyName}</p>
          <a href={`https://${site.website}`} className="mt-4 inline-block text-sm font-semibold text-white hover:text-red-200">
            {site.website}
          </a>
        </div>
        <div>
          <p className="font-bold">Quick links</p>
          <div className="mt-4 grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-blue-100 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-bold">Social</p>
          <div className="mt-4 flex gap-3" aria-label="Social links">
            {["in", "x", "f"].map((item) => (
              <a
                key={item}
                href="/contact"
                className="flex size-10 items-center justify-center rounded-full border border-white/25 text-sm font-bold uppercase text-white transition hover:border-apv-red hover:bg-apv-red"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-blue-100">
        Copyright {new Date().getFullYear()} {site.companyName}. All rights reserved.
      </div>
    </footer>
  );
}
