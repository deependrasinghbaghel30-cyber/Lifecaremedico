interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-xl text-center">
      <span
        className={
          light
            ? "mb-3.5 inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-white"
            : "mb-3.5 inline-block rounded-full border border-mintLine bg-mint px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-pine"
        }
      >
        {eyebrow}
      </span>
      <h2 className={`mb-2.5 font-display text-3xl font-semibold ${light ? "text-white" : "text-pineDark"}`}>
        {title}
      </h2>
      {description && (
        <p className={light ? "text-white/75" : "text-inkSoft"}>{description}</p>
      )}
    </div>
  );
}
