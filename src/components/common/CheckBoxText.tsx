import CheckBox, { type CheckBoxProps } from "./CheckBox";
import ControlLabel, { type ControlLabelProps } from "./ControlLabel";

export type CheckBoxTextProps = CheckBoxProps & ControlLabelProps;

export default function CheckBoxText({
  label,
  textSide,
  isCompleted,
  className,
  ...props
}: CheckBoxTextProps) {
  return (
    <ControlLabel
      label={label}
      textSide={textSide}
      className={className}
      textClassName={
        isCompleted ? "group-has-checked/control:text-text-disabled" : undefined
      }
    >
      <CheckBox isCompleted={isCompleted} {...props} />
    </ControlLabel>
  );
}
