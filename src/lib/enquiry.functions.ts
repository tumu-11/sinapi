import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "./enquiry.schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { trap, ...row } = data;
    const id = crypto.randomUUID();
    const isBot = trap.length > 0;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("enquiries")
      .insert({ id, ...row, flagged_spam: isBot });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false };
    }
    if (isBot) return { ok: true };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New website enquiry — SINAPI",
        text: [
          `Service: ${row.service}`,
          `Name: ${row.name}`,
          `Email: ${row.email}`,
          `Phone: ${row.phone || "-"}`,
          `Language: ${row.language}`,
          row.details ? `Details: ${row.details}` : "",
          "",
          row.message,
        ]
          .filter((line, i) => line !== "" || i === 6)
          .join("\n"),
        replyTo: row.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
