import { useEffect, useState } from "react";
import { authLinks } from "../../data/navigation.ts";
import { buttonClasses } from "../ui/buttonStyles.ts";
import { Container } from "../ui/Container.tsx";
import { CloseIcon, MenuIcon } from "../ui/icons.tsx";
import { Logo } from "../ui/Logo.tsx";
import { DesktopNav } from "./DesktopNav.tsx";
import { HeaderActions } from "./HeaderActions.tsx";
import { MobileMenu } from "./MobileMenu.tsx";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function onChange() {
      if (desktop.matches) setMenuOpen(false);
    }
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-canvas/80 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-6 lg:gap-8">
            <a href="https://www.monetunes.com/" className="shrink-0" aria-label="Monetunes home">
              <Logo />
            </a>
            <DesktopNav />
          </div>
          <div className="hidden shrink-0 lg:block">
            <HeaderActions />
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <a href={authLinks.signUp} className={buttonClasses("outline", "sm")}>
              Sign up
            </a>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center text-muted transition-colors hover:text-ink"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </Container>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
