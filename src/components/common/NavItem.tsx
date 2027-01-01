import Link from "next/link";
import type { ComponentPropsWithRef } from "react";
import type { IconComponent } from "reicon-react/createIcon";

export interface NavItemProps extends Omit<
  ComponentPropsWithRef<typeof Link>,
  "children" | "href"
> {
  label: string;
  href: string;
  icon: IconComponent;
  isActive?: boolean;
  isCollapsed?: boolean;
  className?: string;
}

const BASE_STYLE =
  "relative inline-flex h-52 shrink-0 items-center gap-16 rounded-md p-16 text-s2 whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus";
const DEFAULT_STYLE = "text-text-primary hover:bg-bg-subtle";
const ACTIVE_STYLE = "bg-primary-50 text-brand-hover";

export default function NavItem({
  label,
  href,
  icon: Icon,
  isActive = false,
  isCollapsed = false,
  className = "",
  ...props
}: NavItemProps) {
  return (
    <Link
      {...props}
      href={href}
      className={[
        BASE_STYLE,
        isCollapsed ? "w-52" : "w-216",
        isActive ? ACTIVE_STYLE : DEFAULT_STYLE,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Icon
        size={20}
        weight={isActive ? "Filled" : "Outline"}
        className="shrink-0"
        aria-hidden
      />
      <span className={isCollapsed ? "sr-only" : undefined}>{label}</span>
    </Link>
  );
}
