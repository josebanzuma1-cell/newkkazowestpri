import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const MOTTO = "FLY HIGH WITH EDUCATION";
const GLYPHS = "FLYHIGHWITHEUCATON08212";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [text, setText] = useState("");
  const [lifting, setLifting] = useState(false);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setLifting(true);
      onDoneRef.current();
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setText(MOTTO);
      const t = window.setTimeout(finish, 300);
      return () => window.clearTimeout(t);
    }

    const DECODE_MS = 1450;
    const t0 = performance.now();

    const interval = window.setInterval(() => {
      const progress = (performance.now() - t0) / DECODE_MS;
      const resolved = Math.floor(progress * MOTTO.length);
      setText(
        MOTTO.split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < resolved) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      if (resolved >= MOTTO.length) {
        window.clearInterval(interval);
        setText(MOTTO);
        window.setTimeout(finish, 340);
      }
    }, 40);

    const failsafe = window.setTimeout(finish, DECODE_MS + 1400);

    const onVisibility = () => {
      if (document.hidden) finish();
    };
    document.addEventListener("visibilitychange", onVisibility);
    if (document.hidden) finish();

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(failsafe);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className={`preloader ${lifting ? "lift" : ""}`}>
      <p className="sr-only" role="status">
        Loading Kazo West Day &amp; Boarding Nursery and Primary School
      </p>
      <Logo className="h-24 w-24 drop-shadow-[0_0_24px_rgba(96,165,250,0.3)]" title="" />
      <p
        className="mono-label text-xs text-sky sm:text-sm"
        style={{ minHeight: "1.5em", letterSpacing: "0.34em" }}
        aria-hidden="true"
      >
        {text || "\u00A0"}
      </p>
      <p className="mono-label text-[10px] text-slate-400" aria-hidden="true">
        Kazo West P. School · UNEB Reg. No. 008212
      </p>
    </div>
  );
}
