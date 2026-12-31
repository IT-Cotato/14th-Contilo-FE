import type { ComponentPropsWithRef } from "react";
import type { IconComponent } from "reicon-react/createIcon";
import { CheckCircleIcon, InfoCircleIcon, XCircleIcon } from "./icons";

export type InputMessageType = "hint" | "error" | "success" | "info";

export interface InputMessageProps extends ComponentPropsWithRef<"p"> {
  type?: InputMessageType;
}

const TYPE_STYLES: Record<InputMessageType, string> = {
  hint: "text-text-tertiary",
  error: "text-error",
  success: "text-success",
  info: "text-text-tertiary",
};

const ICONS: Record<InputMessageType, IconComponent | null> = {
  hint: null,
  error: XCircleIcon,
  success: CheckCircleIcon,
  info: InfoCircleIcon,
};

export default function InputMessage({
  type = "hint",
  className = "",
  children,
  ...props
}: InputMessageProps) {
  const Icon = ICONS[type];

  return (
    <p
      className={[
        "flex items-center gap-4 text-c1",
        TYPE_STYLES[type],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {Icon && (
        <Icon size={16} weight="Filled" className="shrink-0" aria-hidden />
      )}
      <span className="min-w-0 flex-1">{children}</span>
    </p>
  );
}
