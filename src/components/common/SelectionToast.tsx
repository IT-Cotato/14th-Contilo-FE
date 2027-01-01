interface SelectionToastAction {
  label: string;
  onClick: () => void;
}

export interface SelectionToastProps {
  count: number;
  primaryAction: SelectionToastAction;
  secondaryAction: SelectionToastAction;
  className?: string;
}

const BASE_STYLE =
  "inline-flex w-fit max-w-full flex-wrap items-center gap-20 rounded-xl bg-gray-900 py-10 pr-10 pl-32 shadow-[0_8px_24px_rgba(0,0,0,0.24)]";
const ACTION_STYLE =
  "min-h-40 max-w-full cursor-pointer rounded-lg px-24 py-10 text-center text-button-m wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-inverse";

export default function SelectionToast({
  count,
  primaryAction,
  secondaryAction,
  className = "",
}: SelectionToastProps) {
  return (
    <div className={[BASE_STYLE, className].filter(Boolean).join(" ")}>
      <p className="max-w-full text-s2 wrap-anywhere text-text-inverse">
        {count}개 선택됨
      </p>
      <div className="flex max-w-full flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={primaryAction.onClick}
          className={`${ACTION_STYLE} bg-brand-primary text-text-inverse`}
        >
          {primaryAction.label}
        </button>
        <button
          type="button"
          onClick={secondaryAction.onClick}
          className={`${ACTION_STYLE} bg-transparent text-gray-400`}
        >
          {secondaryAction.label}
        </button>
      </div>
    </div>
  );
}
