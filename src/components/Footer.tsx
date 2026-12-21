import { SCHOOL_INFO, SCHOOL_PHONES, openQuickRegister } from "../lib/helpers";
import Logo from "./Logo";

const QUICK_LINKS = [
  { id: "about", label: "Mission & Vision" },
  { id: "programs", label: "Programs & Care" },
  { id: "gallery", label: "Facilities & Gallery" },
  { id: "admissions", label: "Admissions" },
  { id: "register", label: "Direct Registration" },
  { id: "contact", label: "Contact & Map" },
];

export default function Footer() {
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(`#${id}`, { offset: -64 });
    else el.scrollIntoView({ behavior: "auto" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-3 text-white" aria-label="Footer">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <a href="#top" onClick={go("top")} className="flex items-center gap-3.5" aria-label="Back to top">
            <Logo className="h-14 w-14 shrink-0" title="" />
            <div>
              <span className="font-display block text-lg font-bold leading-tight text-white">
                {SCHOOL_INFO.name}
              </span>
              <span className="mono-label mt-1 block text-[10px] text-sky">
                {SCHOOL_INFO.unebReg} · {SCHOOL_INFO.poBox}
              </span>
            </div>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
            {SCHOOL_INFO.commitment} Located {SCHOOL_INFO.location}.
          </p>
          <p className="font-display mt-5 text-lg font-semibold italic text-sky">
            “{SCHOOL_INFO.motto}” · {SCHOOL_INFO.tagline}
          </p>
        </div>

        <nav className="md:col-span-3" aria-label="Footer">
          <p className="eyebrow text-sky">Explore</p>
          <ul className="mt-5 space-y-3">
            {QUICK_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="eyebrow text-sky">Reach Us</p>
          <ul className="mt-5 space-y-2">
            {SCHOOL_PHONES.map((p) => (
              <li key={p.tel}>
                <a
                  href={`tel:${p.tel}`}
                  className="text-sm tabular-nums text-slate-300 transition-colors hover:text-white"
                >
                  {p.value}
                </a>
              </li>
            ))}
            <li className="pt-1">
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="text-sm text-slate-300 transition-colors hover:text-white"
              >
                {SCHOOL_INFO.email}
              </a>
            </li>
          </ul>
          <button
            type="button"
            onClick={() => openQuickRegister()}
            className="btn btn-red mt-6 !px-5 !py-2.5 text-[11px]"
          >
            Quick Registration
          </button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-5 py-6 sm:flex-row sm:px-8">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} {SCHOOL_INFO.name} · {SCHOOL_INFO.poBox}
          </p>
          <p className="text-xs text-slate-400">
            {SCHOOL_INFO.hours} · {SCHOOL_INFO.levels}
          </p>
        </div>
      </div>
    </footer>
  );
}
