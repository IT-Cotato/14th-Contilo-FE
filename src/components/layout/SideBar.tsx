"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/components/common/Button";
import NavItem from "@/components/common/NavItem";
import {
  ContentIcon,
  PublishIcon,
  ReferenceIcon,
  SidebarLeft2Icon,
  WorkspaceIcon,
} from "@/components/common/icons";

const MENU_ITEMS = [
  { key: "workspace", label: "내 작업실", icon: WorkspaceIcon },
  { key: "reference", label: "레퍼런스 모음", icon: ReferenceIcon },
  { key: "content", label: "제작 기록", icon: ContentIcon },
  { key: "publish", label: "발행 기록", icon: PublishIcon },
] as const;

type MenuKey = (typeof MENU_ITEMS)[number]["key"];

export interface SideBarProps {
  menuHrefs: Record<MenuKey, string>;
  defaultCollapsed?: boolean;
  className?: string;
}

const BASE_STYLE =
  "flex h-dvh shrink-0 flex-col overflow-x-hidden overflow-y-auto border-r border-border-default bg-bg-default py-16 pr-11 pl-12 [scrollbar-width:thin]";
const WIDTH_TRANSITION =
  "transition-[width] duration-normal ease-in-out motion-reduce:transition-none";
const TOGGLE_STYLE =
  "focus-visible:outline-2 focus-visible:outline-border-focus motion-reduce:transition-none";

function normalizePath(href: string) {
  return href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
}

function getActiveMenu(pathname: string, menuHrefs: SideBarProps["menuHrefs"]) {
  let activeKey: MenuKey | undefined;
  let longestMatch = 0;

  for (const { key } of MENU_ITEMS) {
    const path = normalizePath(menuHrefs[key]);
    const matches =
      pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));

    if (matches && path.length > longestMatch) {
      activeKey = key;
      longestMatch = path.length;
    }
  }

  return activeKey;
}

export default function SideBar({
  menuHrefs,
  defaultCollapsed = false,
  className = "",
}: SideBarProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const pathname = normalizePath(usePathname());
  const activeKey = getActiveMenu(pathname, menuHrefs);

  const logo = (
    <span
      aria-hidden
      className="block size-28 shrink-0 rounded-xs bg-primary-500"
    />
  );
  const toggleProps = {
    variant: "clear",
    color: "black",
    size: "s",
    "aria-expanded": !isCollapsed,
    onClick: () => setIsCollapsed((collapsed) => !collapsed),
  } as const;

  return (
    <aside
      className={[
        BASE_STYLE,
        WIDTH_TRANSITION,
        isCollapsed ? "w-76" : "w-240",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mb-16 flex h-32 shrink-0 items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-12 pl-12 text-s1 text-text-primary">
            {logo}
            CONTILO
          </div>
        )}
        {isCollapsed ? (
          <Button
            {...toggleProps}
            aria-label="사이드바 펼치기"
            className={`w-52 px-0! focus-visible:-outline-offset-2 ${TOGGLE_STYLE}`}
          >
            {logo}
          </Button>
        ) : (
          <Button
            {...toggleProps}
            isIconOnly
            icon={SidebarLeft2Icon}
            aria-label="사이드바 접기"
            className={`focus-visible:outline-offset-2 ${TOGGLE_STYLE} [&>svg]:text-text-secondary`}
          />
        )}
      </div>

      <nav
        aria-label="주 메뉴"
        className="flex shrink-0 flex-col gap-12 border-t border-border-default py-24"
      >
        {MENU_ITEMS.map(({ key, label, icon }) => (
          <NavItem
            key={key}
            label={label}
            href={menuHrefs[key]}
            aria-current={
              key === activeKey && normalizePath(menuHrefs[key]) === pathname
                ? "page"
                : undefined
            }
            icon={icon}
            isActive={key === activeKey}
            isCollapsed={isCollapsed}
            className={WIDTH_TRANSITION}
          />
        ))}
      </nav>

      {!isCollapsed && (
        <footer className="mt-auto flex shrink-0 flex-col gap-8 px-8 whitespace-nowrap">
          <div className="flex gap-12 text-c1 text-text-secondary">
            <span>도움말</span>
            <span>법적 고지</span>
            <span>문의</span>
          </div>
          <p className="text-c2 text-text-disabled">
            Copyright ⓒCONTILO. All rights reserved.
          </p>
        </footer>
      )}
    </aside>
  );
}
