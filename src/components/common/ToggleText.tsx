import ControlLabel, { type ControlLabelProps } from "./ControlLabel";
import Toggle, { type ToggleProps } from "./Toggle";

export type ToggleTextProps = ToggleProps & ControlLabelProps;

export default function ToggleText({
  label,
  textSide,
  className,
  ...props
}: ToggleTextProps) {
  return (
    <ControlLabel
      label={label}
      textSide={textSide}
      className={className}
      textClassName="flex-1"
    >
      <Toggle {...props} />
    </ControlLabel>
  );
}
