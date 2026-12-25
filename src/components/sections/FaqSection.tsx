import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/jodhpur";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-t border-sandstone-200 bg-sandstone-100/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading
            eyebrow="Good to Know"
            title="Frequently Asked Questions"
            description="Everything travelers typically ask before booking a private walk or desert excursion in Jodhpur."
            align="center"
          />
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQS.map((faq, idx) => (
            <details
              key={faq.question}
              name="jodhpur-faq"
              open={idx === 0}
              className="group rounded-2xl border border-sandstone-200 bg-white px-6 py-5 shadow-sm transition open:border-indigo-royal/35 open:shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-semibold text-indigo-deep marker:hidden">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-marigold transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3.5 border-t border-sandstone-100 pt-3.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
