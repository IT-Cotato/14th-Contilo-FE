import type { ComponentPropsWithRef, ReactNode } from "react";
import InputField, { type InputFieldProps } from "./InputField";

export interface TextInputProps
  extends InputFieldProps, ComponentPropsWithRef<"input"> {
  icon?: ReactNode;
}

export default function TextInput({
  id,
  label,
  hint,
  alert,
  alertType,
  isError,
  icon,
  type = "text",
  className,
  ...props
}: TextInputProps) {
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
          <input
            type={type}
            className={`${controlStyle} h-48 ${icon ? "pr-48" : ""}`}
            {...controlProps}
            {...props}
          />
          {icon && (
            <span className="absolute top-12 right-16 flex size-24 items-center justify-center">
              {icon}
            </span>
          )}
        </>
      )}
    </InputField>
  );
}
