"use client";

import Link from "next/link";
import { useMenu } from "@/context/MenuContext";
import { site } from "@/lib/site";

export function Header() {
  const { open, toggleMenu } = useMenu();

  return (
    <header className="site-header">
      <Link href="/" className="site-logo" aria-label={`${site.displayName} home`}>
        {site.name}
      </Link>
      <button
        type="button"
        className={`menu-btn ${open ? "is-open" : ""}`}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={toggleMenu}
      >
        <span>Menu</span>
        <span className="menu-btn__icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
    </header>
  );
}
