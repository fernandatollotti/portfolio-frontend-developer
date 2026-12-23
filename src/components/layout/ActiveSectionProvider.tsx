"use client";

import { createContext, useContext } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navItems } from "@/data/nav";

const sectionIds = navItems.filter((item) => !item.href).map((item) => item.id);

const ActiveSectionContext = createContext<string>(sectionIds[0] ?? "");

export function ActiveSectionProvider({ children }: { children: React.ReactNode }) {
  const activeId = useActiveSection(sectionIds);
  return (
    <ActiveSectionContext.Provider value={activeId}>{children}</ActiveSectionContext.Provider>
  );
}

export function useActiveSectionContext() {
  return useContext(ActiveSectionContext);
}
