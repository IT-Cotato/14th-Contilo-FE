import type { ReactNode } from "react";

export interface ControlLabelProps {
  label: string;
  textSide?: "left" | "right";
}

interface ControlLabelLayoutProps extends ControlLabelProps {
  className?: string;
  textClassName?: string;
  children: ReactNode;
}

export default function ControlLabel({
  label,
  textSide = "right",
  className = "",
  textClassName = "",
  children,
}: ControlLabelLayoutProps) {
  const text = (
    <span
      className={[
        "text-b1 text-text-primary group-has-disabled/control:text-text-disabled",
        textSide === "left" ? "text-right" : "",
        textClassName,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
    </span>
  );

  return (
    <label
      className={[
        "group/control inline-flex cursor-pointer items-start gap-16 has-disabled:cursor-not-allowed",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {textSide === "left" && text}
      {children}
      {textSide === "right" && text}
    </label>
  );
}
