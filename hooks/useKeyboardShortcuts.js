"use client";

import { useEffect } from "react";

export function useKeyboardShortcuts({ onSelect, onConfirm, enabled = true }) {
  useEffect(() => {
    if (!enabled) return undefined;
    function handleKeyDown(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (/^[1-4]$/.test(event.key)) {
        event.preventDefault();
        onSelect?.(Number(event.key) - 1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        onConfirm?.();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled, onSelect, onConfirm]);
}
