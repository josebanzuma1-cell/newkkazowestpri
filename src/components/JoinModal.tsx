import { useCallback, useEffect, useRef, useState } from "react";
import { SCHOOL_INFO, prefersReduced } from "../lib/helpers";
import { RegisterForm } from "./RegisterSection";

/* Pop up shortly after the site finishes its opening lift for quick registration. */
const OPEN_DELAY_MS = 1100;

export default function JoinModal({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false);
  const [isPhone, setIsPhone] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches
  );

  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreTo = useRef<HTMLElement | null>(null);
  const autoOpened = useRef(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const onChange = () => setIsPhone(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* Automatic popup when the website opens */
  useEffect(() => {
    if (!ready || autoOpened.current) return;
    autoOpened.current = true;
    const t = window.setTimeout(() => setOpen(true), prefersReduced() ? 400 : OPEN_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [ready]);

  /* Global trigger so any "Register Now" button opens this quick modal */
  useEffect(() => {
    const onTrigger = () => setOpen(true);
    window.addEventListener("kazo:open-register", onTrigger);
    return () => window.removeEventListener("kazo:open-register", onTrigger);
  }, []);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    restoreTo.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !dialog) return;
      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      restoreTo.current?.focus?.();
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      className={`fixed inset-0 z-[350] flex justify-center bg-navy-3/85 backdrop-blur-sm ${
        isPhone ? "items-end px-0" : "items-center px-4 py-6"
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-register-title"
      data-lenis-prevent
      onMouseDown={(e) => {
        if (!panelRef.current?.contains(e.target as Node)) close();
      }}
    >
      <div
        ref={panelRef}
        className={
          isPhone
            ? "pop-in relative flex max-h-[92vh] w-full flex-col rounded-t-3xl bg-white px-5 pb-5 pt-5 text-ink shadow-2xl"
            : "pop-in relative flex max-h-[90vh] w-full max-w-xl flex-col rounded-2xl border border-slate-200 bg-white p-7 text-ink shadow-2xl"
        }
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="eyebrow text-red">Admission Is Open · Mon–Sun 9AM–5PM</p>
            <h2 id="quick-register-title" className="h-lg mt-1.5 text-navy">
              Quick Child Registration
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {SCHOOL_INFO.name} · Direct to {SCHOOL_INFO.email}
            </p>
          </div>
          <button
            ref={closeRef}
            onClick={close}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-navy hover:text-navy"
            aria-label="Close quick registration"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div
          tabIndex={0}
          data-lenis-prevent
          className="join-scroll mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1"
        >
          <RegisterForm idPrefix="modal-" compact />
        </div>

        <div className="mt-4 flex shrink-0 justify-center border-t border-slate-200 pt-3">
          <button
            type="button"
            onClick={close}
            className="text-xs font-medium text-slate-500 transition hover:text-navy"
          >
            Close and explore the school website
          </button>
        </div>
      </div>
    </div>
  );
}
