import type { ComponentPropsWithRef } from "react";

export interface ChipFilterProps extends Omit<
  ComponentPropsWithRef<"button">,
  "children"
> {
  label: string;
  isSelected?: boolean;
}

const BASE_STYLE =
  "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border px-14 py-6 text-b2 whitespace-nowrap disabled:cursor-not-allowed disabled:border-border-default disabled:bg-bg-subtle disabled:text-text-disabled";

const DEFAULT_STYLE = "border-border-default bg-bg-default text-text-tertiary";
const SELECTED_STYLE = "border-brand-primary bg-primary-50 text-brand-primary";

export default function ChipFilter({
  label,
  isSelected = false,
  type = "button",
  className = "",
  ...props
}: ChipFilterProps) {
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
