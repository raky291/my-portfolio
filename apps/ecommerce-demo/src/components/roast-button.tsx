import type { ComponentProps } from "react";
import { cx } from "@/lib/class-names";

type Tone = "primary" | "secondary" | "stamp";

const toneClass: Record<Tone, string> = {
  primary:
    "bg-terracotta text-espresso shadow-[3px_3px_0_#1c100b] hover:bg-terracotta-deep hover:text-cream",
  secondary: "border border-espresso bg-parchment text-espresso hover:bg-espresso hover:text-cream",
  stamp:
    "bg-terracotta text-espresso shadow-[4px_4px_0_#e2a23b] hover:bg-terracotta-deep hover:text-cream hover:shadow-[2px_2px_0_#e2a23b]",
};

const baseClass =
  "inline-flex min-h-12 items-center justify-center px-5 text-center text-sm font-semibold tracking-wide transition-colors disabled:cursor-not-allowed disabled:border-line disabled:bg-cream-deep disabled:text-husk disabled:shadow-none";

type ButtonProps = ComponentProps<"button"> & {
  tone?: Tone;
};

export function RoastButton({ tone = "primary", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cx(baseClass, toneClass[tone], className)} {...props} />;
}

type LinkProps = ComponentProps<"a"> & {
  tone?: Tone;
};

export function RoastLink({ tone = "primary", className, ...props }: LinkProps) {
  return <a className={cx(baseClass, toneClass[tone], className)} {...props} />;
}
