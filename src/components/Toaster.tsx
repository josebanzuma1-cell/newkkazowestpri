import { useEffect, useState } from "react";

type Toast = { id: string; message: string; tone: "blue" | "red" | "plain" };

export default function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as Toast;
      setToasts((prev) => [...prev.slice(-3), detail]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== detail.id));
      }, 4600);
    };
    window.addEventListener("kazo:toast", handler);
    return () => window.removeEventListener("kazo:toast", handler);
  }, []);

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-[360] flex w-[min(92vw,380px)] flex-col gap-3"
      role="status"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast-in pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3.5 shadow-2xl backdrop-blur-md ${
            t.tone === "red"
              ? "border-red/60 bg-navy-3/95 text-white"
              : "border-sky/35 bg-navy-3/95 text-white"
          }`}
        >
          <span
            className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
              t.tone === "red" ? "bg-red-bright" : "bg-sky"
            }`}
            aria-hidden="true"
          />
          <p className="text-sm leading-snug">{t.message}</p>
          <button
            onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
            className="ml-auto shrink-0 rounded p-1 text-slate-400 transition hover:text-white"
            aria-label="Dismiss notification"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
