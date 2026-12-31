import type { ComponentPropsWithRef } from "react";

export interface ToggleDayProps extends Omit<
  ComponentPropsWithRef<"button">,
  "children"
> {
  label: string;
  isSelected?: boolean;
}

const BASE_STYLE =
  "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm px-12 py-4 text-b2 whitespace-nowrap";

const DEFAULT_STYLE =
  "bg-bg-default text-text-primary inset-ring-1 inset-ring-border-default";
const SELECTED_STYLE = "bg-gray-900 text-text-inverse";

export default function ToggleDay({
  label,
  isSelected = false,
  type = "button",
  className = "",
  ...props
}: ToggleDayProps) {
  return (
    <button
      type={type}
      aria-pressed={isSelected}
      className={[
        BASE_STYLE,
        isSelected ? SELECTED_STYLE : DEFAULT_STYLE,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {label}
    </button>
  );
}
