import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  const styles =
    variant === "primary"
      ? "bg-apv-red text-white shadow-lg shadow-apv-red/20 hover:bg-red-700"
      : "border border-white/35 bg-white/10 text-white hover:bg-white hover:text-apv-blue";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-md px-6 text-sm font-bold uppercase tracking-wide transition duration-200 ${styles}`}
    >
      {children}
    </Link>
  );
}
