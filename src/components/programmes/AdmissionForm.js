/**
 * AdmissionForm: enquiry form with validation, inline errors, loading and success states.
 * Used in: src/app/programmes/admission/page.js
 */
"use client";

import { useState } from "react";

export default function AdmissionForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    childClass: "",
    age: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.email.trim() || !form.email.includes("@"))
      next.email = "Please enter a valid email address.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a valid 10-digit phone number.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
    }, 600);
  };

  if (status === "success") {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-violet/15 bg-white p-8 text-center shadow-sm">
        <p className="font-display text-2xl font-bold text-violet-dark">
          Thank you for reaching out
        </p>
        <p className="mt-2 text-ink/80">
          We have received your admission enquiry and will call you back soon.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-violet/15 bg-white px-4 py-3 text-ink outline-none transition focus:border-violet";

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-2xl space-y-4">
      <div>
        <label htmlFor="adm-name" className="sr-only">
          Full name
        </label>
        <input
          id="adm-name"
          type="text"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputClass}
        />
        {errors.name && <p className="mt-1 text-sm text-violet">{errors.name}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="adm-email" className="sr-only">
            Email address
          </label>
          <input
            id="adm-email"
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-sm text-violet">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="adm-phone" className="sr-only">
            Phone number
          </label>
          <input
            id="adm-phone"
            type="tel"
            placeholder="Phone number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
          />
          {errors.phone && <p className="mt-1 text-sm text-violet">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="adm-class" className="sr-only">
            Class
          </label>
          <input
            id="adm-class"
            type="text"
            placeholder="Class"
            value={form.childClass}
            onChange={(e) => setForm({ ...form, childClass: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="adm-age" className="sr-only">
            Child&apos;s age
          </label>
          <input
            id="adm-age"
            type="text"
            placeholder="Child's age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="adm-msg" className="sr-only">
          Message
        </label>
        <textarea
          id="adm-msg"
          rows={4}
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : "Send enquiry"}
      </button>
    </form>
  );
}
