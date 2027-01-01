"use client";

import { useId } from "react";
import Segment from "./Segment";

export interface SegmentItem {
  value: string;
  label: string;
}

export interface SegmentedControlProps {
  items: readonly SegmentItem[];
  value: string;
  onChange: (value: string) => void;
  "aria-label": string;
  className?: string;
}

const BASE_STYLE =
  "inline-flex w-fit items-center gap-4 rounded-sm bg-gray-200 p-4";

export default function SegmentedControl({
  items,
  value,
  onChange,
  "aria-label": ariaLabel,
  className = "",
}: SegmentedControlProps) {
  const name = useId();

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={[BASE_STYLE, className].filter(Boolean).join(" ")}
    >
      {items.map((item) => (
        <Segment
          key={item.value}
          label={item.label}
          value={item.value}
          name={name}
          isSelected={item.value === value}
          onChange={() => {
            if (item.value !== value) onChange(item.value);
          }}
        />
      ))}
    </div>
  );
}
