import type { ComponentPropsWithRef, ReactNode } from "react";

type LabeledPurpose = "design" | "content" | "copy";
type ChipPurposeType = LabeledPurpose | "default";

type ChipPurposeBaseProps = Omit<ComponentPropsWithRef<"span">, "children">;

interface LabeledChipPurposeProps extends ChipPurposeBaseProps {
  type: LabeledPurpose;
  children?: never;
}

interface DefaultChipPurposeProps extends ChipPurposeBaseProps {
  type?: "default";
  children: ReactNode;
}

export type ChipPurposeProps =
  LabeledChipPurposeProps | DefaultChipPurposeProps;

const BASE_STYLE =
  "inline-flex shrink-0 items-center justify-center rounded-full px-8 py-4 whitespace-nowrap";

const TYPE_STYLES: Record<ChipPurposeType, string> = {
  design: "bg-primary-50 text-c1 text-primary-600",
  content: "bg-success-bg text-c1 text-success",
  copy: "bg-warning-bg text-c1 text-warning",
  default: "bg-gray-100 text-c2 text-text-primary",
};

const LABELS: Record<LabeledPurpose, string> = {
  design: "디자인",
  content: "소재",
  copy: "카피라이팅",
};

export default function ChipPurpose({
  type = "default",
  className = "",
  children,
  ...props
}: ChipPurposeProps) {
  return (
    <span
      className={[BASE_STYLE, TYPE_STYLES[type], className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {type === "default" ? children : LABELS[type]}
    </span>
  );
}
