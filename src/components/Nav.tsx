import { useEffect, useState } from "react";
import { openQuickRegister } from "../lib/helpers";
import Logo from "./Logo";

const LINKS = [
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "gallery", label: "Facilities" },
  { id: "admissions", label: "Admissions" },
  { id: "contact", label: "Contact" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(`#${id}`, { offset: -64, duration: 1.2 });
  else el.scrollIntoView({ behavior: "auto", block: "start" });
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 30);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, y / max) : 0);
        let current = "";
        for (const l of LINKS) {
          const el = document.getElementById(l.id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = l.id;
        }
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (lenis) (open ? lenis.stop() : lenis.start());
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 240 : 0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[300] transition-all duration-300 ${
          scrolled ? "border-b border-white/10 bg-navy-3/90 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="absolute left-0 top-0 h-[2.5px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-sky to-red-bright transition-[width] duration-150 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <nav
          className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8"
          aria-label="Primary"
        >
          {/* Zone 1: Single-line brand lockup */}
          <a
            href="#top"
            onClick={go("top")}
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap"
            aria-label="Kazo West Day & Boarding Nursery and Primary School — back to top"
          >
            <Logo
              className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105"
              title=""
            />
            <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
              Kazo West P. School
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className={`nav-link text-slate-300 ${active === l.id ? "text-white" : ""}`}
                  aria-current={active === l.id ? "true" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Zone 3: 1 primary action */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => openQuickRegister()}
              className="btn btn-red hidden !px-5 !py-2.5 text-[11px] sm:inline-flex"
            >
              Register Now
            </button>
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-white/25 transition hover:border-sky lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <span className="h-[2px] w-5 bg-white" />
              <span className="h-[2px] w-3.5 bg-red-bright" style={{ marginRight: "6px" }} />
              <span className="h-[2px] w-5 bg-white" />
            </button>
          </div>
        </nav>
      </header>

      {/* full-screen mobile menu */}
      <div
        className={`fixed inset-0 z-[320] flex flex-col bg-navy-3 transition-all duration-400 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <div className="beams-soft absolute inset-0" aria-hidden="true" />
        <div className="relative flex items-center justify-between px-5 py-4 sm:px-8">
          <span className="eyebrow text-sky">Menu</span>
          <button
            onClick={() => setOpen(false)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-sky"
            aria-label="Close menu"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <ul className="relative flex flex-1 flex-col justify-center gap-1 px-8">
          {LINKS.map((l, i) => (
            <li
              key={l.id}
              className="overflow-hidden"
              style={{
                transition: "transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.55s",
                transitionDelay: open ? `${0.06 + i * 0.05}s` : "0s",
                transform: open ? "translateY(0)" : "translateY(110%)",
                opacity: open ? 1 : 0,
              }}
            >
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                className="group flex items-baseline gap-4 py-2.5"
                tabIndex={open ? 0 : -1}
              >
                <span className="mono-label text-[11px] text-sky">0{i + 1}</span>
                <span className="font-display text-4xl font-bold text-white transition group-hover:text-sky sm:text-5xl">
                  {l.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div
          className="relative px-8 pb-10"
          style={{ transition: "opacity 0.45s 0.3s", opacity: open ? 1 : 0 }}
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              window.setTimeout(() => openQuickRegister(), 220);
            }}
            className="btn btn-red w-full justify-center"
          >
            Quick Registration
          </button>
          <p className="mono-label mt-5 text-center text-[10px] text-slate-400">
            Fly High With Education · 0753 377 331
          </p>
        </div>
      </div>
    </>
  );
}
