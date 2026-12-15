export type ButtonVariant = "primary" | "outline" | "ghost" | "soft";
export type ButtonSize = "sm" | "md";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-[#c01630]",
  outline: "border border-white/20 bg-transparent text-ink hover:border-white/40",
  ghost: "bg-transparent text-white/70 hover:text-ink",
  soft: "border border-brand/20 bg-brand/6 text-brand hover:bg-brand/10",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 text-[13px]",
  md: "h-12 px-7 text-sm",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
) {
  return [
    "inline-flex items-center justify-center whitespace-nowrap rounded-sm font-semibold",
    "transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70",
    "disabled:cursor-not-allowed disabled:opacity-60",
    sizes[size],
    variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
