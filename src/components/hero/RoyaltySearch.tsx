import { useRef, useState, type FormEvent } from "react";
import { Button } from "../ui/Button.tsx";
import { buttonClasses } from "../ui/buttonStyles.ts";
import { SearchIcon } from "../ui/icons.tsx";

export function RoyaltySearch() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) inputRef.current?.focus();
  }

  return (
    <>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Artist name or Spotify link</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/45" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Artist name or Spotify link"
            autoComplete="off"
            className="h-12 w-full rounded-sm border border-white/15 bg-field pr-4 pl-11 text-base text-ink outline-none placeholder:text-white/35 focus:border-brand"
          />
        </label>
        <Button type="submit" className="w-full sm:w-auto">
          Find my royalties
        </Button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-sm text-muted">Label, publisher or manager?</p>
        <a href="https://www.monetunes.com/" className={buttonClasses("outline", "sm")}>
          Book a demo
        </a>
      </div>
    </>
  );
}
