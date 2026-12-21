import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger, reducedMotion } from "../lib/gsap";

type Panel = {
  tag: string;
  title: string;
  copy: string;
  highlights: string[];
  dark: boolean;
  icon: ReactNode;
};

const icon = (path: ReactNode) => (
  <svg
    viewBox="0 0 48 48"
    className="pc-icon h-11 w-11"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {path}
  </svg>
);

const DRAG_THRESHOLD = 5;

const PANELS: Panel[] = [
  {
    tag: "Early Years",
    title: "Nursery Section",
    copy: "A warm, structured start for Baby, Middle, and Top Class learners — recognizing each child's unique learning style from day one.",
    highlights: ["Baby Class", "Middle Class", "Top Class"],
    dark: false,
    icon: icon(
      <>
        <rect x="7" y="25" width="14" height="14" rx="2" />
        <rect x="27" y="25" width="14" height="14" rx="2" />
        <rect x="17" y="9" width="14" height="14" rx="2" />
        <path d="M22 14h4M24 12v4" />
      </>
    ),
  },
  {
    tag: "UNEB Reg. No. 008212",
    title: "Primary 1 – 7 Academics",
    copy: "An excellent academic base taught by qualified, experienced, and dynamic teachers committed to lifting every learner's achievement.",
    highlights: ["Day & Boarding", "Individualized Attention", "Strong Literacy & Numeracy"],
    dark: true,
    icon: icon(
      <>
        <path d="M24 12c-4-3.2-9.5-4-15-2.6V38c5.5-1.4 11-.6 15 2.6 4-3.2 9.5-4 15-2.6V9.4C33.5 8 28 8.8 24 12Z" />
        <path d="M24 12v28.6" />
      </>
    ),
  },
  {
    tag: "Character & Faith",
    title: "Guidance, Values & Respect",
    copy: "A school that respects all religious denominations while nurturing discipline, guidance and counseling, and lifelong moral values.",
    highlights: ["Guidance & Counseling", "All Denominations Respected", "Safe Environment"],
    dark: false,
    icon: icon(
      <>
        <path d="M24 6l14 5v12c0 9-6 15.5-14 19-8-3.5-14-10-14-19V11l14-5Z" />
        <path d="M18 24l4 4 8-8" />
      </>
    ),
  },
  {
    tag: "Skills & Talents",
    title: "Co-Curricular Involvement",
    copy: "Meaningful and guided co-curricular programmes, sportswear days, and ample compound space that help discover every child's talents.",
    highlights: ["Ample Activity Grounds", "Guided Sports & PE", "Talent Discovery"],
    dark: true,
    icon: icon(
      <>
        <circle cx="24" cy="24" r="14" />
        <path d="M12 18c6 4 18 4 24 0M24 10v28" />
      </>
    ),
  },
  {
    tag: "Day & Boarding Care",
    title: "Boarding, Feeding & Health",
    copy: "Spacious dormitories, good balanced feeding, and a well-equipped school sickbay so parents can trust their child's daily well-being.",
    highlights: ["Spacious Dormitories", "Good Feeding", "Well-Equipped Sickbay"],
    dark: false,
    icon: icon(
      <>
        <path d="M8 22l16-12 16 12v16H8V22Z" />
        <path d="M20 38V26h8v12" />
      </>
    ),
  },
];

