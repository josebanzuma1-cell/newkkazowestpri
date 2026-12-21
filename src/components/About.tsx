import { Reveal, SectionHead, SmartImg } from "./ui";

const JOIN_US_FOR = [
  {
    title: "Quality Nursery & Primary Education",
    body: "Structured foundational learning from Baby Class through Primary 7.",
  },
  {
    title: "Conducive Learning Environment",
    body: "Calm, organised classrooms designed to support concentration and growth.",
  },
  {
    title: "Excellent Customer Service",
    body: "Responsive, welcoming communication with every parent and guardian.",
  },
  {
    title: "Excellent Child Care",
    body: "Attentive supervision for both day scholars and boarding pupils.",
  },
  {
    title: "Excellent Academic Base",
    body: "Strong literacy, numeracy, and UNEB examination preparation.",
  },
  {
    title: "Guidance & Counseling",
    body: "Dedicated mentorship nurturing character, confidence, and discipline.",
  },
  {
    title: "Meaningful Co-Curricular Involvement",
    body: "Guided sports, physical education, and creative student activities.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-white text-ink" aria-label="About Kazo West School">
      <div className="section-pad relative mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12">
        {/* Sticky left column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              index="01"
              label="About Our School"
              tone="dark"
              title={
                <>
                  Our commitment is to give your child the{" "}
                  <span className="text-red">best education ever.</span>
                </>
              }
            />

            <Reveal delay={0.12}>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                P.O. Box 22371, Kampala · UNEB Reg. No. 008212 · Motto:{" "}
                <strong className="font-semibold text-navy">“Fly High With Education”</strong>
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <div className="kenburns h-full">
                  <SmartImg
                    src="images/kazo/upper-primary.jpg"
                    alt="Kazo West pupils in navy blue sweaters and blue-white plaid uniforms"
                    width={886}
                    height={569}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Kazo West pupils in official blue, grey, and white school uniform · We Talk Quality!
              </p>
            </Reveal>
          </div>
        </div>

        {/* Scrolling right column */}
        <div className="space-y-10 lg:col-span-7">
          {/* Mission & Vision */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-7">
                <p className="eyebrow text-blue-accent">Our School Mission</p>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                  To provide &amp; promote individualized education that addresses children’s unique
                  learning styles, character and values for the development of a meaningful society.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-7">
                <p className="eyebrow text-red">Our School Vision</p>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                  To develop a lifelong love of learning by our knowledgeable, dedicated and
                  passionate staff that strives to increase achievement, recognizing the diverse
                  needs of each child.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Join Us For */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                <h3 className="h-lg text-navy">Join Us For</h3>
                <span className="mono-label text-[11px] text-slate-500">Nursery – Primary 7</span>
              </div>
              <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {JOIN_US_FOR.map((item, idx) => (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span className="mono-label mt-0.5 text-xs font-bold tabular-nums text-red">
                      0{idx + 1}.
                    </span>
                    <div>
                      <p className="font-semibold text-navy">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
