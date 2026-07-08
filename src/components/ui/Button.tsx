import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Variant = "whatsapp" | "call" | "outline" | "google" | "amber";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: LucideIcon;
  external?: boolean;
  fullWidth?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  whatsapp: "bg-[#075E54] text-white shadow-[0_6px_18px_rgba(37,211,102,0.35)] hover:bg-[#054c42]",
  call: "bg-pine text-white shadow-lg shadow-pine/25 hover:bg-pineDark",
  outline: "border-2 border-pine bg-transparent text-pine hover:bg-mint",
  google: "border-2 border-gray-200 bg-white text-gray-700 hover:bg-gray-50",
  amber: "bg-amber text-pineDark hover:bg-amberDark hover:text-white",
};

/**
 * Single button component used for every CTA on the site (call, WhatsApp,
 * directions, Google reviews). Uses a plain <a> tag because every href here
 * is external (tel:, wa.me, maps, google) rather than an internal route.
 */
export function Button({
  href,
  children,
  variant = "call",
  icon: Icon,
  external,
  fullWidth,
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[15px] font-bold transition-all hover:-translate-y-0.5 active:scale-95 ${VARIANT_CLASSES[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {Icon && <Icon className="h-[18px] w-[18px] flex-none" aria-hidden />}
      {children}
    </a>
  );
}
