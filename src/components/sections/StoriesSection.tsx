"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Clock, Lightbulb } from "lucide-react";
import { TRAVEL_STORIES } from "@/data/jodhpur";
import type { TravelStory } from "@/types/tour";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ModalDialog } from "@/components/ui/ModalDialog";

export function StoriesSection() {
  const [activeStory, setActiveStory] = useState<TravelStory | null>(null);

  return (
    <section
      id="stories"
      className="border-y border-sandstone-200 bg-sandstone-100/75 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading
            eyebrow="Jodhpur Field Notes"
            title="Insider Advice Before You Arrive"
            description="Practical local notes on timing Mehrangarh's morning light, navigating Sardar Market's flavors, and escaping into the stillness of the Thar."
            align="center"
          />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {TRAVEL_STORIES.map((story) => (
            <article
              key={story.id}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-3xl border border-sandstone-200 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 768px) 30vw, 94vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                  <span className="font-semibold uppercase tracking-[0.12em] text-marigold">
                    {story.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <Clock className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                  <span>{story.readTime}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-indigo-deep">
                  {story.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {story.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveStory(story)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-royal transition hover:text-marigold"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Read Field Note</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Field Note Modal */}
      <ModalDialog
        open={activeStory !== null}
        onClose={() => setActiveStory(null)}
        title={activeStory?.title ?? "Jodhpur Field Note"}
        subtitle={
          activeStory ? `${activeStory.category} · ${activeStory.readTime}` : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {activeStory && (
          <div className="space-y-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <Image
                src={activeStory.image}
                alt={activeStory.imageAlt}
                fill
                sizes="(min-width: 768px) 620px, 92vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-4 text-base leading-relaxed text-ink">
              {activeStory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-marigold/30 bg-marigold-soft p-4">
              <Lightbulb
                className="mt-0.5 h-5 w-5 shrink-0 text-marigold"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-marigold">
                  Guide&apos;s Practical Tip
                </p>
                <p className="mt-1 text-sm leading-relaxed text-indigo-deep">
                  {activeStory.localTip}
                </p>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>
    </section>
  );
}
