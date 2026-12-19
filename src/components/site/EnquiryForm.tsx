import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type FormEvent } from "react";

import { useLang, useT } from "@/content";
import { SERVICES, type ServiceKey } from "@/content/site";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { fieldErrors, type EnquiryField } from "@/lib/enquiry.schema";
import { enquiryWhatsAppUrl } from "@/lib/enquiry.whatsapp";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./Icons";

type Choice = ServiceKey | "general";

const EMPTY = { name: "", email: "", phone: "", message: "", details: "", trap: "" };

export function EnquiryForm({ defaultService = "general" }: { defaultService?: Choice }) {
  const t = useT();
  const lang = useLang();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [service, setService] = useState<Choice>(defaultService);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<EnquiryField, true>>>({});
  // Once sent: the WhatsApp link that was opened, kept so the visitor can reopen it.
  const [sent, setSent] = useState("");

  const send = useServerFn(submitEnquiry);
  // A record is kept in the background; the enquiry itself travels by WhatsApp.
  const mutation = useMutation({ mutationFn: send });

  const detailsLabel = service === "general" ? "" : t.services[service].detailsLabel;

  function set<K extends keyof typeof EMPTY>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (key in errors) setErrors(({ [key as EnquiryField]: _, ...rest }) => rest);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = {
      service,
      ...values,
      details: detailsLabel ? values.details : "",
      language: lang,
    };
    const found = fieldErrors(payload);
    setErrors(found);
    const first = (["name", "email", "phone", "details", "message"] as const).find((f) => found[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = enquiryWhatsAppUrl({
      serviceName: service === "general" ? t.form.general : t.services[service].name,
      name: values.name,
      email: values.email,
      phone: values.phone,
      detailsLabel,
      details: payload.details,
      message: values.message,
    });
    // Opened inside the tap itself so browsers and phones allow it.
    window.open(url, "_blank", "noopener");
    mutation.mutate({ data: payload });
    setSent(url);
    setValues(EMPTY);
  }

  if (sent) {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="surface-paper rounded-lg p-8"
      >
        <CheckCircle2 className="size-10 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-3xl">{t.form.successTitle}</h3>
        <p className="mt-2 text-muted-foreground">{t.form.success}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={sent}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile whitespace-normal py-3 text-center"
          >
            <WhatsAppIcon className="size-4 shrink-0" />
            {t.form.openAgain}
          </a>
          <button
            type="button"
            className="btn-tactile btn-paper whitespace-normal py-3"
            onClick={() => {
              setSent("");
              mutation.reset();
            }}
          >
            {t.form.another}
          </button>
        </div>
      </motion.div>
    );
  }

  const field = (name: EnquiryField) => ({
    id: `${uid}-${name}`,
    name,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
  });
  const error = (name: EnquiryField) =>
    errors[name] && (
      <p
        id={`${uid}-${name}-error`}
        className="mt-2 flex items-center gap-2 text-sm font-medium text-destructive"
      >
        <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
        {t.form.errors[name]}
      </p>
    );
  const label = "mb-2 block text-sm font-semibold";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="surface-paper rounded-lg p-5 sm:p-8"
    >
      <fieldset>
        <legend className={label}>{t.form.service}</legend>
        <div className="flex flex-wrap gap-2">
          {(["general", ...SERVICES.map((s) => s.key)] as Choice[]).map((key) => {
            const meta = SERVICES.find((s) => s.key === key);
            const on = key === service;
            return (
              <label
                key={key}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-3 text-sm font-semibold transition-[box-shadow,transform,background-color] duration-150 ease-out has-focus-visible:outline-3 has-focus-visible:outline-ring",
                  on ? "translate-y-px bg-secondary shadow-recessed" : "btn-paper",
                )}
              >
                <input
                  type="radio"
                  name="service"
                  value={key}
                  checked={on}
                  onChange={() => setService(key)}
                  className="sr-only"
                />
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: meta ? meta.color : "var(--primary)" }}
                />
                {key === "general" ? t.form.general : t.services[key].name}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={label}>
            {t.form.name}
          </label>
          <input
            {...field("name")}
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            className="field-recessed"
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>
            {t.form.email}
          </label>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            className="field-recessed"
          />
          {error("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-phone`} className={label}>
            {t.form.phone}
          </label>
          <input
            {...field("phone")}
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            className="field-recessed"
          />
          {error("phone")}
        </div>

        <AnimatePresence initial={false}>
          {detailsLabel && (
            <motion.div
              key="details"
              className="overflow-hidden sm:col-span-2"
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: "auto",
                opacity: 1,
                transition: { duration: 0.25, ease: "easeOut" },
              }}
              exit={{ height: 0, opacity: 0, transition: { duration: 0.2, ease: "easeIn" } }}
            >
              <div className="p-0.5">
                <label htmlFor={`${uid}-details`} className={label}>
                  {detailsLabel}
                </label>
                <input
                  {...field("details")}
                  type="text"
                  value={values.details}
                  onChange={(e) => set("details", e.target.value)}
                  className="field-recessed"
                />
                {error("details")}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className={label}>
            {t.form.message}
          </label>
          <textarea
            {...field("message")}
            required
            rows={5}
            placeholder={t.form.messageHint}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            className="field-recessed resize-y"
          />
          {error("message")}
        </div>
      </div>

      {/* Spam trap: hidden from people and assistive technology. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${uid}-trap`}>{t.form.trap}</label>
        <input
          id={`${uid}-trap`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(e) => set("trap", e.target.value)}
        />
      </div>

      <div role="alert" className="mt-5 empty:hidden">
        {Object.keys(errors).length > 0 && (
          <p className="text-sm font-medium text-destructive">{t.form.errorsSummary}</p>
        )}
      </div>

      <button
        type="submit"
        className="btn-tactile mt-5 w-full whitespace-normal text-center leading-tight bg-whatsapp sm:w-auto"
      >
        <WhatsAppIcon className="size-4" />
        {t.form.submit}
      </button>
    </form>
  );
}
