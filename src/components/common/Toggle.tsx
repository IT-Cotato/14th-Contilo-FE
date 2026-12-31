import type { ComponentPropsWithRef } from "react";

export type ToggleProps = Omit<
  ComponentPropsWithRef<"input">,
  "type" | "role" | "children"
>;

export default function Toggle({ className = "", ...props }: ToggleProps) {
  return (
    <span
      className={["relative inline-block h-24 w-44 shrink-0", className]
        .filter(Boolean)
        .join(" ")}
    >
      <input
        type="checkbox"
        role="switch"
        className="peer block size-full cursor-pointer appearance-none rounded-full bg-gray-200 transition-colors duration-fast checked:bg-brand-primary enabled:hover:bg-gray-400 enabled:checked:hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-bg-disabled disabled:checked:bg-primary-50"
        {...props}
      />
      <span className="pointer-events-none absolute top-2 left-2 size-20 rounded-full bg-gray-0 transition-transform duration-fast peer-checked:translate-x-20" />
    </span>
  );
}
