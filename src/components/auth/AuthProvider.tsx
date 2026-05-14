"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { getFirebaseClients, isFirebaseConfigured } from "@/lib/firebase";

const DEMO_SESSION_KEY = "gag_demo_session_v1";

type AuthContextValue = {
  user: User | null;
  demoUser: boolean;
  ready: boolean;
  signOut: () => Promise<void>;
  startDemoSession: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [demoUser, setDemoUser] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const demo = window.localStorage.getItem(DEMO_SESSION_KEY) === "1";
    setDemoUser(demo);

    if (!isFirebaseConfigured()) {
      setReady(true);
      return;
    }

    const clients = getFirebaseClients();
    if (!clients) {
      setReady(true);
      return;
    }

    const unsub = onAuthStateChanged(clients.auth, (u) => {
      setUser(u);
      setReady(true);
    });

    return () => unsub();
  }, []);

  const signOut = useCallback(async () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(DEMO_SESSION_KEY);
    }
    setDemoUser(false);

    if (isFirebaseConfigured()) {
      const clients = getFirebaseClients();
      if (clients) {
        const { signOut: firebaseSignOut } = await import("firebase/auth");
        await firebaseSignOut(clients.auth);
      }
    }
    setUser(null);
  }, []);

  const startDemoSession = useCallback(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(DEMO_SESSION_KEY, "1");
    setDemoUser(true);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      demoUser,
      ready,
      signOut,
      startDemoSession,
    }),
    [user, demoUser, ready, signOut, startDemoSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

export function useIsAuthed() {
  const { user, demoUser, ready } = useAuth();
  return { authed: Boolean(user || demoUser), ready };
}
