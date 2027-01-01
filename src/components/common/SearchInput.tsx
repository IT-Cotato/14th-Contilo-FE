import type { ComponentPropsWithRef } from "react";
import { Search4Icon } from "./icons";

export type SearchInputProps = Omit<ComponentPropsWithRef<"input">, "type">;

export default function SearchInput({
  className = "",
  ...props
}: SearchInputProps) {
  return (
    <div className={["relative", className].filter(Boolean).join(" ")}>
      <Search4Icon
        size={16}
        className="pointer-events-none absolute top-1/2 left-13 -translate-y-1/2 text-text-secondary"
        aria-hidden
      />
      <input
        type="search"
        className="block w-full rounded-sm border border-border-darker bg-bg-default py-10 pr-12 pl-36 text-b2 text-text-primary placeholder:text-text-secondary [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
    </div>
  );
}
