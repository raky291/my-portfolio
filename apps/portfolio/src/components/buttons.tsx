import type { ComponentProps } from "react";

type Tone = "primary" | "secondary";

const toneClass: Record<Tone, string> = {
  primary: "bg-clay text-white hover:bg-clay-deep",
  secondary: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
};

const baseClass =
  "inline-flex min-h-11 items-center justify-center px-5 py-3 text-center text-base font-semibold transition-colors";

type ButtonLinkProps = ComponentProps<"a"> & {
  tone?: Tone;
};

export function ButtonLink({
  tone = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return <a className={`${baseClass} ${toneClass[tone]} ${className}`} {...props} />;
}

type ButtonProps = ComponentProps<"button"> & {
  tone?: Tone;
};

export function Button({
  tone = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClass} ${toneClass[tone]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    />
  );
}
