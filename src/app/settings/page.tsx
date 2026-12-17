"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { auth } from "@/lib/firebase";
import { logoutUser } from "@/lib/auth";

export default function SettingsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function handleLogout() {
    try {
      setLoggingOut(true);
      setError("");

      await logoutUser();

      router.push("/");
    } catch {
      setError("Unable to log out. Please try again.");
      setLoggingOut(false);
    }
  }

  return (
    <>
      <Sidebar />

      <main className="for-you for-you--with-sidebar settings-page">
        <h1>Settings</h1>
        <p>Manage your account and preferences.</p>

        {loading ? (
          <p>Loading account information...</p>
        ) : (
          <>
            <section className="settings-card">
              <h2>My Account</h2>

              <div className="settings-info">
                <span>Account email</span>
                <strong>{user?.email || "Guest account"}</strong>
              </div>

              <div className="settings-info">
                <span>Account type</span>
                <strong>
                  {user?.isAnonymous ? "Guest" : "Registered account"}
                </strong>
              </div>
            </section>

            <section className="settings-card">
              <h2>Subscription</h2>

              <div className="settings-info">
                <span>Current plan</span>
                <strong>Subscription status not configured</strong>
              </div>

              <p className="settings-note">
                Subscription management will be available when billing is
                connected.
              </p>
            </section>

            <section className="settings-card">
              <h2>Account Actions</h2>

              <button
                type="button"
                className="settings-logout"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>

              {error && <p className="settings-error">{error}</p>}
            </section>
          </>
        )}
      </main>
    </>
  );
}
