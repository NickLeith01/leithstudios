"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type MenuPane = "main" | "work";

type MenuContextValue = {
  open: boolean;
  pane: MenuPane;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  showWork: () => void;
  showMain: () => void;
};

const MenuContext = createContext<MenuContextValue | null>(null);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [pane, setPane] = useState<MenuPane>("main");

  const openMenu = useCallback(() => {
    setPane("main");
    setOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    setPane("main");
  }, []);

  const toggleMenu = useCallback(() => {
    setOpen((prev) => {
      if (prev) {
        setPane("main");
        return false;
      }
      setPane("main");
      return true;
    });
  }, []);

  const showWork = useCallback(() => setPane("work"), []);
  const showMain = useCallback(() => setPane("main"), []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (pane === "work") setPane("main");
        else closeMenu();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, pane, closeMenu]);

  const value = useMemo(
    () => ({
      open,
      pane,
      openMenu,
      closeMenu,
      toggleMenu,
      showWork,
      showMain,
    }),
    [open, pane, openMenu, closeMenu, toggleMenu, showWork, showMain],
  );

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("useMenu must be used within MenuProvider");
  return ctx;
}
