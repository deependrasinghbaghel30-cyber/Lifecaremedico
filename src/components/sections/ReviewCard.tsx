import { Star } from "lucide-react";
import type { Review } from "@/types/config";

interface ReviewCardProps extends Review {
  badge?: string;
}

/** Shared card for both Google Reviews and Testimonials sections. */
export function ReviewCard({ name, location, rating, text, badge }: ReviewCardProps) {
  return (
    <div className="rounded-2xl border border-mintLine bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
      {badge && (
        <span className="mb-2.5 inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-600">
          {badge}
        </span>
      )}
      <div className="mb-3 flex gap-0.5 text-amberDark" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4" fill={i < rating ? "currentColor" : "none"} aria-hidden />
        ))}
      </div>
      <p className="mb-4 text-sm italic leading-relaxed text-inkSoft">&ldquo;{text}&rdquo;</p>
      <div className="text-sm font-bold text-pineDark">{name}</div>
      <div className="text-xs text-inkSoft">{location}</div>
    </div>
  );
}
