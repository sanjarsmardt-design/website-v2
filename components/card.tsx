import type { ReactNode } from "react";

type CardProps = {
  title: string;
  children: ReactNode;
  eyebrow?: string;
};

export function Card({ title, children, eyebrow }: CardProps) {
  return (
    <article className="group rounded-lg border border-slate-200 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-apv-blue/30">
      {eyebrow ? <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-apv-red">{eyebrow}</p> : null}
      <h2 className="text-xl font-bold text-apv-blue">{title}</h2>
      <div className="mt-4 text-sm leading-7 text-slate-600">{children}</div>
    </article>
  );
}
