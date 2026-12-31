import type { ComponentPropsWithRef } from "react";

export type SearchInputProps = Omit<ComponentPropsWithRef<"input">, "type">;

export default function SearchInput({
  className = "",
  ...props
}: SearchInputProps) {
  return (
    <div className={["relative", className].filter(Boolean).join(" ")}>
      <svg
        width={20}
        height={20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        className="pointer-events-none absolute top-1/2 left-13 -translate-y-1/2 text-text-secondary"
        aria-hidden
      >
        <circle cx={11} cy={11} r={7} />
        <path d="M16.5 16.5L20 20" />
      </svg>
      <input
        type="search"
        className="block w-full rounded-sm border border-border-darker bg-bg-default py-10 pr-12 pl-40 text-b2 text-text-primary placeholder:text-text-secondary [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
    </div>
  );
}
