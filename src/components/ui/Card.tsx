import type { LucideIcon } from "lucide-react";

interface IconCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Generic bordered card with an icon badge, used for both the
 * "Why Choose Us" grid and the "Product Categories" grid.
 */
export function IconCard({ icon: Icon, title, description, align = "left", className = "" }: IconCardProps) {
  const centered = align === "center";
  return (
    <div
      className={`rounded-2xl border border-mintLine bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg ${centered ? "text-center" : ""} ${className}`}
    >
      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-pine ${centered ? "mx-auto" : ""}`}>
        <Icon className="h-6 w-6" aria-hidden />
      </div>
      <h3 className="mb-1.5 font-display text-base font-bold text-pineDark">{title}</h3>
      <p className="text-[13.5px] leading-relaxed text-inkSoft">{description}</p>
    </div>
  );
}
