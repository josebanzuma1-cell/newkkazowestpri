import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap, reducedMotion } from "../lib/gsap";
import { openQuickRegister } from "../lib/helpers";
import { Magnetic, SmartImg } from "./ui";

type Shot = { src: string; alt: string; caption: string; w: number; h: number };

const CARDS: {
  className: string;
  tilt: string;
  speed: number;
  z: number;
  eager: boolean;
  offset: number;
  shots: Shot[];
}[] = [
  {
    className: "right-[2%] top-0 w-[56%] sm:w-[53%]",
    tilt: "-3.5deg",
    speed: 0.45,
    z: 10,
    eager: true,
    offset: 0,
    shots: [
      {
        src: "images/kazo/campus.jpg",
        w: 1714,
        h: 718,
        caption: "Kazo West Main Campus",
        alt: "Two-storey blue and cream Kazo West school building with pupils along the balcony and entrance stairs",
      },
      {
        src: "images/kazo/upper-primary.jpg",
        w: 886,
        h: 569,
        caption: "Blue & Plaid School Uniform",
        alt: "Kazo West pupils standing neatly in navy sweaters, blue-and-white plaid skirts, and navy socks",
      },
    ],
  },
  {
    className: "left-0 top-[35%] w-[48%] sm:w-[44%]",
    tilt: "4.5deg",
    speed: 0.9,
    z: 20,
    eager: false,
    offset: 2600,
    shots: [
      {
        src: "images/kazo/grey-blue-uniform.jpg",
        w: 480,
        h: 260,
        caption: "Grey & Blue Daily Wear",
        alt: "Kazo West nursery and lower primary pupils in grey dresses, grey shirts, and navy shorts",
      },
      {
        src: "images/kazo/classroom.jpg",
        w: 460,
        h: 265,
        caption: "Focused Classroom Learning",
        alt: "Young Kazo West pupils writing attentively at blue classroom desks",
      },
    ],
  },
  {
    className: "bottom-0 right-[6%] w-[46%] sm:w-[42%]",
    tilt: "-2deg",
    speed: 1.35,
    z: 30,
    eager: false,
    offset: 5000,
    shots: [
      {
        src: "images/kazo/sportswear-standing.jpg",
        w: 847,
        h: 565,
        caption: "White & Red Sportswear",
        alt: "Kazo West pupils wearing white polo shirts, red shorts and skirts, and white socks",
      },
      {
        src: "images/kazo/sweaters-group.jpg",
        w: 798,
        h: 430,
        caption: "Primary Section Pride",
        alt: "Pupils seated together in navy blue school sweaters and white-collar uniforms",
      },
    ],
  },
];

const PHRASE_MS = 4200;

const PHRASES: { lead: string; accent: string }[] = [
  { lead: "Fly High", accent: "With Education." },
  { lead: "Day & Boarding,", accent: "Nursery to P.7." },
  { lead: "Admission Open", accent: "Monday to Sunday." },
  { lead: "Kazo West:", accent: "We Talk Quality!" },
];

