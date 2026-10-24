"use client";

import { useCallback } from "react";

export default function useCssColors() {
  return useCallback((name: string) => {
    if (window !== undefined) return window?.getComputedStyle(document.documentElement).getPropertyValue(name);
      return undefined;
    
  }, []);
}
