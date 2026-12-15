import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { blogLink, calculatorLink, primaryLinks, useCaseLinks } from "../../data/navigation.ts";
import { buttonClasses } from "../ui/buttonStyles.ts";
import { HeaderActions } from "./HeaderActions.tsx";
import { NavItem } from "./NavItem.tsx";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-nav"
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute inset-x-0 top-full z-40 h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/10 bg-canvas lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-5 py-4">
            {primaryLinks.map((link) => (
              <NavItem key={link.href} href={link.href} className="py-2.5" onClick={onClose}>
                {link.label}
              </NavItem>
            ))}
            <p className="pt-3 pb-1 text-xs font-semibold tracking-[0.16em] text-white/40 uppercase">
              Use Cases
            </p>
            {useCaseLinks.map((link) => (
              <NavItem key={link.href} href={link.href} className="py-2 pl-2" onClick={onClose}>
                {link.label}
              </NavItem>
            ))}
            <NavItem href={blogLink.href} className="py-2.5" onClick={onClose}>
              {blogLink.label}
            </NavItem>
            <a
              href={calculatorLink.href}
              onClick={onClose}
              className={buttonClasses("soft", "sm", "mt-2 w-fit")}
            >
              {calculatorLink.label}
            </a>
            <div className="mt-3 border-t border-white/10 pt-3">
              <HeaderActions layout="stack" onNavigate={onClose} />
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
