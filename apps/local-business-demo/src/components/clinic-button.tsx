import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/class-names";

const tones = {
  primary: "bg-coral text-white hover:bg-coral-deep",
  secondary: "border border-teal/30 bg-white text-teal-deep hover:border-teal hover:bg-mint",
  quiet: "bg-transparent text-teal-deep hover:bg-mint",
} as const;

const base =
  "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-center text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

type Tone = keyof typeof tones;

export function ClinicButtonLink({
  href,
  tone = "primary",
  className,
  children,
}: {
  href: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={cx(base, tones[tone], className)}>
      {children}
    </a>
  );
}

export function ClinicButton({
  tone = "primary",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone }) {
  return (
    <button {...props} className={cx(base, tones[tone], className)}>
      {children}
    </button>
  );
}
