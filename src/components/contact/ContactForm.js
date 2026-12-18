/**
 * ContactForm: "Send us a message" card for the Contact Us page.
 * Pre-fills Subject with "I want to volunteer" when ?subject=volunteer is present.
 * Used in: src/app/contact/page.js
 */
"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { limits, validateContact } from "@/lib/contact";

const endpoint = "https://api.web3forms.com/submit";
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
const failureMessage = "Something went wrong while sending your message. Please try again.";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const isVolunteer = searchParams.get("subject") === "volunteer";
  const formRef = useRef(null);
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (isVolunteer && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isVolunteer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending.current) return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const { fields, error: validationError } = validateContact(data);
    if (validationError || !accessKey) {
      setError(validationError || failureMessage);
      return;
    }
    const subject = fields.subject || "General enquiry";
    // Let the browser set the multipart boundary. An unchecked honeypot is omitted.
    const body = new FormData();
    body.set("access_key", accessKey);
    body.set("from_name", "Aai Daycare Website");
    body.set("subject", "New Website Enquiry - Aai Daycare | " + subject);
    body.set("replyto", fields.email);
    body.set("name", fields.name);
    body.set("email", fields.email);
    body.set("phone", fields.phone);
    body.set("Enquiry subject", subject);
    body.set("message", fields.message);
    body.set("Privacy policy accepted", "Yes");
    sending.current = true;
    setPending(true);
    setError("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        redirect: "error",
        body,
        signal: AbortSignal.timeout(18000),
      });
      if (!response.ok || (await response.json()).success !== true) {
        throw new Error("Submission failed");
      }
      setSent(true);
    } catch {
      setError(failureMessage);
    } finally {
      sending.current = false;
      setPending(false);
    }
  };

  if (sent) {
    return (
      <div
        id="contact-form"
        className="rounded-3xl border border-violet/10 bg-white p-8 text-center shadow-lg"
      >
        <p role="status" tabIndex={-1} ref={(node) => node?.focus()} className="font-display text-2xl font-bold text-violet-dark">Message sent successfully!</p>
        <p className="mt-2 text-ink/80">
          Thank you for reaching out. We will get back to you as soon as possible.
        </p>
        <button type="button" className="btn-primary mt-5" onClick={() => setSent(false)}>
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-violet/10 bg-mist/60 px-4 py-3 text-base text-ink outline-none transition focus:border-violet focus:bg-white lg:text-sm";

  return (
    <form
      id="contact-form"
      ref={formRef}
      method="post"
      action={endpoint}
      aria-busy={pending}
      onSubmit={handleSubmit}
      className="rounded-3xl border border-violet/10 bg-white p-[clamp(1.5rem,3vw,2.5rem)] shadow-xl"
    >
      <h2 className="font-display text-2xl font-bold text-violet-dark">Send us a message</h2>
      <p className="mt-1 text-sm text-ink/70">
        Fill in the form and we will get back to you as soon as possible.
      </p>

      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
        <input name="name" maxLength={limits.name} readOnly={pending} type="text" required placeholder="First name*" className={inputClass} />
        <input name="email" maxLength={limits.email} readOnly={pending} type="email" required placeholder="Your email address*" className={inputClass} />
        <input
          type="text"
          placeholder="Subject"
          name="subject"
          maxLength={limits.subject}
          readOnly={pending}
          defaultValue={isVolunteer ? "I want to volunteer" : ""}
          className={inputClass}
        />
        <input name="phone" maxLength={limits.phone} readOnly={pending} type="tel" required placeholder="Your phone number*" className={inputClass} />
      </div>

      <textarea
        name="message"
        maxLength={limits.message}
        readOnly={pending}
        rows={4}
        placeholder="Message"
        className={`${inputClass} mt-3.5`}
      />

      <label className="mt-4 flex items-center gap-2.5 text-xs text-ink/70 max-lg:min-h-11">
        <input name="consent" disabled={pending} type="checkbox" required className="h-4 w-4 shrink-0 accent-violet" />
        <span>By sending this form, you agree to our Privacy Policy.</span>
      </label>

      {error && <p role="alert" className="mt-3 text-sm text-violet-dark">{error}</p>}
      <button type="submit" disabled={pending} className="btn-primary mt-5 disabled:cursor-wait">
        {pending && <span aria-hidden="true" className="mr-2 size-4 rounded-full border-2 border-white border-r-transparent motion-safe:animate-spin" />}
        {pending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
