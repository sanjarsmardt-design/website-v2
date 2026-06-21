type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, text, light = false }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow ? (
        <p className={`mb-3 text-sm font-bold uppercase tracking-[0.22em] ${light ? "text-red-200" : "text-apv-red"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h1 className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-apv-blue"}`}>
        {title}
      </h1>
      {text ? <p className={`mt-5 text-lg leading-8 ${light ? "text-blue-100" : "text-slate-600"}`}>{text}</p> : null}
    </div>
  );
}
