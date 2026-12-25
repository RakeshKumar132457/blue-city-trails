import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/jodhpur";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <section aria-label="Traveler testimonials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading
            eyebrow="Guest Reflections"
            title="Loved by Travelers From Around the World"
            description="Honest storytelling, unhurried hospitality, and the freedom to experience Jodhpur beyond the standard tourist trail."
            align="center"
          />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              data-reveal
              className="flex flex-col justify-between rounded-3xl border border-sandstone-200 bg-white p-7 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1 text-marigold"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-marigold text-marigold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-7 w-7 text-sandstone-200"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-5 text-base leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-sandstone-100 pt-5">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-sandstone-200"
                />
                <div className="min-w-0">
                  <p className="font-semibold text-indigo-deep">{item.name}</p>
                  <p className="text-xs text-ink-muted">{item.origin}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-indigo-royal">
                    {item.tourTaken}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
