"use client";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInAnonymously,
  signOut,
} from "firebase/auth";

import { auth } from "./firebase";

// Register a new user
export const registerUser = async (email: string, password: string) => {
  return await createUserWithEmailAndPassword(auth, email, password);
};

// Log in an existing user
export const loginUser = async (email: string, password: string) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

// Continue as a guest
export const loginAsGuest = async () => {
  return await signInAnonymously(auth);
};

// Log out
export const logoutUser = async () => {
  return await signOut(auth);
};