export default function Programs() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const dragRef = useRef<{ startX: number; startScroll: number } | null>(null);
  const [progress, setProgress] = useState(0);
  const [panel, setPanel] = useState(0);
  const [reduced] = useState(() => reducedMotion());

  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;

    const distance = () => track.scrollWidth - window.innerWidth + 64;
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setProgress(self.progress);
          setPanel(Math.min(PANELS.length - 1, Math.round(self.progress * (PANELS.length - 1))));
        },
      },
    });
    stRef.current = tween.scrollTrigger!;

    return () => {
      stRef.current = null;
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (reduced) return;
    if ((e.target as HTMLElement).closest("a, button, input, select, textarea")) return;
    dragRef.current = { startX: e.clientX, startScroll: window.scrollY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    const st = stRef.current;
    if (!drag || !st || reduced) return;
    const dx = drag.startX - e.clientX;
    if (Math.abs(dx) < DRAG_THRESHOLD) return;
    const target = Math.max(st.start, Math.min(st.end, drag.startScroll + dx));
    const lenis = (window as unknown as { __lenis?: { scrollTo: (v: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(target, { immediate: true });
    else window.scrollTo(0, target);
  };
  const endDrag = () => (dragRef.current = null);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="beams relative overflow-hidden bg-navy-3"
      aria-label="School programs"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="programs-shell relative flex min-h-svh flex-col justify-center">
        <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <p className="eyebrow text-sky">02. Programs &amp; Care</p>
            <h2 className="h-xl programs-title mt-4 max-w-2xl text-white">
              Built around every child’s <span className="italic text-sky">bright future.</span>
            </h2>
          </div>
          <div className="hidden text-right sm:block">
            <p className="mono-label text-[11px] tabular-nums text-slate-300">
              {String(panel + 1).padStart(2, "0")} / {String(PANELS.length).padStart(2, "0")}
            </p>
            <p className="mono-label mt-1.5 text-[10px] text-slate-400">Drag or scroll</p>
          </div>
        </div>

        <div className="programs-progress mx-auto w-full max-w-[1440px] px-5 sm:px-8">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky to-red-bright"
              style={{
                width: `${Math.max(5, progress * 100)}%`,
                transition: reduced ? "none" : "width 0.15s linear",
              }}
            />
          </div>
        </div>

        <div
          ref={trackRef}
          className={`programs-track flex gap-6 pl-5 pr-[10vw] sm:pl-8 ${
            reduced ? "no-scrollbar w-full snap-x snap-mandatory overflow-x-auto" : "will-change-transform"
          }`}
          style={{ width: reduced ? "100%" : "max-content" }}
        >
          {PANELS.map((p, i) => (
            <article
              key={p.title}
              className={`program-card group relative flex w-[86vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border transition-colors duration-300 sm:w-[430px] ${
                p.dark
                  ? "border-white/12 bg-navy-2 text-white"
                  : "border-slate-200 bg-white text-ink"
              }`}
            >
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className={p.dark ? "text-sky" : "text-red"}>{p.icon}</span>
                  <span
                    className={`mono-label text-[11px] ${
                      p.dark ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    0{i + 1} · {p.tag}
                  </span>
                </div>
                <h3 className={`h-lg pc-title max-w-[18ch] ${p.dark ? "text-white" : "text-navy"}`}>
                  {p.title}
                </h3>
                <p
                  className={`pc-copy max-w-[36ch] leading-relaxed ${
                    p.dark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {p.copy}
                </p>
              </div>

              <div
                className={`pc-chips relative border-t pt-4 text-xs ${
                  p.dark ? "border-white/12 text-slate-300" : "border-slate-200 text-slate-600"
                }`}
              >
                {p.highlights.join(" · ")}
              </div>
            </article>
          ))}

          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("gallery");
              if (!el) return;
              const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: object) => void } }).__lenis;
              if (lenis) lenis.scrollTo("#gallery", { offset: -64 });
              else el.scrollIntoView({ behavior: "auto" });
            }}
            className="program-card group flex w-[70vw] shrink-0 snap-start flex-col items-start justify-center rounded-2xl border border-dashed border-sky/45 bg-navy/40 text-white transition-colors hover:bg-navy/70 sm:w-[360px]"
          >
            <span className="eyebrow text-sky">Next section</span>
            <p className="font-display mt-4 text-3xl font-bold text-white">
              Explore our <span className="italic text-red-bright">facilities →</span>
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Library, computer lab, dormitories, sickbay &amp; compound photos.
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
