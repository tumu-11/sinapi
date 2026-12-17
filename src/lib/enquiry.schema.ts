import { z } from "zod";

import { SERVICE_KEYS } from "@/content/site";

/** Shared by the form (browser) and the server function. Error messages are keys, translated in the UI. */
export const enquirySchema = z.object({
  service: z.enum([...SERVICE_KEYS, "general"]),
  name: z.string().trim().min(2, "name").max(120, "name"),
  email: z.string().trim().email("email").max(200, "email"),
  phone: z
    .string()
    .trim()
    .max(40, "phone")
    .regex(/^[0-9+()\s.-]*$/, "phone"),
  message: z.string().trim().min(10, "message").max(4000, "message"),
  details: z.string().trim().max(1000, "details"),
  language: z.enum(["en", "fr"]),
  /** Honeypot: people leave it empty. */
  trap: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type EnquiryField = "service" | "name" | "email" | "phone" | "message" | "details";

export function fieldErrors(input: unknown): Partial<Record<EnquiryField, true>> {
  const result = enquirySchema.safeParse(input);
  if (result.success) return {};
  const out: Partial<Record<EnquiryField, true>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (
      field === "service" ||
      field === "name" ||
      field === "email" ||
      field === "phone" ||
      field === "message" ||
      field === "details"
    ) {
      out[field] = true;
    }
  }
  return out;
}
