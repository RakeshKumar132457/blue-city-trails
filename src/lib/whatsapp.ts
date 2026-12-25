import type { BookingInquiry } from "@/types/tour";

/**
 * Formats a clean, human-readable WhatsApp inquiry message for a Jodhpur tour request.
 */
export function formatInquiryMessage(inquiry: BookingInquiry): string {
  const lines = [
    "Namaste! I'd like to plan a Jodhpur tour:",
    "",
    `• Name: ${inquiry.name.trim()}`,
    `• Experience: ${inquiry.tourTitle}`,
    `• Preferred Date: ${inquiry.date || "Flexible"}`,
    `• Travelers: ${inquiry.travelers}`,
    `• Email: ${inquiry.email.trim()}`,
  ];

  if (inquiry.phone.trim()) {
    lines.push(`• Phone / WhatsApp: ${inquiry.phone.trim()}`);
  }
  if (inquiry.notes.trim()) {
    lines.push(`• Notes: ${inquiry.notes.trim()}`);
  }

  return lines.join("\n");
}

/**
 * Builds an official wa.me deep link with URL-encoded message text.
 */
export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
