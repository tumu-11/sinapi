import { CONTACT } from "@/content/site";

export interface WhatsAppEnquiry {
  serviceName: string;
  name: string;
  email: string;
  phone: string;
  /** Label and value of the service-specific field, when the service has one. */
  detailsLabel: string;
  details: string;
  message: string;
}

/** The enquiry as the text SINAPI receives on WhatsApp: empty optional lines are left out. */
export function enquiryText(e: WhatsAppEnquiry): string {
  const lines = [
    `SINAPI — ${e.serviceName}`,
    e.name.trim(),
    e.email.trim(),
    e.phone.trim(),
    e.detailsLabel && e.details.trim() ? `${e.detailsLabel}: ${e.details.trim()}` : "",
  ].filter((line) => line !== "");
  return `${lines.join("\n")}\n\n${e.message.trim()}`;
}

/** Opens a chat with SINAPI's verified WhatsApp number, the enquiry already typed in. */
export function enquiryWhatsAppUrl(e: WhatsAppEnquiry): string {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(enquiryText(e))}`;
}
