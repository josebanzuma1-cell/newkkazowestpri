const DEFAULT_ITEMS = [
  "Fly High With Education",
  "We Talk Quality!",
  "Day & Boarding · Nursery – P.7",
  "Admission Open Mon–Sun · 9AM – 5PM",
  "UNEB Reg. No. 008212",
  "P.O. Box 22371, Kampala",
];

export default function Marquee({
  items = DEFAULT_ITEMS,
  tone = "red",
  className = "",
}: {
  items?: string[];
  tone?: "red" | "blue";
  className?: string;
}) {
  const row = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`mono-label whitespace-nowrap px-6 text-xs font-bold tracking-[0.14em] sm:px-9 sm:text-sm ${
              tone === "red" ? "text-white" : "text-slate-100"
            }`}
          >
            {item}
          </span>
          <span
            className={`h-1.5 w-1.5 rotate-45 ${tone === "red" ? "bg-white/75" : "bg-red-bright"}`}
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );

  const bg = tone === "red" ? "bg-red" : "bg-navy-2 border-y border-white/10";

  return (
    <div className={`marquee ${bg} ${className}`} role="presentation">
      <div className="marquee-track items-center py-3.5 sm:py-4">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
