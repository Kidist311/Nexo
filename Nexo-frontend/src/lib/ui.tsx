import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Person } from "./data";
import type { Item, SubmissionStatus } from "./types";

const paths: Record<string, string> = {
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  search: "m21 21-4.5-4.5 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  bulb: "M9 18h6 M10 21h4 M8 14a7 7 0 1 1 8 0l-1 3H9z",
  folder: "M3 7h7l2-3h8v16H3z",
  trophy: "M8 3h8v7a4 4 0 0 1-8 0z M8 5H3v3a5 5 0 0 0 5 5 M16 5h5v3a5 5 0 0 1-5 5 M12 14v7 M8 21h8",
  users:
    "M16 21v-3a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v3 M13 3a4 4 0 0 1 0 8 M22 21v-3a4 4 0 0 0-4-4 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
  bookmark: "M6 3h12v18l-6-4-6 4z",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4",
  user: "M20 21v-2a7 7 0 0 0-14 0v2 M17 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0",
  settings:
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2",
  arrow: "M4 12h16 M14 6l6 6-6 6",
  plus: "M12 5v14 M5 12h14",
  chevron: "m9 5 7 7-7 7",
  down: "m6 9 6 6 6-6",
  spark: "m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z",
  check: "m5 12 4 4L19 6",
  menu: "M4 6h16 M4 12h16 M4 18h16",
  close: "m6 6 12 12 M6 18 18 6",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18",
  leaf: "M20 3C7 2 2 8 6 15s15 2 14-12 M4 21 16 8",
  heart: "M20 5c-4-4-8 1-8 1S8 1 4 5c-5 6 8 15 8 15s13-9 8-15",
  book: "M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3z M12 6v15",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v5l3 2",
  code: "M8 8 4 12l4 4 M16 8l4 4-4 4 M14 4l-4 16",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7 M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  eyeOff:
    "M3 3l18 18 M10.6 10.6a3 3 0 0 0 4.2 4.2 M9.9 5.3A10.6 10.6 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.6 M6.2 6.2C3.6 8 2 12 2 12s4 7 10 7c1.4 0 2.7-.3 3.8-.8",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",
  mail: "M4 4h16v16H4z M4 6l8 6 8-6",
  lock: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4",
  alert: "M12 3 2 21h20z M12 9v5 M12 18h.01",
  image: "M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6",
  building: "M4 21V4h16v17 M9 8h1 M14 8h1 M9 12h1 M14 12h1 M9 16h1 M14 16h1",
};

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-5 w-5 shrink-0 ${className}`}
    >
      <path d={paths[name] || paths.bulb} />
    </svg>
  );
}

export const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 cursor-pointer";
export const primary = `${btn} bg-[#238B8D] text-white`;
export const secondary = `${btn} border border-[#e2e8eb] bg-white text-[#344653] hover:bg-slate-50`;
export const ghost = `${btn} text-[#18787a] hover:bg-teal-50`;
export const input =
  "min-h-11 w-full rounded-lg border border-[#dce3e7] bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-600";
export const card = "rounded-xl border border-[#e3e8eb] bg-white";

export function Avatar({
  name = "Alex Morgan",
  size = "h-10 w-10",
  color = "bg-[#e6ece4]",
  src,
}: {
  name?: string;
  size?: string;
  color?: string;
  src?: string;
}) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className={`${size} ${color} inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-semibold text-[#344653]`}
    >
      {src ? <img src={src} alt={name} className="h-full w-full object-cover" /> : initials || "N"}
    </span>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  const inner = (
    <>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#238b8d] text-xl font-bold text-white">
        n
        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#a3e1d8]" />
      </span>
      nexo<span className="mb-3 -ml-2 text-teal-700">.</span>
    </>
  );
  const className = `flex items-center gap-2.5 text-[28px] font-extrabold tracking-[-1.5px] text-[#142b3b] ${onClick ? "cursor-pointer" : "cursor-default"}`;
  if (!onClick) return <div className={className}>{inner}</div>;
  return (
    <button type="button" onClick={onClick} className={className} aria-label="NEXO home">
      {inner}
    </button>
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "teal" | "green" | "amber" | "red" | "indigo";
}) {
  const tones = {
    neutral: "bg-slate-100 text-slate-700",
    teal: "bg-teal-50 text-teal-800",
    green: "bg-emerald-50 text-emerald-800",
    amber: "bg-amber-50 text-amber-800",
    red: "bg-rose-50 text-rose-700",
    indigo: "bg-indigo-50 text-indigo-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

const statusTone: Record<SubmissionStatus, "neutral" | "teal" | "green" | "amber" | "red"> = {
  Draft: "neutral",
  "Pending Review": "amber",
  Approved: "green",
  Rejected: "red",
  "Changes Requested": "teal",
};

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  return <Badge tone={statusTone[status]}>{status}</Badge>;
}

export function Heading({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-semibold tracking-[-1px] lg:text-[30px]">{title}</h1>
        <p className="mt-1.5 text-sm leading-6 text-slate-600">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function Section({
  title,
  label,
  onViewAll,
  children,
}: {
  title: string;
  label?: string;
  onViewAll?: () => void;
  children: ReactNode;
}) {
  return (
    <section className="mb-7">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-[-.4px]">{title}</h2>
        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="flex min-h-11 items-center gap-2 text-sm font-medium text-[#18787a] cursor-pointer"
          >
            {label || "View all"}
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

export function ItemCard({
  item,
  type = "Problem Details",
  saved = false,
  onSave,
  onOpen,
  list = false,
}: {
  item: Item;
  type?: string;
  saved?: boolean;
  onSave?: () => void;
  onOpen: () => void;
  list?: boolean;
}) {
  const categoryIcon =
    item.category === "Healthcare"
      ? "heart"
      : item.category === "Education"
        ? "book"
        : item.category === "Finance"
          ? "globe"
          : "leaf";
  return (
    <article
      className={`group flex min-w-0 flex-col rounded-xl border border-[#e3e8eb] bg-white p-5 transition hover:border-teal-300 hover:shadow-md ${list ? "md:flex-row md:items-center md:gap-6" : ""}`}
    >
      <div className="min-w-0 flex-1">
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${item.color}`}
          >
            <Icon name={categoryIcon} className="h-3.5 w-3.5" />
            {item.category}
          </span>
          {onSave && (
            <button
              type="button"
              aria-label={saved ? "Unsave item" : "Save item"}
              aria-pressed={saved}
              onClick={onSave}
              className={`-mr-2 flex min-h-11 min-w-11 items-center justify-center rounded-lg hover:bg-slate-50 ${saved ? "bg-teal-50 text-teal-700" : "text-slate-500"} cursor-pointer`}
            >
              <Icon name="bookmark" />
            </button>
          )}
        </div>
        <button type="button" onClick={onOpen} className="text-left cursor-pointer">
          <h3 className="mb-2 text-[17px] font-semibold leading-6 tracking-[-.3px] group-hover:text-teal-800">
            {item.title}
          </h3>
        </button>
        <p className="text-sm leading-[1.7] text-slate-600">{item.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-[#f5f7f8] px-2 py-1 text-xs text-slate-600">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
        <span className="flex items-center gap-1.5">
          <Icon name={type === "Project Details" ? "users" : "globe"} className="h-3.5 w-3.5" />
          {item.source}
        </span>
        <button
          type="button"
          aria-label={`View ${item.title}`}
          onClick={onOpen}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-teal-700 hover:bg-teal-50 cursor-pointer"
        >
          <Icon name="arrow" />
        </button>
      </div>
    </article>
  );
}

export function DeveloperCard({
  person,
  onView,
  actionLabel = "View profile",
}: {
  person: Person;
  onView: () => void;
  actionLabel?: string;
}) {
  return (
    <article className="rounded-xl border border-[#e3e8eb] bg-white p-5">
      <div className="flex items-start justify-between">
        <Avatar name={person.name} color={person.color} size="h-12 w-12" />
        <Badge tone="green">Open to collaborate</Badge>
      </div>
      <h3 className="mt-4 font-semibold">{person.name}</h3>
      <p className="mt-1 text-sm text-slate-600">{person.role}</p>
      <div className="my-4 flex flex-wrap gap-1.5">
        {person.skills.map((skill) => (
          <span key={skill} className="rounded bg-slate-50 px-2 py-1 text-xs text-slate-600">
            {skill}
          </span>
        ))}
      </div>
      <button type="button" className={`${secondary} w-full`} onClick={onView}>
        {actionLabel}
        <Icon name="arrow" className="h-4 w-4" />
      </button>
    </article>
  );
}

export function Field({
  label,
  required = false,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-medium">
      <span>
        {label}
        {required && <span className="text-teal-700"> *</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
      {error && (
        <span className="mt-1 flex items-center gap-1 text-xs font-normal text-rose-700">
          <Icon name="alert" className="h-3.5 w-3.5" />
          {error}
        </span>
      )}
    </label>
  );
}

export function PasswordInput({
  value,
  onChange,
  name = "password",
  placeholder = "Enter your password",
  autoComplete = "current-password",
}: {
  value: string;
  onChange: (value: string) => void;
  name?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input
        name={name}
        type={visible ? "text" : "password"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`${input} pr-12`}
      />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible(!visible)}
        className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-50 cursor-pointer"
      >
        <Icon name={visible ? "eyeOff" : "eye"} className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ErrorMessage({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm leading-6 text-rose-800"
    >
      <Icon name="alert" className="mt-1 h-4 w-4" />
      <span>{children}</span>
    </div>
  );
}

export function SuccessMessage({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <div
      role="status"
      className="flex items-start gap-2 rounded-lg border border-teal-200 bg-teal-50 p-3 text-sm leading-6 text-teal-900"
    >
      <Icon name="check" className="mt-1 h-4 w-4" />
      <span>{children}</span>
    </div>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.querySelector<HTMLElement>("input,button,select,textarea")?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const all = dialog.current?.querySelectorAll<HTMLElement>("button,input,select,textarea");
        if (!all?.length) return;
        const first = all[0];
        const last = all[all.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.removeEventListener("keydown", trap);
      previous?.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102534]/50 p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button
            type="button"
            aria-label="Close dialog"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-lg hover:bg-slate-50 cursor-pointer"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ChipGroup({
  options,
  selected,
  onToggle,
  columns = "sm:grid-cols-2",
}: {
  options: string[];
  selected: string[];
  onToggle: (option: string) => void;
  columns?: string;
}) {
  return (
    <div className={`grid gap-2 ${columns}`}>
      {options.map((option) => {
        const active = selected.includes(option);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(option)}
            className={`flex min-h-11 items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition cursor-pointer ${
              active
                ? "border-teal-500 bg-[#e8f4f2] font-medium text-teal-900"
                : "border-[#dce3e7] bg-white text-slate-600 hover:border-teal-300"
            }`}
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${active ? "border-teal-600 bg-teal-600 text-white" : "border-slate-300"}`}
            >
              {active && <Icon name="check" className="h-3.5 w-3.5" />}
            </span>
            {option}
          </button>
        );
      })}
    </div>
  );
}

export function PageFooter() {
  return (
    <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5eaee] pt-5 text-xs text-slate-500">
      <p>© 2026 NEXO. Build with purpose.</p>
      <div className="flex gap-5">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
          Frontend preview · Mock authentication
        </span>
      </div>
    </footer>
  );
}
