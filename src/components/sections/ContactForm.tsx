"use client";

import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error" | "not-configured";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Record<Field, string>): Errors {
  const e: Errors = {};
  if (values.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email.trim())) e.email = "Please enter a valid email address.";
  if (values.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  if (values.message.length > 5000) e.message = "Message is too long (5,000 characters max).";
  return e;
}

/**
 * Contact form with client-side validation.
 *
 * Sending requires NEXT_PUBLIC_CONTACT_FORM_ENDPOINT (e.g. a Formspree URL).
 * Without it, the form validates and then says plainly that it isn't
 * connected. It never shows a fake "sent" message.
 */
export function ContactForm({ endpoint, fallbackEmail }: { endpoint: string; fallbackEmail: string }) {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");

  const update = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  };

  const onBlur = (field: Field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errs).length) {
      const first = (["name", "email", "message"] as Field[]).find((f) => errs[f]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    if (honeypot) return; // bot filled the hidden field

    if (!endpoint) {
      setStatus("not-configured");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
      setTouched({});
    } catch {
      setStatus("error");
    }
  }

  const mailto = fallbackEmail
    ? `mailto:${fallbackEmail}?subject=${encodeURIComponent(`Portfolio message from ${values.name}`)}&body=${encodeURIComponent(values.message)}`
    : "";

  const fieldCls = (f: Field) =>
    cn(
      "mt-2 w-full border bg-ink px-4 py-3 text-paper placeholder:text-mute/60 focus:outline-none",
      errors[f] && touched[f] ? "border-rose-400 focus:border-rose-300" : "border-line focus:border-violet",
    );

  return (
    <form noValidate onSubmit={onSubmit} className="border border-line bg-ink-2 p-6 sm:p-8" aria-describedby="form-status">
      <div className="grid gap-5 sm:grid-cols-2">
        {(["name", "email"] as const).map((f) => (
          <div key={f}>
            <label htmlFor={`contact-${f}`} className="font-pixel text-[11px] uppercase text-lavender">
              {f === "name" ? "Your name" : "Your email"}
            </label>
            <input
              id={`contact-${f}`}
              name={f}
              type={f === "email" ? "email" : "text"}
              autoComplete={f}
              value={values[f]}
              onChange={(e) => update(f, e.target.value)}
              onBlur={() => onBlur(f)}
              aria-invalid={!!(errors[f] && touched[f])}
              aria-describedby={errors[f] && touched[f] ? `contact-${f}-error` : undefined}
              className={fieldCls(f)}
            />
            {errors[f] && touched[f] && (
              <p id={`contact-${f}-error`} className="mt-1.5 text-xs text-rose-300">
                {errors[f]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="font-pixel text-[11px] uppercase text-lavender">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => onBlur("message")}
          aria-invalid={!!(errors.message && touched.message)}
          aria-describedby={errors.message && touched.message ? "contact-message-error" : undefined}
          className={cn(fieldCls("message"), "resize-y")}
        />
        {errors.message && touched.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 size={14} className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <Send size={14} />
            </>
          )}
        </Button>
      </div>

      <div id="form-status" role="status" aria-live="polite" className="mt-5">
        {status === "success" && (
          <p className="flex items-start gap-2 text-sm text-emerald-300">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" /> Message sent. Thanks! I&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p className="flex items-start gap-2 text-sm text-rose-300">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            <span>
              Something went wrong and your message was not sent.
              {mailto && (
                <>
                  {" "}
                  You can{" "}
                  <a href={mailto} className="underline">
                    email me directly
                  </a>{" "}
                  instead.
                </>
              )}
            </span>
          </p>
        )}
        {status === "not-configured" && (
          <p className="flex items-start gap-2 text-sm text-volt">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            <span>
              This form isn&apos;t connected to an email service yet, so your message was <b>not</b> sent.
              {mailto ? (
                <>
                  {" "}
                  Please{" "}
                  <a href={mailto} className="underline">
                    send it by email
                  </a>{" "}
                  instead. Your text will be filled in for you.
                </>
              ) : (
                " Please use one of the contact links instead."
              )}
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
