import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "./enquiry.schema";

/** Keeps a record of each enquiry. The message itself is sent by the visitor on WhatsApp. */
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
    return { ok: true };
  });
