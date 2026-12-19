import { describe, expect, it } from "vitest";

import { enquiryText, enquiryWhatsAppUrl } from "@/lib/enquiry.whatsapp";

const enquiry = {
  serviceName: "Tours & Travel",
  name: "Aline N.",
  email: "aline@example.com",
  phone: "",
  detailsLabel: "Destination and travel dates (optional)",
  details: "Nairobi, 12 January",
  message: "I would like a ticket to Nairobi.",
};

describe("enquiry sent to WhatsApp", () => {
  it("goes to SINAPI's WhatsApp number, not to email", () => {
    const url = enquiryWhatsAppUrl(enquiry);
    expect(url.startsWith("https://wa.me/25762010000?text=")).toBe(true);
    expect(url).not.toContain("mailto");
  });
  it("carries the service, the sender and the message", () => {
    const text = decodeURIComponent(enquiryWhatsAppUrl(enquiry).split("?text=")[1] ?? "");
    expect(text).toBe(
      "SINAPI: Tours & Travel\nAline N.\naline@example.com\nDestination and travel dates (optional): Nairobi, 12 January\n\nI would like a ticket to Nairobi.",
    );
  });
  it("leaves out fields the visitor left empty", () => {
    expect(enquiryText({ ...enquiry, details: "", email: "" })).toBe(
      "SINAPI: Tours & Travel\nAline N.\n\nI would like a ticket to Nairobi.",
    );
  });
});
