import type { ComponentPropsWithRef, ReactNode } from "react";
import type { IconComponent } from "reicon-react/createIcon";

type ButtonVariant = "filled" | "outline" | "clear";
type ButtonColor = "primary" | "black";
type ButtonSize = "xl" | "l" | "m" | "s";

interface ButtonBaseProps extends Omit<
  ComponentPropsWithRef<"button">,
  "color" | "children"
> {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
}

interface TextButtonProps extends ButtonBaseProps {
  isIconOnly?: false;
  leftIcon?: IconComponent;
  rightIcon?: IconComponent;
  icon?: never;
  children: ReactNode;
}

interface IconOnlyButtonProps extends ButtonBaseProps {
  isIconOnly: true;
  icon: IconComponent;
  "aria-label": string;
  leftIcon?: never;
  rightIcon?: never;
  children?: never;
}

export type ButtonProps = TextButtonProps | IconOnlyButtonProps;

const BASE_STYLE =
  "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap transition-[color,background-color,box-shadow] duration-fast disabled:cursor-not-allowed disabled:text-text-disabled";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  filled: "disabled:bg-bg-disabled",
  outline:
    "inset-ring-[1.5px] disabled:inset-ring-1 disabled:inset-ring-border-darker",
  clear: "",
};

const COLOR_STYLES: Record<ButtonVariant, Record<ButtonColor, string>> = {
  filled: {
    primary: "bg-brand-primary text-text-inverse enabled:hover:bg-brand-hover",
    black: "bg-gray-100 text-text-primary enabled:hover:bg-gray-200",
  },
  outline: {
    primary:
      "text-brand-primary inset-ring-brand-primary enabled:hover:bg-primary-50 enabled:hover:text-brand-hover enabled:hover:inset-ring-brand-hover",
    black:
      "text-text-tertiary inset-ring-border-darker enabled:hover:bg-gray-100 enabled:hover:inset-ring-gray-100",
  },
  clear: {
    primary: "text-brand-primary",
    black: "text-text-tertiary",
  },
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  xl: "rounded-md text-button-xl",
  l: "rounded-md text-button-l",
  m: "rounded-sm text-button-m",
  s: "rounded-xs text-button-s",
};

const TEXT_BUTTON_STYLES: Record<ButtonSize, string> = {
  xl: "h-55 px-24",
  l: "h-48 px-20",
  m: "h-40 px-16",
  s: "h-32 px-12",
};

const ICON_ONLY_STYLES: Record<ButtonSize, string> = {
  xl: "size-52",
  l: "size-48",
  m: "size-40",
  s: "size-32",
};

const ICON_SIZES: Record<ButtonSize, number> = { xl: 20, l: 20, m: 16, s: 16 };
const ICON_VIEW_BOX = 24;
const ICON_STROKE_WIDTH = 1.5;

export default function Button({
  variant = "filled",
  color = "primary",
  size = "l",
  type = "button",
  className = "",
  isIconOnly = false,
  icon: Icon,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  children,
  ...props
}: ButtonProps) {
  const iconProps = {
    size: ICON_SIZES[size],
    strokeWidth: (ICON_STROKE_WIDTH * ICON_VIEW_BOX) / ICON_SIZES[size],
    className: "shrink-0",
    "aria-hidden": true,
  };

  return (
    <button
      type={type}
      className={[
        BASE_STYLE,
        VARIANT_STYLES[variant],
        COLOR_STYLES[variant][color],
        SIZE_STYLES[size],
        isIconOnly ? ICON_ONLY_STYLES[size] : TEXT_BUTTON_STYLES[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {isIconOnly ? (
        Icon && <Icon {...iconProps} />
      ) : (
        <>
          {LeftIcon && <LeftIcon {...iconProps} />}
          <span className="px-8">{children}</span>
          {RightIcon && <RightIcon {...iconProps} />}
        </>
      )}
    </button>
  );
}
