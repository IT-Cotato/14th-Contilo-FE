import type { ChangeEventHandler, ComponentPropsWithRef } from "react";

export interface SegmentProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type" | "checked" | "defaultChecked" | "onChange"
> {
  label: string;
  value: string;
  name: string;
  isSelected: boolean;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

const BASE_STYLE =
  "inline-flex items-center justify-center rounded-xs px-12 py-4 text-b2 whitespace-nowrap text-text-primary peer-enabled:cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-text-primary";

export default function Segment({
  label,
  value,
  name,
  isSelected,
  onChange,
  className = "",
  ...props
}: SegmentProps) {
  return (
    <label
      className={["relative inline-flex", className].filter(Boolean).join(" ")}
    >
      <input
        {...props}
        type="radio"
        name={name}
        value={value}
        checked={isSelected}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={[
          BASE_STYLE,
          isSelected ? "bg-bg-default shadow-sm" : "bg-transparent",
        ].join(" ")}
      >
        {label}
      </span>
    </label>
  );
}
