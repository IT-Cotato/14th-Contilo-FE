import type { ComponentPropsWithRef, MouseEventHandler } from "react";

export interface TabStepItemProps extends Omit<
  ComponentPropsWithRef<"button">,
  "children" | "onClick" | "title"
> {
  step: number;
  title: string;
  count: number;
  isSelected: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

const BASE_STYLE =
  "flex h-56 w-full items-center rounded-l-md p-16 text-left enabled:cursor-pointer focus-visible:inset-ring-4 focus-visible:inset-ring-gray-900 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring";
const NUMBER_STYLE =
  "inline-flex size-16 shrink-0 items-center justify-center rounded-full text-c2";

export default function TabStepItem({
  step,
  title,
  count,
  isSelected,
  onClick,
  type = "button",
  className = "",
  ...props
}: TabStepItemProps) {
  return (
    <button
      type={type}
      aria-pressed={props.role === "tab" ? undefined : isSelected}
      onClick={onClick}
      className={[
        BASE_STYLE,
        isSelected
          ? "bg-primary-600 text-text-inverse"
          : "bg-gray-100 text-text-primary",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <span className="flex h-24 min-w-0 flex-1 items-center justify-between gap-8 px-4">
        <span className="flex min-w-0 items-center gap-8">
          <span
            className={[
              NUMBER_STYLE,
              isSelected
                ? "bg-text-inverse text-brand-primary"
                : "bg-text-primary text-text-inverse",
            ].join(" ")}
          >
            {step}
          </span>
          <span className="truncate text-s2">{title}</span>
        </span>
        <span className="shrink-0 text-c2 whitespace-nowrap">{count}</span>
      </span>
    </button>
  );
}
