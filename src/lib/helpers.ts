import confetti from "canvas-confetti";

export const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isCoarsePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

export function toast(message: string, tone: "blue" | "red" | "plain" = "blue") {
  window.dispatchEvent(
    new CustomEvent("kazo:toast", {
      detail: { message, tone, id: `${Date.now()}-${Math.random()}` },
    })
  );
}

export function openQuickRegister() {
  window.dispatchEvent(new CustomEvent("kazo:open-register"));
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch {
      return false;
    }
  }
}

export const SCHOOL_INFO = {
  name: "Kazo West Day & Boarding Nursery and Primary School",
  shortName: "Kazo West P. School",
  motto: "Fly High With Education",
  tagline: "We Talk Quality!",
  commitment: "Our commitment is to give your child the best education ever!",
  poBox: "P.O. Box 22371, Kampala",
  unebReg: "UNEB Reg. No. 008212",
  location: "2km from Bwaise traffic lights along Nabweru-Katooke & Kazo Roads",
  hours: "Monday to Sunday · 9:00 AM – 5:00 PM",
  levels: "Nursery – Primary 7 (Day & Boarding)",
  email:
    (typeof import.meta !== "undefined" &&
      import.meta.env &&
      import.meta.env.VITE_SCHOOL_EMAIL) ||
    "admissions@kazowestprimary.ac.ug",
};

export const SCHOOL_PHONES = [
  { label: "Administration", value: "0776 878 324", tel: "+256776878324" },
  { label: "WhatsApp / Admissions", value: "0753 377 331", tel: "+256753377331" },
];

export const CLASS_OPTIONS = [
  "Baby Class",
  "Middle Class",
  "Top Class",
  "Primary 1",
  "Primary 2",
  "Primary 3",
  "Primary 4",
  "Primary 5",
  "Primary 6",
  "Primary 7",
];

export const BOARDING_OPTIONS = ["Day Scholar", "Boarding Section"];

export type RegistrationPayload = {
  parent: string;
  phone: string;
  parentEmail?: string;
  child: string;
  klass: string;
  section: string;
  notes?: string;
};

export function buildRegistrationBody(data: RegistrationPayload): string {
  const lines = [
    "NEW STUDENT ADMISSION REGISTRATION",
    "Kazo West Day & Boarding Nursery and Primary School",
    `${SCHOOL_INFO.unebReg} | ${SCHOOL_INFO.poBox}`,
    "--------------------------------------------------",
    `Parent / Guardian: ${data.parent.trim()}`,
    `Phone / WhatsApp:  ${data.phone.trim()}`,
    ...(data.parentEmail?.trim() ? [`Parent Email:      ${data.parentEmail.trim()}`] : []),
    `Child's Full Name: ${data.child.trim()}`,
    `Applying Class:    ${data.klass}`,
    `Study Section:     ${data.section}`,
    ...(data.notes?.trim() ? [`Notes / Questions: ${data.notes.trim()}`] : []),
    "--------------------------------------------------",
    `Submitted via ${SCHOOL_INFO.shortName} Website`,
  ];
  return lines.join("\n");
}

export function buildRegistrationMailto(data: RegistrationPayload): string {
  const subject = `Admission Registration: ${data.child.trim()} (${data.klass} · ${data.section})`;
  const body = buildRegistrationBody(data);
  return `mailto:${encodeURIComponent(SCHOOL_INFO.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function triggerMailto(href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function waLink(phone: string | null, message: string): string {
  const base = phone ? `https://wa.me/${phone.replace(/[^\d]/g, "")}` : "https://wa.me";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function burst(originX = 0.5, originY = 0.42) {
  if (prefersReduced()) return;
  const colors = ["#132644", "#60A5FA", "#FFFFFF", "#CBD5E1", "#C81E2B"];
  confetti({
    particleCount: 95,
    spread: 74,
    startVelocity: 36,
    ticks: 180,
    gravity: 0.92,
    scalar: 0.92,
    origin: { x: originX, y: originY },
    colors,
  });
}
