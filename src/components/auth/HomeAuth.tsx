"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { logoutUser } from "@/lib/auth";
import AuthModal from "./AuthModal";

type HomeAuthProps = {
  variant: "nav" | "cta";
};

export default function HomeAuth({ variant }: HomeAuthProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
    });

    return () => unsubscribe();
  }, []);

  if (authChecked && user && variant === "cta") {
    return (
      <p className="home__welcome">
        Welcome, {user.isAnonymous ? "Guest" : user.email}!
      </p>
    );
  }

  return (
    <>
      <button
        className={
          variant === "nav"
            ? "nav__list nav__list--login"
            : "btn home__cta--btn"
        }
        type="button"
        onClick={() => {
          if (user) {
            logoutUser();
          } else {
            setIsModalOpen(true);
          }
        }}
      >
        {user ? "Logout" : "Login"}
      </button>

      {isModalOpen && <AuthModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
