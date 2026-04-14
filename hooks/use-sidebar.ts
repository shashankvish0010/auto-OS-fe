"use client";

import { useCallback, useEffect, useState } from "react";

// ============================================================
// useSidebar Hook
// Single Responsibility: Manage sidebar collapse state
// Persists state to localStorage for better UX
// ============================================================

const STORAGE_KEY = "aizen-sidebar-collapsed";

export function useSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load persisted state on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      setIsCollapsed(stored === "true");
    }
    setIsLoaded(true);
  }, []);

  // Persist state changes
  const setCollapsed = useCallback((collapsed: boolean) => {
    setIsCollapsed(collapsed);
    localStorage.setItem(STORAGE_KEY, String(collapsed));
  }, []);

  const toggle = useCallback(() => {
    setCollapsed(!isCollapsed);
  }, [isCollapsed, setCollapsed]);

  return {
    isCollapsed,
    setCollapsed,
    toggle,
    isLoaded,
  };
}
