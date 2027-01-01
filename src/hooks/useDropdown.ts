import { useCallback, useEffect, useId, useRef, useState } from "react";

export default function useDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  function toggle() {
    if (!isOpen) triggerRef.current?.focus({ preventScroll: true });
    setIsOpen((open) => !open);
  }

  const close = useCallback(({ restoreFocus = false } = {}) => {
    setIsOpen(false);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutside(event: PointerEvent | FocusEvent) {
      const target = event.target;
      if (
        !(target instanceof Node) ||
        triggerRef.current?.contains(target) ||
        panelRef.current?.contains(target)
      ) {
        return;
      }

      close();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key === "Escape" &&
        !event.defaultPrevented &&
        !event.isComposing
      ) {
        event.preventDefault();
        close({ restoreFocus: true });
      }
    }

    // 문서의 마지막 요소에서 브라우저로 이동하면 focusin이 발생하지 않는다.
    function handleWindowBlur() {
      close();
    }

    document.addEventListener("pointerdown", handleOutside, true);
    document.addEventListener("focusin", handleOutside, true);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      document.removeEventListener("pointerdown", handleOutside, true);
      document.removeEventListener("focusin", handleOutside, true);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [isOpen, close]);

  return { isOpen, toggle, close, triggerRef, panelRef, panelId };
}
