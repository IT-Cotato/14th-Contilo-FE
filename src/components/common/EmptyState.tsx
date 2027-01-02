import Button from "./Button";

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const BASE_STYLE =
  "flex min-h-full w-full flex-col items-center justify-center gap-20 rounded-sm bg-bg-subtle px-24 py-48 text-center";

export default function EmptyState({
  title,
  description,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div className={[BASE_STYLE, className].filter(Boolean).join(" ")}>
      <div className="flex w-full flex-col items-center gap-8 wrap-anywhere">
        <p className="text-s2 text-text-primary">{title}</p>
        {description && (
          <p className="text-b2 text-text-tertiary">{description}</p>
        )}
      </div>
      {action && (
        <Button
          variant="outline"
          color="black"
          size="m"
          onClick={action.onClick}
          className="focus-visible:ring-4 focus-visible:ring-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring focus-visible:transition-[color,background-color]"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
