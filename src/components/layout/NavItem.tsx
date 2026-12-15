import type { ReactNode } from "react";

type NavItemProps = {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function NavItem({ href, children, className = "", onClick }: NavItemProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`whitespace-nowrap text-sm font-medium text-muted transition-colors duration-150 hover:text-ink ${className}`}
    >
      {children}
    </a>
  );
}
