"use client";

import { useState, type FormEvent } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitted) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setEmailError("");
    setEmail("");
    setSubmitted(true);
  }

  return (
    <div className="metallic-gradient border border-outline-variant/50 rounded-lg p-8 shadow-lg">
      <h2 className="font-headline-lg text-headline-lg text-on-surface mb-8">
        Send an Inquiry
      </h2>

      <div role="status" aria-live="polite">
        {submitted && (
          <p className="font-body-md text-body-md text-on-surface bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 mb-6">
            Thanks for reaching out to CIT Inc. We&apos;ve received your
            enquiry and a member of our team will be in touch shortly.
          </p>
        )}
      </div>

      <form className="space-y-6" onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
              Name
            </label>
            <input
              className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors disabled:opacity-50"
              placeholder="Full Name"
              type="text"
              disabled={submitted}
            />
          </div>
          <div>
            <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
              Company
            </label>
            <input
              className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors disabled:opacity-50"
              placeholder="Company Name"
              type="text"
              disabled={submitted}
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block font-label-caps text-label-caps text-on-surface-variant mb-2"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors disabled:opacity-50"
            placeholder="corporate@email.com"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError("");
            }}
            disabled={submitted}
            aria-invalid={emailError ? "true" : undefined}
            aria-describedby={emailError ? "contact-email-error" : undefined}
          />
          {emailError && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-2 text-sm text-error"
            >
              {emailError}
            </p>
          )}
        </div>
        <div>
          <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
            Subject
          </label>
          <select
            className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors appearance-none disabled:opacity-50"
            disabled={submitted}
          >
            <option>Technical Sales</option>
            <option>Global Support</option>
            <option>ISO Inquiry</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">
            Message
          </label>
          <textarea
            className="w-full bg-surface-dim border border-outline-variant/50 rounded px-4 py-3 text-on-surface focus:border-tertiary focus:ring-1 focus:ring-tertiary focus:outline-none transition-colors disabled:opacity-50"
            placeholder="Detailed inquiry specifications..."
            rows={5}
            disabled={submitted}
          ></textarea>
        </div>
        <button
          className="w-full bg-tertiary text-on-tertiary font-label-caps text-label-caps py-4 rounded hover:bg-tertiary-container transition-colors active:scale-95 disabled:opacity-50 disabled:hover:bg-tertiary disabled:active:scale-100"
          type="submit"
          disabled={submitted}
        >
          {submitted ? "Submitted" : "Submit Inquiry"}
        </button>
      </form>
    </div>
  );
}
