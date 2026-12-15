type LogoProps = {
  className?: string;
};

export function Logo({ className = "h-7 w-auto" }: LogoProps) {
  return <img src="/logo.png" alt="Monetunes" className={className} />;
}
