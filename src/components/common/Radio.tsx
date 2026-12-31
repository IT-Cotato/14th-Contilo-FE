import type { ComponentPropsWithRef } from "react";

export type RadioProps = Omit<
  ComponentPropsWithRef<"input">,
  "type" | "children"
>;

export default function Radio({ className = "", ...props }: RadioProps) {
  return (
    <span
      className={["relative inline-block size-24 shrink-0", className]
        .filter(Boolean)
        .join(" ")}
    >
      <input
        type="radio"
        className="peer block size-full cursor-pointer appearance-none rounded-full border-[1.5px] border-gray-400 outline-hidden checked:border-brand-primary focus-visible:border-brand-primary focus-visible:shadow-[0_0_1px_2px_var(--color-primary-100)] not-checked:focus-visible:bg-bg-default enabled:not-checked:hover:border-brand-primary enabled:not-checked:hover:bg-primary-50 disabled:cursor-not-allowed disabled:border-border-darker"
        {...props}
      />
      <span className="pointer-events-none absolute top-6 left-6 hidden size-12 rounded-full bg-brand-primary peer-checked:block peer-disabled:bg-gray-200" />
    </span>
  );
}
