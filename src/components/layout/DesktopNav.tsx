import { blogLink, calculatorLink, primaryLinks } from "../../data/navigation.ts";
import { buttonClasses } from "../ui/buttonStyles.ts";
import { NavItem } from "./NavItem.tsx";
import { UseCasesMenu } from "./UseCasesMenu.tsx";

export function DesktopNav() {
  return (
    <nav aria-label="Primary" className="hidden items-center lg:flex">
      {primaryLinks.map((link) => (
        <NavItem key={link.href} href={link.href} className="px-3 py-2">
          {link.label}
        </NavItem>
      ))}
      <UseCasesMenu />
      <NavItem href={blogLink.href} className="px-3 py-2">
        {blogLink.label}
      </NavItem>
      <a href={calculatorLink.href} className={buttonClasses("soft", "sm", "ml-2")}>
        {calculatorLink.label}
      </a>
    </nav>
  );
}
