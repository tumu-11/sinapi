import { describe, expect, it } from "vitest";

import { fieldErrors } from "@/lib/enquiry.schema";

const valid = {
  service: "travel",
  name: "Aline N.",
  email: "aline@example.com",
  phone: "+257 62 010 000",
  message: "I would like a ticket to Nairobi.",
  details: "",
  language: "en",
  trap: "",
};

describe("enquiry validation", () => {
  it("accepts a complete enquiry", () => {
    expect(fieldErrors(valid)).toEqual({});
  });
  it("requires a name, a valid email and a real message", () => {
    expect(fieldErrors({ ...valid, name: "", email: "not-an-email", message: "hi" })).toEqual({
      name: true,
      email: true,
      message: true,
    });
  });
  it("rejects a service that SINAPI does not offer", () => {
    expect(fieldErrors({ ...valid, service: "crypto" })).toEqual({ service: true });
  });
});
