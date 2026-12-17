/**
 * ContactForm: "Send us a message" card for the Contact Us page.
 * Pre-fills Subject with "I want to volunteer" when ?subject=volunteer is present.
 * Used in: src/app/contact/page.js
 */
"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const isVolunteer = searchParams.get("subject") === "volunteer";
  const formRef = useRef(null);
  const [subject, setSubject] = useState(isVolunteer ? "I want to volunteer" : "");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (isVolunteer && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isVolunteer]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div
        id="contact-form"
        className="rounded-3xl border border-violet/10 bg-white p-8 text-center shadow-lg"
      >
        <p className="font-display text-2xl font-bold text-violet-dark">Message sent</p>
        <p className="mt-2 text-ink/80">
          Thank you for reaching out. We will get back to you as soon as possible.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-violet/10 bg-mist/60 px-4 py-3 text-base text-ink outline-none transition focus:border-violet focus:bg-white lg:text-sm";

  return (
    <form
      id="contact-form"
      ref={formRef}
      onSubmit={handleSubmit}
      className="rounded-3xl border border-violet/10 bg-white p-[clamp(1.5rem,3vw,2.5rem)] shadow-xl"
    >
      <h2 className="font-display text-2xl font-bold text-violet-dark">Send us a message</h2>
      <p className="mt-1 text-sm text-ink/70">
        Fill in the form and we will get back to you as soon as possible.
      </p>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
        <input type="text" required placeholder="First name*" className={inputClass} />
        <input type="email" required placeholder="Your email address*" className={inputClass} />
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={inputClass}
        />
        <input type="tel" required placeholder="Your phone number*" className={inputClass} />
      </div>

      <textarea
        rows={4}
        placeholder="Message"
        className={`${inputClass} mt-3.5`}
      />

      <label className="mt-4 flex items-center gap-2.5 text-xs text-ink/70 max-lg:min-h-11">
        <input type="checkbox" required className="h-4 w-4 shrink-0 accent-violet" />
        <span>By sending this form, you agree to our Privacy Policy.</span>
      </label>

      <button type="submit" className="btn-primary mt-5">
        Send message
      </button>
    </form>
  );
}
