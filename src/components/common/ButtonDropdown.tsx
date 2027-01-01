import type { ComponentPropsWithRef } from "react";

export interface ButtonDropdownProps extends Omit<
  ComponentPropsWithRef<"button">,
  "children"
> {
  label: string;
}

const BASE_STYLE =
  "inline-flex h-32 cursor-pointer items-center justify-center rounded-xs bg-transparent px-12 py-8 text-button-s whitespace-nowrap text-text-primary enabled:hover:not-active:bg-bg-subtle enabled:active:bg-bg-disabled focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus disabled:cursor-not-allowed";

export default function ButtonDropdown({
  label,
  type = "button",
  className = "",
  ...props
}: ButtonDropdownProps) {
  return (
    <button
      type={type}
      className={[BASE_STYLE, className].filter(Boolean).join(" ")}
      {...props}
    >
      <span className="px-8">{label}</span>
    </button>
  );
}
