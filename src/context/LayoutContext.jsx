"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const LayoutContext = createContext({
  layoutMode: "standard",
  toggleLayoutMode: () => {},
  setLayoutMode: () => {},
  activeProblemMeta: null,
  setActiveProblemMeta: () => {},
  activeProblemSlug: null,
  setActiveProblemSlug: () => {}
});

export function LayoutProvider({ children }) {
  const [layoutMode, setLayoutModeState] = useState("standard");
  const [activeProblemMeta, setActiveProblemMeta] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("dsa_layout_mode");
      if (saved === "standard" || saved === "sheet") {
        setLayoutModeState(saved);
      }
      const savedMeta = localStorage.getItem("dsa_active_problem_meta");
      if (savedMeta) {
        const parsed = JSON.parse(savedMeta);
        if (parsed?.problemSlug) {
          setActiveProblemMeta(parsed);
        }
      }
    } catch (e) {}
  }, []);

  const setLayoutMode = useCallback((mode) => {
    setLayoutModeState(mode);
    try {
      localStorage.setItem("dsa_layout_mode", mode);
    } catch (e) {}
  }, []);

  const toggleLayoutMode = useCallback(() => {
    setLayoutModeState((prev) => {
      const next = prev === "sheet" ? "standard" : "sheet";
      try {
        localStorage.setItem("dsa_layout_mode", next);
      } catch (e) {}
      return next;
    });
  }, []);

  const updateActiveProblemMeta = useCallback((meta) => {
    setActiveProblemMeta((prev) => {
      if (
        prev?.topicSlug === meta?.topicSlug &&
        prev?.patternSlug === meta?.patternSlug &&
        prev?.problemSlug === meta?.problemSlug
      ) {
        return prev;
      }
      try {
        if (meta) {
          localStorage.setItem("dsa_active_problem_meta", JSON.stringify(meta));
        }
      } catch (e) {}
      return meta;
    });
  }, []);

  const setActiveProblemSlug = useCallback((slug) => {
    setActiveProblemMeta((prev) => {
      if (prev?.problemSlug === slug) {
        return prev;
      }
      const next = prev ? { ...prev, problemSlug: slug } : { problemSlug: slug };
      try {
        localStorage.setItem("dsa_active_problem_meta", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      layoutMode: mounted ? layoutMode : "standard",
      toggleLayoutMode,
      setLayoutMode,
      activeProblemMeta,
      setActiveProblemMeta: updateActiveProblemMeta,
      activeProblemSlug: activeProblemMeta?.problemSlug || null,
      setActiveProblemSlug
    }),
    [mounted, layoutMode, toggleLayoutMode, setLayoutMode, activeProblemMeta, updateActiveProblemMeta, setActiveProblemSlug]
  );

  return (
    <LayoutContext.Provider value={value}>
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  return useContext(LayoutContext);
}
