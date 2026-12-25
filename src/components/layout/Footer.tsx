import Image from "next/image";
import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { GUIDE_CONFIG, NAV_LINKS } from "@/data/jodhpur";
import { withBasePath } from "@/lib/assetPath";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    GUIDE_CONFIG.whatsappNumber,
    "Namaste! I found Blue City Trails and would like to inquire about a Jodhpur tour."
  );

  return (
    <footer className="border-t border-marigold/30 bg-indigo-deep text-sandstone-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                <Image
                  src={withBasePath("/images/logo.svg")}
                  alt=""
                  width={34}
                  height={34}
                  loading="lazy"
                />
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold text-sandstone-50">
                  {GUIDE_CONFIG.brandName}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-marigold-light">
                  {GUIDE_CONFIG.tagline}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-sandstone-200/85">
              Born and raised inside Jodhpur&apos;s Old City. We lead honest,
              unrushed, 100% private heritage walks, fort explorations, spice
              market tours, and Thar Desert sunset safaris — with zero tourist
              commission traps.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-marigold px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-marigold-light hover:text-indigo-deep"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Message Your Local Guide</span>
            </a>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-serif text-xl font-semibold text-sandstone-50">
              Explore Jodhpur
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-sandstone-200/85">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center transition hover:text-marigold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#book"
                  className="inline-flex items-center transition hover:text-marigold-light"
                >
                  Plan a Custom Tour
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-serif text-xl font-semibold text-sandstone-50">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-sandstone-200/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <span>{GUIDE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${GUIDE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                  className="transition hover:text-marigold-light"
                >
                  {GUIDE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${GUIDE_CONFIG.email}`}
                  className="transition hover:text-marigold-light"
                >
                  {GUIDE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe
                  className="h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <span>{GUIDE_CONFIG.languages}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock
                  className="h-4 w-4 shrink-0 text-marigold-light"
                  aria-hidden="true"
                />
                <span>{GUIDE_CONFIG.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-sandstone-200/70 sm:flex-row">
          <p>
            &copy; {year} {GUIDE_CONFIG.brandName}. Crafted for travelers exploring{" "}
            {GUIDE_CONFIG.city}.
          </p>
          <p>Honest Private Guiding · No Commission Stops</p>
        </div>
      </div>
    </footer>
  );
}
