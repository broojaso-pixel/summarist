"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged, User } from "firebase/auth";
import {
  FiHome,
  FiBookOpen,
  FiBookmark,
  FiSearch,
  FiSettings,
  FiHelpCircle,
  FiLogOut,
  FiLogIn,
} from "react-icons/fi";

import { auth } from "@/lib/firebase";
import { logoutUser } from "@/lib/auth";
import AuthModal from "@/components/auth/AuthModal";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const links = [
    { label: "For You", href: "/for-you", icon: FiHome },
    { label: "My Library", href: "/my-library", icon: FiBookOpen },
    { label: "Highlights", href: "/highlights", icon: FiBookmark },
    { label: "Search", href: "/search", icon: FiSearch },
  ];

  const handleLogout = async () => {
    try {
      await logoutUser();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <aside className="sidebar">
      <Link href="/" className="sidebar__logo">
        <img src="/assets/logo.png" alt="Summarist" />
      </Link>

      <nav className="sidebar__nav">
        <div className="sidebar__main-links">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`sidebar__link ${
                  pathname === link.href ? "sidebar__link--active" : ""
                }`}
              >
                <span className="sidebar__icon" aria-hidden="true">
                  <Icon />
                </span>
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="sidebar__bottom-links">
          <Link
            href="/settings"
            className={`sidebar__link ${
              pathname === "/settings" ? "sidebar__link--active" : ""
            }`}
          >
            <span className="sidebar__icon" aria-hidden="true">
              <FiSettings />
            </span>
            Settings
          </Link>

          <a href="mailto:support@summarist.com" className="sidebar__link">
            <span className="sidebar__icon" aria-hidden="true">
              <FiHelpCircle />
            </span>
            Help &amp; Support
          </a>

          {user ? (
            <button
              type="button"
              className="sidebar__link sidebar__auth-link"
              onClick={handleLogout}
            >
              <span className="sidebar__icon" aria-hidden="true">
                <FiLogOut />
              </span>
              Logout
            </button>
          ) : (
            <button
              type="button"
              className="sidebar__link sidebar__auth-link"
              onClick={() => setIsModalOpen(true)}
            >
              <span className="sidebar__icon" aria-hidden="true">
                <FiLogIn />
              </span>
              Login
            </button>
          )}
        </div>
      </nav>

      {isModalOpen && <AuthModal onClose={() => setIsModalOpen(false)} />}
    </aside>
  );
}
