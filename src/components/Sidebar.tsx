"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/" className="sidebar__logo">
        <img src="/assets/logo.png" alt="Summarist" />
      </Link>

      <nav className="sidebar__nav">
        <Link
          href="/for-you"
          className={`sidebar__link ${
            pathname === "/for-you" ? "sidebar__link--active" : ""
          }`}
        >
          <span>⌂</span>
          For You
        </Link>

        <Link
          href="/my-library"
          className={`sidebar__link ${
            pathname === "/my-library" ? "sidebar__link--active" : ""
          }`}
        >
          <span>▣</span>
          My Library
        </Link>

        <Link
          href="/settings"
          className={`sidebar__link ${
            pathname === "/settings" ? "sidebar__link--active" : ""
          }`}
        >
          <span>⚙</span>
          Settings
        </Link>
      </nav>
    </aside>
  );
}
