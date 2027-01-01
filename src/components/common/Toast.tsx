import type { ReactNode } from "react";

export interface ToastProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const BASE_STYLE =
  "inline-flex w-fit max-w-full flex-wrap items-center gap-12 rounded-xl bg-gray-900 px-24 py-12 text-text-inverse shadow-[0_8px_24px_rgba(0,0,0,0.24)]";
const ACTION_STYLE =
  "min-h-40 max-w-full cursor-pointer rounded-lg bg-gray-700 px-24 py-12 text-center text-button-s wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-inverse";

export default function Toast({
  title,
  description,
  icon,
  action,
  className = "",
}: ToastProps) {
  return (
    <div className={[BASE_STYLE, className].filter(Boolean).join(" ")}>
      <div className="flex min-w-0 flex-auto items-center gap-12">
        {!!icon && (
          <span
            aria-hidden="true"
            className="inline-flex size-20 shrink-0 items-center justify-center"
          >
            {icon}
          </span>
        )}
        <div className="min-w-0 wrap-anywhere">
          <p className="text-b3">{title}</p>
          {description && <p className="text-c1 opacity-80">{description}</p>}
        </div>
      </div>
      {action && (
        <button type="button" onClick={action.onClick} className={ACTION_STYLE}>
          {action.label}
        </button>
      )}
    </div>
  );
}
