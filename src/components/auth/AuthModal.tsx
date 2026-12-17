"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser, registerUser, loginAsGuest } from "@/lib/auth";

type AuthModalProps = {
  onClose: () => void;
};

export default function AuthModal({ onClose }: AuthModalProps) {
  const router = useRouter();

  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const enterPlatform = () => {
    onClose();
    router.push("/for-you");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isRegistering) {
        await registerUser(email, password);
      } else {
        await loginUser(email, password);
      }

      enterPlatform();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setError("");
    setLoading(true);

    try {
      await loginAsGuest();
      enterPlatform();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Guest login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth__overlay" onClick={onClose}>
      <div className="auth__modal" onClick={(event) => event.stopPropagation()}>
        <button
          className="auth__close"
          type="button"
          onClick={onClose}
          aria-label="Close login window"
        >
          ×
        </button>

        <h2>{isRegistering ? "Create an account" : "Welcome back"}</h2>
        <p>
          {isRegistering
            ? "Create your Summarist account."
            : "Log in to continue your reading journey."}
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            minLength={6}
            required
          />

          {error && <p className="auth__error">{error}</p>}

          <button className="btn auth__submit" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isRegistering
                ? "Create account"
                : "Login"}
          </button>
        </form>

        <button
          className="auth__switch"
          type="button"
          onClick={() => {
            setIsRegistering(!isRegistering);
            setError("");
          }}
        >
          {isRegistering
            ? "Already have an account? Login"
            : "Don't have an account? Sign up"}
        </button>

        <div className="auth__divider">or</div>

        <button
          className="auth__guest"
          type="button"
          onClick={handleGuestLogin}
          disabled={loading}
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
