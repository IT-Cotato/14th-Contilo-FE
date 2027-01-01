import type { ComponentPropsWithRef, ReactNode } from "react";
import InputField, { type InputFieldProps } from "./InputField";

export interface TextAreaProps
  extends InputFieldProps, ComponentPropsWithRef<"textarea"> {
  icon?: ReactNode;
  count?: string;
}

export default function TextArea({
  id,
  label,
  hint,
  alert,
  alertType,
  isError,
  icon,
  count,
  className,
  ...props
}: TextAreaProps) {
  return (
    <InputField
      id={id}
      label={label}
      hint={hint}
      alert={alert}
      alertType={alertType}
      isError={isError}
      className={className}
    >
      {({ className: controlStyle, ...controlProps }) => (
        <>
          <textarea
            className={`${controlStyle} field-sizing-content min-h-102 resize-none ${count ? "pt-12 pb-32" : "py-12"} ${icon ? "pr-48" : ""}`}
            {...controlProps}
            {...props}
          />
          {icon && (
            <span className="absolute top-12 right-16 flex size-24 items-center justify-center">
              {icon}
            </span>
          )}
          {count && (
            <span className="pointer-events-none absolute right-16 bottom-10 text-c1 text-text-tertiary">
              {count}
            </span>
          )}
        </>
      )}
    </InputField>
  );
}