export default function Hero({ ready }: { ready: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = reducedMotion();
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    if (!ready || reduced) return;
    const id = window.setInterval(() => setPhrase((p) => (p + 1) % PHRASES.length), PHRASE_MS);
    return () => window.clearInterval(id);
  }, [ready, reduced]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    const els = root.querySelectorAll(".hero-el");
    gsap.set(els, { opacity: 0, y: 24 });
    if (!ready) return;
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.12);
    return () => {
      tl.kill();
    };
  }, [ready]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    const tweens = Array.from(root.querySelectorAll<HTMLElement>("[data-speed]")).map((card) =>
      gsap.to(card, {
        y: () => Number(card.dataset.speed) * 115,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.7 },
      })
    );
    return () =>
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="beams relative flex min-h-svh items-center overflow-hidden bg-navy-3 pt-28 pb-24 sm:pt-32"
      aria-label="Welcome to Kazo West Day & Boarding Nursery and Primary School"
    >
      {/* Full-bleed campus backdrop */}
      <div className="hero-backdrop absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="images/kazo/campus.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-35"
          loading="eager"
          decoding="async"
        />
        <div className="hero-scrim absolute inset-0" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Copy */}
        <div className="relative lg:col-span-7">
          <div className="hero-el flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
            <span className="eyebrow text-sky">Kazo West · Kampala</span>
            <span aria-hidden="true">·</span>
            <span className="mono-label text-[11px] text-slate-300">UNEB Reg. No. 008212</span>
            <span aria-hidden="true">·</span>
            <span className="mono-label text-[11px] text-red-bright font-semibold">Admission Open</span>
          </div>

          <h1 className="h-cycle mt-6 text-white">
            <span className="sr-only">
              Kazo West Day &amp; Boarding Nursery and Primary School — Fly High With Education
            </span>
            <span key={phrase} aria-hidden="true">
              <span className="cycle-line">
                <span>{PHRASES[phrase].lead}</span>
              </span>
              <span className="cycle-line">
                <span className="italic text-sky">{PHRASES[phrase].accent}</span>
              </span>
            </span>
          </h1>

          <p className="hero-el mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            <strong className="font-semibold text-white">
              Kazo West Day &amp; Boarding Nursery and Primary School
            </strong>{" "}
            welcomes learners from Nursery to Primary 7, located 2km from Bwaise traffic lights along
            Nabweru–Katooke &amp; Kazo Roads.
          </p>

          <div className="hero-el mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <button
                type="button"
                onClick={() => openQuickRegister()}
                className="btn btn-red"
              >
                Register Your Child
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </Magnetic>
            <a
              href="#admissions"
              className="btn btn-ghost"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("admissions")
                  ?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
              }}
            >
              Admissions Info
            </a>
          </div>

          <div className="hero-el mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-xs text-slate-300">
            <span>P.O. Box 22371, Kampala</span>
            <span aria-hidden="true">·</span>
            <span>Monday to Sunday, 9:00 AM – 5:00 PM</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Tel: 0776 878 324 · 0753 377 331</span>
          </div>
        </div>

        {/* Postcard reels */}
        <div className="relative h-[420px] sm:h-[520px] lg:col-span-5 lg:h-[580px]">
          {CARDS.map((card) => (
            <div
              key={card.className}
              className={`absolute ${card.className}`}
              data-speed={card.speed}
              style={{ zIndex: card.z }}
            >
              <Reel card={card} running={ready && !reduced} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reel({ card, running }: { card: (typeof CARDS)[number]; running: boolean }) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);

  useEffect(() => {
    if (!running) return;
    let interval = 0;
    const start = window.setTimeout(() => {
      const advance = () =>
        setI((n) => {
          setPrev(n);
          return (n + 1) % card.shots.length;
        });
      advance();
      interval = window.setInterval(advance, 6000);
    }, card.offset);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [running, card.offset, card.shots.length]);

  return (
    <figure
      className="postcard floaty relative"
      style={{ "--tilt": card.tilt, transform: `rotate(${card.tilt})` } as CSSProperties}
    >
      <span className="tape" aria-hidden="true" />
      <div className="relative aspect-[3/2] overflow-hidden bg-slate-200">
        {card.shots.map((shot, n) => (
          <SmartImg
            key={shot.src}
            src={shot.src}
            alt={n === i ? shot.alt : ""}
            width={shot.w}
            height={shot.h}
            loading={card.eager && n === 0 ? "eager" : "lazy"}
            className={`hero-shot ${n === i ? "is-on" : ""} ${n === prev ? "is-prev" : ""}`}
          />
        ))}
      </div>
      <figcaption className="font-display absolute inset-x-0 bottom-2 px-2 text-center text-[12px] font-semibold text-navy sm:text-[13px]">
        {card.shots[i].caption}
      </figcaption>
    </figure>
  );
}
