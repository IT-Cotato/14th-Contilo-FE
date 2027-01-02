import { useId, type ReactNode } from "react";
import InputMessageAtomic, {
  type InputMessageAtomicType,
} from "./InputMessageAtomic";

export interface InputFieldProps {
  label?: string;
  hint?: string;
  alert?: string;
  alertType?: Exclude<InputMessageAtomicType, "hint">;
  isError?: boolean;
}

interface ControlProps {
  id: string;
  className: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
}

interface InputFieldLayoutProps extends InputFieldProps {
  id?: string;
  className?: string;
  children: (controlProps: ControlProps) => ReactNode;
}

const CONTROL_STYLE =
  "block w-full rounded-sm px-16 text-b1 outline-hidden read-only:bg-bg-subtle read-only:text-text-tertiary disabled:cursor-not-allowed disabled:bg-bg-subtle disabled:text-text-secondary disabled:inset-ring-1 disabled:inset-ring-border-darker disabled:placeholder:text-text-secondary";

const DEFAULT_STYLE =
  "bg-bg-default text-text-primary inset-ring-1 inset-ring-border-darker placeholder:text-text-disabled focus:inset-ring-[1.5px] focus:inset-ring-border-focus";

const ERROR_STYLE =
  "bg-bg-default text-text-secondary inset-ring-[1.5px] inset-ring-error placeholder:text-text-secondary";

export default function InputField({
  id,
  label,
  hint,
  alert,
  isError = false,
  alertType = isError ? "error" : "info",
  className = "",
  children,
}: InputFieldLayoutProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const alertId = alert ? `${controlId}-alert` : undefined;

  return (
    <div
      className={["flex flex-col gap-8", className].filter(Boolean).join(" ")}
    >
      {label && (
        <label htmlFor={controlId} className="text-b3 text-text-primary">
          {label}
        </label>
      )}
      {hint && <InputMessageAtomic id={hintId}>{hint}</InputMessageAtomic>}
      <div className="relative">
        {children({
          id: controlId,
          className: `${CONTROL_STYLE} ${isError ? ERROR_STYLE : DEFAULT_STYLE}`,
          "aria-invalid": isError || undefined,
          "aria-describedby":
            [hintId, alertId].filter(Boolean).join(" ") || undefined,
        })}
      </div>
      {alert && (
        <InputMessageAtomic id={alertId} type={alertType}>
          {alert}
        </InputMessageAtomic>
      )}
    </div>
  );
}
