import assert from "node:assert/strict";
import test from "node:test";
import { buildWhatsAppUrl, formatInquiryMessage } from "../src/lib/whatsapp.ts";

test("formatInquiryMessage builds clean message with optional fields omitted when blank", () => {
  const msg = formatInquiryMessage({
    name: "  Riya Mehta ",
    email: " riya@example.com ",
    phone: "   ",
    tourId: "blue-city-stepwell-walk",
    tourTitle: "Blue City & Stepwell Morning Walk",
    date: "",
    travelers: "2 Guests",
    notes: "",
  });

  assert.match(msg, /• Name: Riya Mehta/);
  assert.match(msg, /• Experience: Blue City & Stepwell Morning Walk/);
  assert.match(msg, /• Preferred Date: Flexible/);
  assert.match(msg, /• Email: riya@example\.com/);
  assert.doesNotMatch(msg, /Phone \/ WhatsApp/);
  assert.doesNotMatch(msg, /Notes:/);
});

test("formatInquiryMessage includes phone and notes when provided", () => {
  const msg = formatInquiryMessage({
    name: "Daniel Kim",
    email: "daniel@example.com",
    phone: "+1 415 555 0199",
    tourId: "thar-desert-sunset-safari",
    tourTitle: "Thar Desert & Bishnoi Village Safari",
    date: "2026-11-18",
    travelers: "3–4 Guests",
    notes: "Pickup near Raas Hotel",
  });

  assert.match(msg, /• Preferred Date: 2026-11-18/);
  assert.match(msg, /• Phone \/ WhatsApp: \+1 415 555 0199/);
  assert.match(msg, /• Notes: Pickup near Raas Hotel/);
});

test("buildWhatsAppUrl strips formatting from phone number and encodes text safely", () => {
  const url = buildWhatsAppUrl("+91 98290-00000", "Namaste & welcome!");
  assert.equal(
    url,
    "https://wa.me/919829000000?text=Namaste%20%26%20welcome!"
  );
});
