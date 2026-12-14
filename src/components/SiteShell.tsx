"use client";

import { type ReactNode } from "react";
import { MenuProvider, useMenu } from "@/context/MenuContext";
import { Header } from "@/components/Header";
import { MenuOverlay } from "@/components/MenuOverlay";

function ShellInner({ children }: { children: ReactNode }) {
  const { open } = useMenu();

  return (
    <div className="site-shell">
      <Header />
      <MenuOverlay />
      <div className={`site-push ${open ? "is-pushed" : ""}`}>
        <main className="site-main">{children}</main>
      </div>
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MenuProvider>
      <ShellInner>{children}</ShellInner>
    </MenuProvider>
  );
}
