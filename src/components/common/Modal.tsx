"use client";

import { useEffectEvent, useId, useLayoutEffect, useRef } from "react";
import type { MouseEvent, ReactNode, RefObject, SyntheticEvent } from "react";
import { XIcon } from "./icons";

export type ModalSize = "sm" | "md" | "lg" | "xl";
export type ModalCloseReason = "closeButton" | "backdrop" | "escape";

export interface ModalProps {
  isOpen: boolean;
  onClose: (reason: ModalCloseReason) => void;
  title: string;
  description?: string;
  size?: ModalSize;
  hasCloseButton?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  canCloseOnBackdropClick?: boolean;
  canCloseOnEscape?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
}

const SIZE_STYLES: Record<ModalSize, string> = {
  sm: "w-380",
  md: "w-480",
  lg: "w-640",
  xl: "w-800",
};

let scrollLockCount = 0;
let restoreScrollStyles: (() => void) | undefined;

function lockPageScroll() {
  if (scrollLockCount === 0) {
    const root = document.documentElement;
    const { style } = root;
    const properties = ["overflow-x", "overflow-y", "scrollbar-gutter"];
    const saved = properties.map((property) => ({
      property,
      value: style.getPropertyValue(property),
      priority: style.getPropertyPriority(property),
    }));

    if (
      window.innerWidth > root.clientWidth &&
      getComputedStyle(root).scrollbarGutter === "auto"
    ) {
      style.scrollbarGutter = "stable";
    }
    style.overflow = "hidden";

    restoreScrollStyles = () => {
      for (const { property, value, priority } of saved) {
        style.setProperty(property, value, priority);
      }
    };
  }

  scrollLockCount++;
  return () => {
    scrollLockCount--;
    if (scrollLockCount === 0) {
      restoreScrollStyles?.();
      restoreScrollStyles = undefined;
    }
  };
}

function isBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return false;

  const { left, right, top, bottom } =
    event.currentTarget.getBoundingClientRect();
  return (
    event.clientX < left ||
    event.clientX >= right ||
    event.clientY < top ||
    event.clientY >= bottom
  );
}

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = "sm",
  hasCloseButton = false,
  children,
  footer,
  canCloseOnBackdropClick = false,
  canCloseOnEscape = true,
  initialFocusRef,
  className = "",
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startedOnBackdrop = useRef(false);
  const titleId = useId();
  const descriptionId = useId();

  const focusInitialElement = useEffectEvent((dialog: HTMLDialogElement) => {
    const target = initialFocusRef?.current;
    if (
      target &&
      dialog.contains(target) &&
      target !== document.activeElement
    ) {
      target.focus();
    }
  });

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    dialog.showModal();
    const unlockPageScroll = lockPageScroll();
    focusInitialElement(dialog);

    // 언마운트 시에도 DOM이 제거되기 전에 닫아 브라우저가 포커스를 복원하게 한다.
    return () => {
      dialog.close();
      unlockPageScroll();
    };
  }, [isOpen]);

  function handleEscape(event: SyntheticEvent<HTMLDialogElement>) {
    if (event.defaultPrevented) return;
    event.preventDefault();
    if (canCloseOnEscape) onClose("escape");
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={[
        "m-auto max-h-[calc(100dvh-32px)] max-w-[calc(100%-32px)] overflow-hidden rounded-lg border-0 bg-bg-default p-0 shadow-lg not-open:hidden backdrop:bg-[rgba(0,0,0,0.4)] backdrop:backdrop-blur-[2px] md:max-h-[calc(100vh-96px)]",
        SIZE_STYLES[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;

        // 조합 중 Escape가 네이티브 cancel로 이어지지 않도록 한다.
        if (
          event.nativeEvent.isComposing ||
          event.nativeEvent.keyCode === 229
        ) {
          event.preventDefault();
          return;
        }
        handleEscape(event);
      }}
      onCancel={handleEscape}
      onClose={(event) => {
        // 브라우저가 취소할 수 없는 닫기 요청을 처리한 경우에도 isOpen을 따른다.
        if (isOpen && !event.currentTarget.open) {
          event.currentTarget.showModal();
        }
      }}
      onPointerDownCapture={(event) => {
        startedOnBackdrop.current =
          canCloseOnBackdropClick && isBackdrop(event);
      }}
      onClick={(event) => {
        if (
          canCloseOnBackdropClick &&
          startedOnBackdrop.current &&
          isBackdrop(event)
        ) {
          onClose("backdrop");
        }
        startedOnBackdrop.current = false;
      }}
    >
      {/* 낮은 화면에서도 고정 영역 사이에 본문 스크롤 공간을 확보한다. */}
      <div className="relative flex max-h-[inherit] flex-col p-32 wrap-anywhere [@media(max-height:360px)]:py-12">
        <h2
          id={titleId}
          className={[
            "shrink-0 text-h3 text-text-primary",
            hasCloseButton && "pr-32",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {title}
        </h2>
        {hasCloseButton && (
          <button
            type="button"
            aria-label="닫기"
            className="absolute top-24 right-24 flex size-32 cursor-pointer items-center justify-center text-text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring [@media(max-height:360px)]:top-12"
            onClick={() => onClose("closeButton")}
          >
            <XIcon size={24} strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
        {description && (
          <p
            id={descriptionId}
            className="mt-8 shrink-0 text-b2 text-text-secondary"
          >
            {description}
          </p>
        )}
        <div className="mt-24 min-h-0 overflow-y-auto overscroll-contain [@media(max-height:360px)]:mt-8">
          {children}
        </div>
        {footer && (
          <div className="mt-32 flex shrink-0 flex-wrap justify-end gap-8 [@media(max-height:360px)]:mt-8">
            {footer}
          </div>
        )}
      </div>
    </dialog>
  );
}
