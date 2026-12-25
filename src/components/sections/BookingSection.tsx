"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { GUIDE_CONFIG, TOUR_PACKAGES } from "@/data/jodhpur";
import { buildWhatsAppUrl, formatInquiryMessage } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface BookingSectionProps {
  selectedTourId: string;
  onTourChange: (tourId: string) => void;
  prefilledNotes?: string;
}

type FormFieldElement =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

function isFormField(target: EventTarget | null): target is FormFieldElement {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement
  );
}

/**
 * Accessible "Plan Your Tour" inquiry builder implementing modern post-interaction
 * form validation (`:user-invalid` + JS fallback + `aria-invalid` / `aria-describedby`
 * sync + polite live-region announcer) and generating a 1-click WhatsApp deep link.
 */
export function BookingSection({
  selectedTourId,
  onTourChange,
  prefilledNotes,
}: BookingSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const idPrefix = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("2 Guests");
  const [notes, setNotes] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // When the user sends a custom route from the Skyline Planner, populate notes cleanly
  useEffect(() => {
    if (prefilledNotes) {
      setNotes(prefilledNotes);
    }
  }, [prefilledNotes]);

  // Sync aria-invalid, dynamic aria-describedby (via data-error), polite live-region
  // error announcements, and :user-invalid fallback for older browsers.
  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const dirtyState = new WeakMap<
      FormFieldElement,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<FormFieldElement>();
    const announced = new WeakSet<FormFieldElement>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: FormFieldElement | undefined;

    const linkError = (el: FormFieldElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const spokenText = (node: HTMLElement) => {
      const copy = node.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute("aria-label")}: `);
      });
      return (copy.textContent || "").replace(/\s+/g, " ").trim();
    };

    const announceError = (el: FormFieldElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(errorNode);
      }, 500);
    };

    const syncAria = (el: FormFieldElement, announce = false) => {
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = "";
        }
      }
    };

    const updateFallbackClasses = (el: FormFieldElement) => {
      if (supportsUserInvalid) return;
      const isValid = el.validity.valid;
      el.classList.toggle("user-invalid-fallback", !isValid);
      el.classList.toggle("user-valid-fallback", isValid);
    };

    // Start every constrained field at aria-invalid="false" (prevents Firefox/Safari
    // from exposing empty required fields as invalid on initial page load).
    form.querySelectorAll<FormFieldElement>("input, select, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e: Event) => {
      if (!isFormField(e.target)) return;
      const el = e.target;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        if (state.hasInteracted) updateFallbackClasses(el);
      }
      syncAria(el, true);
    };

    const onInput = (e: Event) => {
      if (!isFormField(e.target)) return;
      const el = e.target;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        if (state.hasBlurred) updateFallbackClasses(el);
      }
      if (el.hasAttribute("aria-invalid")) syncAria(el, false);
    };

    const onChange = (e: Event) => {
      if (!isFormField(e.target)) return;
      const el = e.target;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(el, state);
        if (state.hasBlurred) updateFallbackClasses(el);
      }
      syncAria(el, true);
    };

    const onInvalid = (e: Event) => {
      if (!isFormField(e.target)) return;
      const el = e.target;
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        updateFallbackClasses(el);
      }
      announced.add(el);
      syncAria(el, false);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  const selectedTourTitle =
    TOUR_PACKAGES.find((t) => t.id === selectedTourId)?.title ??
    "Custom Jodhpur Private Tour";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const message = formatInquiryMessage({
      name,
      email,
      phone,
      tourId: selectedTourId,
      tourTitle: selectedTourTitle,
      date,
      travelers,
      notes,
    });
    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsAppReadyUrl = submittedMessage
    ? buildWhatsAppUrl(GUIDE_CONFIG.whatsappNumber, submittedMessage)
    : buildWhatsAppUrl(
        GUIDE_CONFIG.whatsappNumber,
        `Namaste! I'm interested in the ${selectedTourTitle} in Jodhpur.`
      );

  const nameId = `${idPrefix}-name`;
  const nameHintId = `${idPrefix}-name-hint`;
  const nameErrorId = `${idPrefix}-name-error`;

  const emailId = `${idPrefix}-email`;
  const emailHintId = `${idPrefix}-email-hint`;
  const emailErrorId = `${idPrefix}-email-error`;

  const phoneId = `${idPrefix}-phone`;
  const phoneHintId = `${idPrefix}-phone-hint`;

  const tourIdField = `${idPrefix}-tour`;
  const dateId = `${idPrefix}-date`;
  const travelersId = `${idPrefix}-travelers`;
  const notesId = `${idPrefix}-notes`;

  return (
    <section id="book" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Guidance & Direct Contact Card */}
          <div data-reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Start Planning"
              title="Tailor Your Jodhpur Experience"
              description="Share your preferred dates and interests. You'll get a direct, zero-obligation reply from a local Jodhpur guide — usually within an hour."
            />

            <div className="mt-8 space-y-4 rounded-3xl border border-sandstone-200 bg-white p-6 shadow-card">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-mist text-indigo-royal">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-indigo-deep">
                    Fastest Response via WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    Submitting this form formats your itinerary request so you
                    can send it in one tap on WhatsApp — no back-and-forth
                    guesswork.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-sandstone-100 pt-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-marigold-soft text-marigold">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-indigo-deep">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:${GUIDE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                    className="mt-0.5 block text-sm font-medium text-indigo-royal hover:underline"
                  >
                    {GUIDE_CONFIG.phoneDisplay}
                  </a>
                  <p className="text-xs text-ink-muted">{GUIDE_CONFIG.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-sandstone-100 pt-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sandstone-100 text-indigo-deep">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-indigo-deep">
                    Meeting Point or Hotel Pickup
                  </p>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    {GUIDE_CONFIG.address} — or pickup straight from your
                    Jodhpur haveli, hotel, station, or airport.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Accessible Inquiry Form */}
          <div className="rounded-3xl border border-sandstone-200 bg-white p-6 shadow-elevated sm:p-8 lg:col-span-7">
            {/* Single polite live region for post-interaction field error announcements */}
            <div
              ref={announcerRef}
              aria-live="polite"
              className="visually-hidden"
            />

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor={nameId}
                    className="block text-sm font-semibold text-indigo-deep"
                  >
                    Your Name <span className="text-marigold">*</span>
                  </label>
                  <span
                    id={nameHintId}
                    className="mt-0.5 mb-1.5 block text-xs text-ink-muted"
                  >
                    So your guide knows how to greet you
                  </span>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-describedby={nameHintId}
                    data-error={nameErrorId}
                    placeholder="e.g. Aarav Sharma"
                    className="form-field-input w-full rounded-xl border border-sandstone-300 bg-sandstone-50/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                  />
                  <div id={nameErrorId} className="field-error-msg">
                    <span role="img" aria-label="Error">
                      !
                    </span>
                    <span>Please enter your name (at least 2 characters).</span>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor={emailId}
                    className="block text-sm font-semibold text-indigo-deep"
                  >
                    Email Address <span className="text-marigold">*</span>
                  </label>
                  <span
                    id={emailHintId}
                    className="mt-0.5 mb-1.5 block text-xs text-ink-muted"
                  >
                    Format: you@example.com
                  </span>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby={emailHintId}
                    data-error={emailErrorId}
                    placeholder="you@example.com"
                    className="form-field-input w-full rounded-xl border border-sandstone-300 bg-sandstone-50/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                  />
                  <div id={emailErrorId} className="field-error-msg">
                    <span role="img" aria-label="Error">
                      !
                    </span>
                    <span>
                      Enter an email address in the format you@example.com.
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Tour Selector */}
                <div>
                  <label
                    htmlFor={tourIdField}
                    className="block text-sm font-semibold text-indigo-deep"
                  >
                    Preferred Experience
                  </label>
                  <span className="mt-0.5 mb-1.5 block text-xs text-ink-muted">
                    Every option can be customized later
                  </span>
                  <select
                    id={tourIdField}
                    name="tour"
                    value={selectedTourId}
                    onChange={(e) => onTourChange(e.target.value)}
                    className="form-field-input w-full rounded-xl border border-sandstone-300 bg-sandstone-50/50 px-4 py-2.5 text-sm text-ink"
                  >
                    {TOUR_PACKAGES.map((tour) => (
                      <option key={tour.id} value={tour.id}>
                        {tour.title}
                      </option>
                    ))}
                    <option value="custom-itinerary">
                      Custom Private Itinerary
                    </option>
                  </select>
                </div>

                {/* Phone / WhatsApp */}
                <div>
                  <label
                    htmlFor={phoneId}
                    className="block text-sm font-semibold text-indigo-deep"
                  >
                    Phone / WhatsApp (Optional)
                  </label>
                  <span
                    id={phoneHintId}
                    className="mt-0.5 mb-1.5 block text-xs text-ink-muted"
                  >
                    Include country code, e.g. +91 or +1
                  </span>
                  <input
                    id={phoneId}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-describedby={phoneHintId}
                    placeholder="+91 98290 00000"
                    className="form-field-input w-full rounded-xl border border-sandstone-300 bg-sandstone-50/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Date */}
                <div>
                  <label
                    htmlFor={dateId}
                    className="block text-sm font-semibold text-indigo-deep"
                  >
                    Preferred Date
                  </label>
                  <span className="mt-0.5 mb-1.5 block text-xs text-ink-muted">
                    Leave blank if your dates are flexible
                  </span>
                  <input
                    id={dateId}
                    name="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="form-field-input w-full rounded-xl border border-sandstone-300 bg-sandstone-50/50 px-4 py-2.5 text-sm text-ink"
                  />
                </div>

                {/* Travelers */}
                <div>
                  <label
                    htmlFor={travelersId}
                    className="block text-sm font-semibold text-indigo-deep"
                  >
                    Number of Travelers
                  </label>
                  <span className="mt-0.5 mb-1.5 block text-xs text-ink-muted">
                    Private guiding for solo guests, couples &amp; families
                  </span>
                  <select
                    id={travelersId}
                    name="travelers"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="form-field-input w-full rounded-xl border border-sandstone-300 bg-sandstone-50/50 px-4 py-2.5 text-sm text-ink"
                  >
                    <option value="1 Guest (Solo)">1 Guest (Solo)</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3–4 Guests">3–4 Guests</option>
                    <option value="5–6 Guests">5–6 Guests</option>
                    <option value="7+ Guests (Family / Group)">
                      7+ Guests (Family / Group)
                    </option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor={notesId}
                  className="block text-sm font-semibold text-indigo-deep"
                >
                  Hotel Pickup, Timing, or Special Interests
                </label>
                <span className="mt-0.5 mb-1.5 block text-xs text-ink-muted">
                  Photography focus, vegetarian street food, airport/train
                  pickup, etc.
                </span>
                <textarea
                  id={notesId}
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us what excites you most about Jodhpur..."
                  className="form-field-input w-full rounded-xl border border-sandstone-300 bg-sandstone-50/50 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo-deep px-6 py-3.5 text-sm font-semibold text-sandstone-50 shadow-card transition hover:bg-marigold sm:text-base"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Prepare My WhatsApp Tour Request</span>
              </button>
            </form>

            {/* Generated WhatsApp Inquiry Summary Panel */}
            {submittedMessage && (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-indigo-royal/25 bg-indigo-mist/75 p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-indigo-royal"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-indigo-deep">
                      Your personalized tour request is ready!
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      Tap below to open WhatsApp with your details pre-filled,
                      or copy the summary to email or message directly.
                    </p>
                  </div>
                </div>

                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-sandstone-200 bg-white p-3.5 font-sans text-xs leading-relaxed text-ink">
                  {submittedMessage}
                </pre>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={whatsAppReadyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-marigold px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-deep"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-indigo-deep/20 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-deep transition hover:bg-sandstone-50"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-green-700" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
