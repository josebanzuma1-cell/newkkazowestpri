import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal, SectionHead, SmartImg } from "./ui";

type Shot = { src: string; alt: string; caption: string; category: string; w: number; h: number };

const FACILITIES = [
  { name: "Fully Stocked School Library", detail: "Quiet reading and study resources across all primary classes." },
  { name: "Accommodative School Main Hall", detail: "Assemblies, indoor functions, and school celebrations." },
  { name: "Spacious Classrooms", detail: "Bright, airy rooms with dedicated desks and learning charts." },
  { name: "Spacious Dormitories", detail: "Comfortable, supervised boarding accommodation." },
  { name: "Well-Equipped Sickbay", detail: "On-site first aid and learner health care." },
  { name: "Ample Free-Activity Space", detail: "Open grounds for play, sports, and physical education." },
  { name: "Computer Lab", detail: "Hands-on digital literacy and practical ICT skills." },
];

const SHOTS: Shot[] = [
  {
    src: "images/kazo/campus.jpg",
    alt: "Kazo West Day & Boarding Nursery and Primary School main blue-and-cream building with pupils on the balcony and steps",
    caption: "Main Campus Building",
    category: "Campus",
    w: 1714,
    h: 718,
  },
  {
    src: "images/kazo/plaid-uniforms.jpg",
    alt: "Girls seated in blue-and-white checkered school dresses with navy socks",
    caption: "Blue & White Checkered Uniform",
    category: "Uniforms",
    w: 808,
    h: 493,
  },
  {
    src: "images/kazo/sweaters-group.jpg",
    alt: "Boys and girls in navy blue sweaters, shorts, and plaid skirts",
    caption: "Primary Pupils in Navy Sweaters",
    category: "Pupils",
    w: 798,
    h: 430,
  },
  {
    src: "images/kazo/sportswear-seated.jpg",
    alt: "Pupils seated in white polo shirts and red sports shorts and skirts",
    caption: "White & Red Sports Kit",
    category: "Co-Curricular",
    w: 798,
    h: 414,
  },
  {
    src: "images/kazo/upper-primary.jpg",
    alt: "Upper primary girls lined up in navy sweaters and plaid skirts by the green hedge",
    caption: "Upper Primary Cohort",
    category: "Primary",
    w: 886,
    h: 569,
  },
  {
    src: "images/kazo/classroom.jpg",
    alt: "Nursery and lower primary children writing at blue classroom desks beside wall charts",
    caption: "Focused Classroom Work",
    category: "Academics",
    w: 460,
    h: 265,
  },
  {
    src: "images/kazo/grey-blue-uniform.jpg",
    alt: "Nursery and lower primary pupils in grey dresses, grey shirts, and navy shorts under the arched walkway",
    caption: "Grey & Blue Nursery Uniform",
    category: "Nursery",
    w: 480,
    h: 260,
  },
  {
    src: "images/kazo/sportswear-standing.jpg",
    alt: "Two rows of pupils standing in white shirts and red sports wear on the stone terraces",
    caption: "Games & Physical Education",
    category: "Sports",
    w: 847,
    h: 565,
  },
];

function GalleryTile({ shot, onClick }: { shot: Shot; onClick: () => void }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Reveal className="mb-5 break-inside-avoid sm:mb-6">
      <button
        onClick={onClick}
        className="gallery-img-wrap group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-left"
        aria-label={`Open photo: ${shot.caption}`}
      >
        <SmartImg
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          width={shot.w}
          height={shot.h}
          onLoad={() => setLoaded(true)}
          className={`block w-full ${loaded ? "loaded" : "loading"}`}
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-3/85 via-navy-3/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between gap-3 px-4 py-3.5 transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
          <span>
            <span className="block font-display text-sm font-semibold text-white sm:text-base">
              {shot.caption}
            </span>
            <span className="mono-label block text-[10px] text-slate-300">{shot.category}</span>
          </span>
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </Reveal>
  );
}

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = idx !== null;

  const close = useCallback(() => setIdx(null), []);
  const step = useCallback(
    (d: number) => setIdx((i) => (i === null ? i : (i + d + SHOTS.length) % SHOTS.length)),
    []
  );

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const restoreTo = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key === "ArrowRight") return step(1);
      if (e.key === "ArrowLeft") return step(-1);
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
      restoreTo?.focus?.();
    };
  }, [open, close, step]);

  return (
    <section id="gallery" className="relative bg-[#EEF2F6] text-ink" aria-label="School facilities and gallery">
      <div className="section-pad relative mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            index="03"
            label="Facilities & Campus Life"
            tone="dark"
            title={
              <>
                Equipped spaces for <span className="text-red">every learner.</span>
              </>
            }
          />
          <Reveal delay={0.12}>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              From our computer lab and stocked library to spacious dormitories, sickbay, and active grounds.
            </p>
          </Reveal>
        </div>

        {/* 7 Facilities Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.04}>
              <div className="h-full rounded-xl border border-slate-200 bg-white p-6">
                <p className="mono-label text-[11px] font-semibold tabular-nums text-blue-accent">
                  0{i + 1}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-navy">{f.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3">
          {SHOTS.map((s, i) => (
            <GalleryTile key={s.src} shot={s} onClick={() => setIdx(i)} />
          ))}
        </div>
      </div>

      {open && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[340] flex flex-col bg-navy-3/96 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${idx! + 1} of ${SHOTS.length}: ${SHOTS[idx!].caption}`}
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="mono-label text-xs tabular-nums text-slate-300">
              {String(idx! + 1).padStart(2, "0")} / {String(SHOTS.length).padStart(2, "0")} · {SHOTS[idx!].category}
            </p>
            <button
              ref={closeRef}
              onClick={close}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-sky"
              aria-label="Close photo viewer"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => step(-1)}
              className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy/70 text-white transition hover:border-sky sm:left-6"
              aria-label="Previous photo"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <figure className="pop-in max-h-full" onClick={close}>
              <SmartImg
                src={SHOTS[idx!].src}
                alt={SHOTS[idx!].alt}
                className="max-h-[74vh] max-w-full rounded-lg object-contain shadow-2xl"
              />
              <figcaption className="font-display mt-4 text-center text-lg font-semibold text-white">
                {SHOTS[idx!].caption}
              </figcaption>
            </figure>
            <button
              onClick={() => step(1)}
              className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy/70 text-white transition hover:border-sky sm:right-6"
              aria-label="Next photo"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
