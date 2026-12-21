import { useState, type FormEvent } from "react";
import {
  BOARDING_OPTIONS,
  CLASS_OPTIONS,
  SCHOOL_INFO,
  buildRegistrationBody,
  buildRegistrationMailto,
  burst,
  copyText,
  toast,
  triggerMailto,
  waLink,
  type RegistrationPayload,
} from "../lib/helpers";
import { Magnetic, Reveal } from "./ui";

const PHONE_RE = /^(\+?\d[\d\s-]{7,15})$/;

export function RegisterForm({
  idPrefix = "",
  compact = false,
}: {
  idPrefix?: string;
  compact?: boolean;
}) {
  const fid = (name: string) => idPrefix + name;

  const [form, setForm] = useState<RegistrationPayload & { consent: boolean }>({
    parent: "",
    phone: "",
    parentEmail: "",
    child: "",
    klass: "",
    section: "Day Scholar",
    notes: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{
    mailtoUrl: string;
    summary: string;
    child: string;
  } | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.parent.trim().length < 2) errs.parent = "Please enter parent or guardian name.";
    if (!PHONE_RE.test(form.phone.trim()))
      errs.phone = "Enter a valid phone number, e.g. 0753 377 331.";
    if (form.parentEmail?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.parentEmail.trim())) {
      errs.parentEmail = "Please enter a valid email address.";
    }
    if (form.child.trim().length < 2) errs.child = "Please enter the child's full name.";
    if (!form.klass) errs.klass = "Please choose a class.";
    if (!form.consent) errs.consent = "Please confirm so the school may contact you.";

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const mailtoUrl = buildRegistrationMailto(form);
    const summary = buildRegistrationBody(form);

    triggerMailto(mailtoUrl);
    setSubmitted({ mailtoUrl, summary, child: form.child.trim() });
    burst(0.5, 0.45);
    toast("Registration ready — send directly to the school email or WhatsApp.", "blue");
  };

  const reset = () => {
    setSubmitted(null);
    setErrors({});
    setForm({
      parent: "",
      phone: "",
      parentEmail: "",
      child: "",
      klass: "",
      section: "Day Scholar",
      notes: "",
      consent: false,
    });
  };

  if (submitted) {
    return (
      <div className="pop-in py-4 text-center">
        <svg viewBox="0 0 52 52" className="mx-auto h-16 w-16" aria-hidden="true">
          <circle cx="26" cy="26" r="24" fill="none" stroke="#1D4ED8" strokeWidth="2.5" opacity="0.25" />
          <circle
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="2.5"
            pathLength={1}
            className="star-draw"
          />
          <path
            d="M15 27l8 8 14-16"
            fill="none"
            stroke="#C81E2B"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="check-draw"
          />
        </svg>

        <h3 className="font-display mt-4 text-2xl font-bold text-navy">
          Registration Ready for {submitted.child}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Your child’s registration has been formatted to go straight to the school email (
          <span className="font-medium text-navy">{SCHOOL_INFO.email}</span>). If your mail app did
          not open automatically, use any direct option below.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={submitted.mailtoUrl} className="btn btn-red !py-3 text-[11px]">
            Open Email App to Send
          </a>
          <a
            href={waLink("256753377331", submitted.summary)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-blue !py-3 text-[11px]"
          >
            Send via WhatsApp
          </a>
          <button
            type="button"
            onClick={async () => {
              const ok = await copyText(submitted.summary);
              toast(ok ? "Registration details copied." : "Copy failed — please select manually.");
            }}
            className="btn btn-ghost-dark !py-3 text-[11px]"
          >
            Copy Details
          </button>
        </div>

        <button
          type="button"
          onClick={reset}
          className="mt-5 text-xs font-medium text-slate-500 underline-offset-4 hover:text-navy hover:underline"
        >
          Register another child
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={compact ? "space-y-3.5" : "space-y-4"} noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={fid("reg-parent")} className="mb-1.5 block text-xs font-semibold text-navy">
            Parent / Guardian Name
          </label>
          <input
            id={fid("reg-parent")}
            className={`field ${errors.parent ? "field-error" : ""}`}
            placeholder="e.g. Sarah Namukasa"
            value={form.parent}
            onChange={(e) => setForm({ ...form, parent: e.target.value })}
            aria-invalid={!!errors.parent}
            aria-describedby={errors.parent ? fid("reg-parent-err") : undefined}
          />
          {errors.parent && (
            <p id={fid("reg-parent-err")} className="mt-1 text-xs text-red">
              {errors.parent}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={fid("reg-phone")} className="mb-1.5 block text-xs font-semibold text-navy">
            Phone / WhatsApp Number
          </label>
          <input
            id={fid("reg-phone")}
            type="tel"
            className={`field ${errors.phone ? "field-error" : ""}`}
            placeholder="e.g. 0753 377 331"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? fid("reg-phone-err") : undefined}
          />
          {errors.phone && (
            <p id={fid("reg-phone-err")} className="mt-1 text-xs text-red">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={fid("reg-child")} className="mb-1.5 block text-xs font-semibold text-navy">
            Child’s Full Name
          </label>
          <input
            id={fid("reg-child")}
            className={`field ${errors.child ? "field-error" : ""}`}
            placeholder="e.g. Daniel Kato"
            value={form.child}
            onChange={(e) => setForm({ ...form, child: e.target.value })}
            aria-invalid={!!errors.child}
            aria-describedby={errors.child ? fid("reg-child-err") : undefined}
          />
          {errors.child && (
            <p id={fid("reg-child-err")} className="mt-1 text-xs text-red">
              {errors.child}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={fid("reg-klass")} className="mb-1.5 block text-xs font-semibold text-navy">
            Applying Class
          </label>
          <select
            id={fid("reg-klass")}
            className={`field ${errors.klass ? "field-error" : ""}`}
            value={form.klass}
            onChange={(e) => setForm({ ...form, klass: e.target.value })}
            aria-invalid={!!errors.klass}
            aria-describedby={errors.klass ? fid("reg-klass-err") : undefined}
          >
            <option value="" disabled>
              Select class…
            </option>
            {CLASS_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.klass && (
            <p id={fid("reg-klass-err")} className="mt-1 text-xs text-red">
              {errors.klass}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <span className="mb-1.5 block text-xs font-semibold text-navy">Study Section</span>
          <div className="flex gap-1.5 rounded-lg bg-[#EEF2F6] p-1">
            {BOARDING_OPTIONS.map((opt) => {
              const active = form.section === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setForm({ ...form, section: opt })}
                  className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active ? "bg-navy text-white shadow-sm" : "text-slate-600 hover:text-navy"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <label htmlFor={fid("reg-email")} className="mb-1.5 block text-xs font-semibold text-navy">
            Parent Email <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id={fid("reg-email")}
            type="email"
            className={`field ${errors.parentEmail ? "field-error" : ""}`}
            placeholder="parent@example.com"
            value={form.parentEmail}
            onChange={(e) => setForm({ ...form, parentEmail: e.target.value })}
            aria-invalid={!!errors.parentEmail}
            aria-describedby={errors.parentEmail ? fid("reg-email-err") : undefined}
          />
          {errors.parentEmail && (
            <p id={fid("reg-email-err")} className="mt-1 text-xs text-red">
              {errors.parentEmail}
            </p>
          )}
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor={fid("reg-notes")} className="mb-1.5 block text-xs font-semibold text-navy">
            Questions or Preferred Visit Day <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <textarea
            id={fid("reg-notes")}
            rows={2}
            className="field"
            placeholder="e.g. Planning to visit Saturday at 10:00 AM for Primary 4 placement."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>
      )}

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-600">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 accent-[#C81E2B]"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            aria-describedby={errors.consent ? fid("reg-consent-err") : undefined}
          />
          <span>
            Send these details directly to{" "}
            <strong className="font-semibold text-navy">{SCHOOL_INFO.email}</strong> so the
            admissions team can reach me about placement.
          </span>
        </label>
        {errors.consent && (
          <p id={fid("reg-consent-err")} className="mt-1 text-xs text-red">
            {errors.consent}
          </p>
        )}
      </div>

      <Magnetic className="w-full">
        <button type="submit" className="btn btn-red w-full justify-center">
          Send Registration to School Email
        </button>
      </Magnetic>
    </form>
  );
}

export default function RegisterSection() {
  return (
    <section
      id="register"
      className="relative bg-white text-ink"
      aria-label="Student online registration"
    >
      <div className="section-pad relative mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-red">05. Direct Admissions</p>
            </Reveal>
            <Reveal delay={0.07}>
              <h2 className="h-xl mt-4 text-navy">
                Quick registration, sent{" "}
                <span className="text-blue-accent">straight to school email.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-5 max-w-md leading-relaxed text-slate-600">
                No accounts or delays. Complete your child’s details once and dispatch the
                application directly to our school inbox at{" "}
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="font-semibold text-navy underline underline-offset-4 hover:text-red"
                >
                  {SCHOOL_INFO.email}
                </a>
                .
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600">
                <div>
                  <p className="font-semibold text-navy">Admission Desk Hours</p>
                  <p className="mt-0.5">{SCHOOL_INFO.hours}</p>
                </div>
                <div>
                  <p className="font-semibold text-navy">Classes Enrolling</p>
                  <p className="mt-0.5">{SCHOOL_INFO.levels}</p>
                </div>
                <div>
                  <p className="font-semibold text-navy">School Registration</p>
                  <p className="mt-0.5">
                    {SCHOOL_INFO.unebReg} · {SCHOOL_INFO.poBox}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,23,42,0.18)] sm:p-9">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-navy">
                      Student Registration Form
                    </h3>
                    <p className="text-xs text-slate-500">
                      Nursery (Baby – Top Class) &amp; Primary (P.1 – P.7)
                    </p>
                  </div>
                  <span className="mono-label text-[11px] font-semibold text-red">
                    Direct Email Delivery
                  </span>
                </div>
                <RegisterForm idPrefix="page-" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
