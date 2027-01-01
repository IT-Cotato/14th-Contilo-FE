import ButtonDropdown from "./ButtonDropdown";

export interface DropdownActionItem {
  id: string;
  label: string;
}

export interface DropdownActionProps {
  items: readonly DropdownActionItem[];
  onSelect: (id: string) => void;
  className?: string;
  id?: string;
}

const BASE_STYLE =
  "inline-flex w-fit flex-col gap-4 rounded-md bg-bg-default p-8 shadow-lg";

export default function DropdownAction({
  items,
  onSelect,
  className = "",
  id,
}: DropdownActionProps) {
  return (
    <div id={id} className={[BASE_STYLE, className].filter(Boolean).join(" ")}>
      {items.map(({ id, label }) => (
        <ButtonDropdown key={id} label={label} onClick={() => onSelect(id)} />
      ))}
    </div>
  );
}
