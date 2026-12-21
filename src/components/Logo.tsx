/**
 * Kazo West Day & Boarding Nursery and Primary School crest.
 * Extracted directly from the official school flyer ("FLY HIGH WITH EDUCATION").
 */
export default function Logo({
  className = "",
  plate = true,
  title = "Kazo West Day & Boarding Nursery and Primary School",
}: {
  className?: string;
  plate?: boolean;
  title?: string;
}) {
  if (!plate) {
    return (
      <img
        src="images/kazo/badge.png"
        width={300}
        height={257}
        alt={title}
        className={className}
        loading="eager"
        decoding="async"
      />
    );
  }

  return (
    <span className={`badge-plate shrink-0 shadow-[0_6px_20px_-8px_rgba(11,23,42,0.75)] ring-1 ring-slate-200 ${className}`}>
      <img src="images/kazo/badge.png" width={300} height={257} alt={title} loading="eager" decoding="async" />
    </span>
  );
}
