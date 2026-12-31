"use client";

import Button from "@/components/common/Button";
import DropdownProfile, {
  type DropdownProfileProps,
} from "@/components/common/DropdownProfile";
import { ChevronDownIcon, ChevronLeftIcon } from "@/components/common/icons";
import useDropdown from "@/hooks/useDropdown";

interface HeaderBaseProps {
  title: string;
  profile: DropdownProfileProps;
  onCreate: () => void;
  className?: string;
}

export type HeaderProps = HeaderBaseProps &
  (
    | { type?: "default"; onBack?: never }
    | { type: "detail"; onBack: () => void }
  );

const BASE_STYLE =
  "flex h-64 w-full shrink-0 items-center gap-12 border-b border-border-default bg-bg-default pr-48 text-text-primary";
const FOCUS_STYLE =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus";

export default function Header({
  title,
  type = "default",
  profile,
  onCreate,
  onBack,
  className = "",
}: HeaderProps) {
  const { isOpen, toggle, close, triggerRef, panelRef, panelId } =
    useDropdown();

  function closeOnSelect(action: () => void) {
    return () => {
      close({ restoreFocus: true });
      action();
    };
  }

  const panelProps = profile.isConnected
    ? profile
    : {
        ...profile,
        onConnectInstagram: closeOnSelect(profile.onConnectInstagram),
      };

  return (
    <header
      className={[BASE_STYLE, type === "detail" ? "pl-32" : "pl-48", className]
        .filter(Boolean)
        .join(" ")}
    >
      {type === "detail" && (
        <Button
          variant="clear"
          color="black"
          size="s"
          isIconOnly
          icon={ChevronLeftIcon}
          aria-label="뒤로 가기"
          onClick={onBack}
          className={`${FOCUS_STYLE} [&_svg]:text-text-primary`}
        />
      )}
      <h1 className="min-w-32 flex-1 truncate text-s1">{title}</h1>

      <div className="relative flex min-w-0 items-center gap-20">
        <Button
          variant="outline"
          color="black"
          size="s"
          onClick={onCreate}
          className={FOCUS_STYLE}
        >
          새 캐러셀 기획
        </Button>

        <div className="min-w-0">
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            aria-label={`${profile.userName} 프로필`}
            onClick={toggle}
            className={`flex w-full cursor-pointer items-center gap-8 rounded-xs text-b2 ${FOCUS_STYLE}`}
          >
            <ChevronDownIcon
              size={12}
              strokeWidth={2}
              className="shrink-0 text-gray-400"
              aria-hidden
            />
            <span className="max-w-160 truncate">{profile.userName}</span>
            <span
              aria-hidden
              className="ml-4 size-24 shrink-0 rounded-full bg-[rgb(217_217_217)]"
            />
          </button>

          <div ref={panelRef} id={panelId} hidden={!isOpen}>
            <DropdownProfile
              {...panelProps}
              className={[
                "absolute top-full right-0 z-50 mt-4",
                profile.className,
              ]
                .filter(Boolean)
                .join(" ")}
              onOpenSettings={closeOnSelect(profile.onOpenSettings)}
              onLogout={closeOnSelect(profile.onLogout)}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
