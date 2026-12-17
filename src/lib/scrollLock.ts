"use client";

import { useEffect } from "react";

let activeLockCount = 0;
let previousHtmlOverflow = "";
let previousBodyOverflow = "";

/**
 * Ref-counted scroll lock so overlapping or sequential drawers/modals
 * never unlock background scrolling prematurely on iOS/Android.
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    if (activeLockCount === 0) {
      previousHtmlOverflow = document.documentElement.style.overflow;
      previousBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }
    activeLockCount += 1;

    return () => {
      activeLockCount = Math.max(0, activeLockCount - 1);
      if (activeLockCount === 0) {
        document.documentElement.style.overflow = previousHtmlOverflow;
        document.body.style.overflow = previousBodyOverflow;
      }
    };
  }, [locked]);
}

