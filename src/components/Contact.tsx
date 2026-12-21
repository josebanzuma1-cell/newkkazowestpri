import { Reveal, SectionHead } from "./ui";
import { SCHOOL_INFO, SCHOOL_PHONES, waLink } from "../lib/helpers";

export default function Contact() {
  return (
    <section
      id="contact"
      className="beams relative overflow-hidden bg-navy-3 text-white"
      aria-label="Contact and location"
    >
      <div className="section-pad relative mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionHead
          index="06"
          label="Contact & Location"
          title={
            <>
              Visit <span className="italic text-sky">Kazo West</span> today.
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Info cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <Reveal>
              <div className="glass h-full rounded-xl p-6">
                <p className="eyebrow text-sky">Location</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  {SCHOOL_INFO.location}.
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {SCHOOL_INFO.poBox} · {SCHOOL_INFO.unebReg}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="glass h-full rounded-xl p-6">
                <p className="eyebrow text-sky">Admission Hours</p>
                <p className="mt-3 text-sm font-semibold text-white">Monday to Sunday</p>
                <p className="mt-1 text-sm tabular-nums text-slate-200">9:00 AM – 5:00 PM</p>
                <p className="mt-2 text-xs text-slate-400">Nursery – Primary 7 (Day &amp; Boarding)</p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="glass h-full rounded-xl p-6">
                <p className="eyebrow text-sky">Telephone</p>
                <ul className="mt-3 space-y-1.5">
                  {SCHOOL_PHONES.map((p) => (
                    <li key={p.tel}>
                      <a
                        href={`tel:${p.tel}`}
                        className="text-sm tabular-nums text-slate-200 underline-offset-4 transition hover:text-sky hover:underline"
                      >
                        {p.value}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="glass h-full rounded-xl p-6">
                <p className="eyebrow text-sky">School Email</p>
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="mt-3 block break-all text-sm text-slate-200 underline-offset-4 transition hover:text-sky hover:underline"
                >
                  {SCHOOL_INFO.email}
                </a>
                <p className="mt-3 text-xs text-slate-400">
                  Registrations submitted on this website route directly to this address.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.22} className="sm:col-span-2">
              <a
                href={waLink(
                  "256753377331",
                  "Hello Kazo West Day & Boarding Nursery and Primary School! We would like to inquire about admission."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-red w-full justify-center"
              >
                WhatsApp Admissions · 0753 377 331
              </a>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={0.1} y={40} className="lg:col-span-7">
            <div className="relative h-[420px] overflow-hidden rounded-2xl border border-white/15 bg-navy-2 shadow-2xl lg:h-full lg:min-h-[450px]">
              <iframe
                title="Map — Kazo West Day & Boarding Nursery and Primary School, Nabweru-Katooke & Kazo Roads, Kampala"
                src="https://www.google.com/maps?q=Kazo,+Nabweru,+Kampala,+Uganda&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
