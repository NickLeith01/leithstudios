"use client";

import Link from "next/link";
import { useMenu } from "@/context/MenuContext";
import { workCategories } from "@/lib/data";

export function MenuOverlay() {
  const { open, pane, closeMenu, showWork, showMain } = useMenu();

  return (
    <>
      <div
        className={`menu-backdrop ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        onClick={closeMenu}
      />
      <aside
        id="site-menu"
        className={`menu-panel ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <div
          className={`menu-slider ${pane === "work" ? "show-work" : ""}`}
        >
          <div className="menu-pane" aria-hidden={pane !== "main"}>
            <ul className="menu-nav">
              <li>
                <Link href="/" onClick={closeMenu}>
                  Home
                </Link>
              </li>
              <li>
                <button type="button" className="menu-nav__btn" onClick={showWork}>
                  Work
                </button>
              </li>
              <li>
                <Link href="/about" onClick={closeMenu}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={closeMenu}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="menu-pane" aria-hidden={pane !== "work"}>
            <ul className="menu-nav">
              <li>
                <button type="button" className="menu-nav__back" onClick={showMain}>
                  ← Work
                </button>
              </li>
              <li>
                <Link href="/work" onClick={closeMenu}>
                  All work
                </Link>
              </li>
              {workCategories.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/work#${cat.id}`} onClick={closeMenu}>
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
}
