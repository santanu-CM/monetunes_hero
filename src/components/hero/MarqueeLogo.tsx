import type { SocietyLogo } from "../../data/societies.ts";

type MarqueeLogoProps = {
  logo: SocietyLogo;
};

export function MarqueeLogo({ logo }: MarqueeLogoProps) {
  return (
    <img
      src={logo.src}
      alt={logo.name}
      className="h-12 w-auto max-w-28 object-contain opacity-80 sm:h-14 sm:max-w-32"
    />
  );
}
