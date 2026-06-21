import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/lib/site-data";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="APV Compliance home">
          <Image
            src="/images/apv-logo.png"
            alt="APV Compliance logo"
            width={210}
            height={118}
            className="h-12 w-auto object-contain sm:h-14"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-slate-700 transition hover:text-apv-red">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden rounded-md bg-apv-red px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-red-700 sm:inline-flex"
        >
          Get a Quote
        </Link>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="shrink-0 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-apv-mist">
            {item.label}
          </Link>
        ))}
        <Link href="/contact" className="shrink-0 rounded-md bg-apv-red px-3 py-2 text-sm font-bold text-white">
          Quote
        </Link>
      </nav>
    </header>
  );
}
