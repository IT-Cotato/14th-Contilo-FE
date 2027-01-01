import type { ComponentPropsWithRef } from "react";

export interface CheckBoxProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type" | "children"
> {
  isCompleted?: boolean;
}

const BASE_STYLE =
  "peer block size-full cursor-pointer appearance-none rounded-xs border-[1.5px] border-brand-primary outline-hidden enabled:not-checked:hover:bg-primary-50 focus-visible:shadow-[0_0_1px_2px_var(--color-primary-100)] not-checked:focus-visible:bg-bg-default disabled:cursor-not-allowed disabled:border-border-darker disabled:checked:border-gray-500 disabled:checked:bg-gray-500";

export default function CheckBox({
  isCompleted = false,
  className = "",
  ...props
}: CheckBoxProps) {
  return (
    <span
      className={["relative inline-block size-24 shrink-0", className]
        .filter(Boolean)
        .join(" ")}
    >
      <input
        type="checkbox"
        className={`${BASE_STYLE} ${isCompleted ? "checked:border-gray-500 checked:bg-gray-500" : "checked:bg-brand-primary"}`}
        {...props}
      />
      <svg
        width={20}
        height={20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute top-2 left-2 hidden text-text-inverse peer-checked:block"
        aria-hidden
      >
        <path d="M5 13L9 17L19 7" />
      </svg>
    </span>
  );
}
