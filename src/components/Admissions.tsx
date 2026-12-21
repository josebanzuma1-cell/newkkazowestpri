import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "../lib/gsap";
import { SCHOOL_INFO, SCHOOL_PHONES, openQuickRegister, toast, waLink } from "../lib/helpers";
import { Magnetic, Reveal } from "./ui";

const STEPS = [
  {
    title: "Complete Quick Online Registration",
    copy: "Fill out the child registration form — it attaches directly to the school's admissions email so our office receives your child's details immediately.",
  },
  {
    title: "Visit the Campus (Mon – Sun)",
    copy: `Our admissions desk is open Monday to Sunday, 9:00 AM – 5:00 PM (${SCHOOL_INFO.location}).`,
  },
  {
    title: "Placement & Document Check",
    copy: "Meet our qualified teachers for class placement (Nursery to Primary 7, Day or Boarding) and present recent academic reports where applicable.",
  },
  {
    title: "Confirm Enrolment & Uniforms",
    copy: "Settle the affordable term charges, collect your child's uniform guide, and begin learning.",
  },
];

const DONT_MISS = [
  "Quality education at the most affordable and considerate charges.",
  "A school that respects all religious denominations.",
  "A school that discovers and develops the child's skills and talents.",
  "A secure place for the well-being of your child.",
  "A school that raises your child's inspirations for a bright future.",
  "A school with the most qualified, experienced, and dynamic teachers.",
  "A school that will provide your child with good feeding.",
];

const CHECKLIST_DOWNLOADS = [
  {
    title: "2027 Nursery & Primary Day Checklist",
    audience: "Baby – Top Class & Primary 1 – 7 (Day Scholars)",
    meta: "PDF · 1 page · Classroom & stationery items",
    note: "Includes exercise books, pencils, colours, clear bags, rulers, geometry sets, and Bibles/Qurans.",
    href: "/assets/aistudio/2027_NUR___PRI_REQUIREMENTS__CHECKLIST-DAY_b80bf949.pdf",
    filename: "Kazo-West-2027-Nursery-Primary-Day-Checklist.pdf",
  },
  {
    title: "Boarders’ Personal & Classroom Checklist",
    audience: "Primary Boarding Section (P.1 – P.7)",
    meta: "PDF · 2 pages · 35 personal + 17 classroom items",
    note: "All requirements must be cleared on the very first day the child reports to school.",
    href: "/assets/aistudio/3._BOARDERS__CHECKLIST_93da1bfc.pdf",
    filename: "Kazo-West-Boarders-Requirements-Checklist.pdf",
  },
];

export default function Admissions() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line || reducedMotion()) return;
    const tween = gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: line, start: "top 75%", end: "bottom 55%", scrub: 0.6 },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="admissions" className="beams relative overflow-hidden bg-navy text-white" aria-label="Admissions information">
      <div className="section-pad relative mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Sticky left column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow text-sky">04. Admissions Open</p>
              </Reveal>
              <Reveal delay={0.07}>
                <h2 className="h-xl mt-4 text-white">
                  Monday to Sunday, <span className="italic text-sky">9:00 AM – 5:00 PM.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-5 max-w-md leading-relaxed text-slate-300">
                  Enrolment is open for <strong className="text-white">Nursery through Primary 7</strong>{" "}
                  in both Day and Boarding sections. Register online in under a minute or walk into our
                  admissions office any day of the week.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-7 rounded-xl border border-white/12 bg-navy-2/70 p-6">
                  <p className="eyebrow text-sky">Don’t Miss</p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-200">
                    {DONT_MISS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-red-bright" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={() => openQuickRegister()}
                      className="btn btn-red"
                    >
                      Open Quick Registration
                    </button>
                  </Magnetic>
                  <a
                    href={waLink(
                      "256753377331",
                      "Hello Kazo West Nursery & Primary School! We would like to inquire about admissions."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                    aria-label="Chat with Kazo West admissions on WhatsApp"
                  >
                    WhatsApp Admissions
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right column: 4-step journey + Downloadable Checklists + Call banner */}
          <div className="relative lg:col-span-7">
            <div
              className="absolute bottom-6 left-[22px] top-2 w-px bg-white/15 sm:left-[26px]"
              aria-hidden="true"
            >
              <div
                ref={lineRef}
                className="h-full w-full origin-top bg-gradient-to-b from-sky via-blue-400 to-red-bright"
              />
            </div>

            <ol className="space-y-9">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 0.06}>
                    <div className="group relative flex gap-6 sm:gap-8">
                      <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-sky bg-navy font-display text-lg font-bold text-white transition-transform duration-300 group-hover:scale-105 sm:h-[52px] sm:w-[52px] sm:text-xl">
                        {i + 1}
                      </span>
                      <div className="glass -mt-1 flex-1 rounded-xl p-6 transition-colors duration-300 group-hover:border-sky/45 sm:p-7">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                            {s.title}
                          </h3>
                          <span className="mono-label text-[11px] tabular-nums text-sky">
                            Step {i + 1} of 4
                          </span>
                        </div>
                        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                          {s.copy}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            {/* Downloadable Requirements Checklists */}
            <Reveal delay={0.08}>
              <div className="mt-11 rounded-2xl border border-slate-200 bg-white p-7 text-ink sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                  <div>
                    <p className="eyebrow text-red">Required School Supplies</p>
                    <h3 className="font-display mt-1.5 text-2xl font-bold text-navy">
                      Download Your Reporting Checklist
                    </h3>
                  </div>
                  <span className="mono-label text-[11px] text-slate-500">Official School PDFs</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Please download the official requirements checklist for your child’s section so
                  everything is ready before reporting day.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {CHECKLIST_DOWNLOADS.map((doc) => (
                    <div
                      key={doc.href}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-blue-accent">{doc.audience}</p>
                        <h4 className="font-display mt-1.5 text-lg font-bold leading-snug text-navy">
                          {doc.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">{doc.note}</p>
                        <p className="mt-3 text-[11px] text-slate-500">{doc.meta}</p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={doc.href}
                          download={doc.filename}
                          onClick={() =>
                            toast(`Downloading ${doc.title}…`, "blue")
                          }
                          className="btn btn-red !px-4 !py-2.5 text-[10.5px]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.3"
                            aria-hidden="true"
                          >
                            <path
                              d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          Download PDF
                        </a>
                        <a
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-navy underline-offset-4 hover:text-red hover:underline"
                        >
                          View PDF
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative mt-9 overflow-hidden rounded-2xl bg-red p-8 text-white sm:p-10">
                <p className="eyebrow text-white/85">We Talk Quality!</p>
                <p className="font-display mt-3 max-w-lg text-2xl font-bold leading-snug sm:text-3xl">
                  Visit us 2km from Bwaise traffic lights along Nabweru–Katooke &amp; Kazo Roads.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {SCHOOL_PHONES.slice(0, 3).map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="inline-flex items-center gap-2 font-medium tabular-nums underline-offset-4 hover:underline"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.8.7a2 2 0 0 1 1.7 2Z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {p.value}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
