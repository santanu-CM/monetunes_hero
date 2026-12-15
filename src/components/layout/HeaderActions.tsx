import { authLinks } from "../../data/navigation.ts";
import { buttonClasses } from "../ui/buttonStyles.ts";

type HeaderActionsProps = {
  layout?: "row" | "stack";
  onNavigate?: () => void;
};

export function HeaderActions({ layout = "row", onNavigate }: HeaderActionsProps) {
  const stack = layout === "stack";

  return (
    <div className={stack ? "flex flex-col items-stretch gap-2" : "flex items-center gap-1.5"}>
      <a href="https://www.monetunes.com/" onClick={onNavigate} className={buttonClasses("primary", "sm", stack ? "w-full" : "")}>
        Book a demo
      </a>
      <a
        href={authLinks.signIn}
        className={buttonClasses("ghost", "sm", stack ? "w-full justify-start px-1" : "px-2.5")}
      >
        Sign in
      </a>
      <a
        href={authLinks.signUp}
        className={buttonClasses("ghost", "sm", stack ? "w-full justify-start px-1" : "px-2.5")}
      >
        Sign up
      </a>
    </div>
  );
}
