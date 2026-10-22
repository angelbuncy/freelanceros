"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { auth, db } from "@/lib/firebase/client";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { ToastProvider } from "@/components/ui/toast";

type Theme = "dark" | "light";

const ThemeCtx = createContext<{ theme: Theme; toggleTheme: () => void } | null>(null);

export function useThemeToggle() {
  const v = useContext(ThemeCtx);
  if (!v) throw new Error("useThemeToggle outside AppProviders");
  return v;
}

const DashCtx = createContext<{
  headerSearch: string;
  setHeaderSearch: (s: string) => void;
}>({ headerSearch: "", setHeaderSearch: () => {} });

export function useDashboardSearch() {
  return useContext(DashCtx);
}

const CreditsCtx = createContext<{
  credits: number;
  setCredits: (n: number) => void;
  refreshCredits: () => Promise<void>;
}>({
  credits: 0,
  setCredits: () => {},
  refreshCredits: async () => {},
});

export function useCredits() {
  return useContext(CreditsCtx);
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("freelanceros_theme") as Theme | null;
      if (stored === "light" || stored === "dark") return stored;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "dark"; // Defaulting to dark as per original logic
    }
    return "dark";
  });
  const [mounted, setMounted] = useState(false);
  const [headerSearch, setHeaderSearch] = useState("");
  const [credits, setCredits] = useState(0);

  const refreshCredits = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) return;
    const profileDoc = await getDoc(doc(db, "profiles", user.uid));
    setCredits(profileDoc.data()?.credits ?? 0);
  }, []);

  useEffect(() => {
    setTimeout(() => setMounted(true), 0);
    const initial = theme;
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, [theme]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setCredits(0);
        return;
      }
      await refreshCredits();
    });
    return () => unsub();
  }, [refreshCredits]);

  const toggleTheme = useCallback(() => {
    setThemeState((t) => {
      const next: Theme = t === "dark" ? "light" : "dark";
      localStorage.setItem("freelanceros_theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  }, []);

  const themeValue = useMemo(() => ({ theme: mounted ? theme : "dark", toggleTheme }), [mounted, theme, toggleTheme]);

  const dashValue = useMemo(
    () => ({ headerSearch, setHeaderSearch }),
    [headerSearch]
  );

  const creditsValue = useMemo(
    () => ({ credits, setCredits, refreshCredits }),
    [credits, refreshCredits]
  );

  return (
    <ToastProvider>
      <ThemeCtx.Provider value={themeValue}>
        <CreditsCtx.Provider value={creditsValue}>
          <DashCtx.Provider value={dashValue}>{children}</DashCtx.Provider>
        </CreditsCtx.Provider>
      </ThemeCtx.Provider>
    </ToastProvider>
  );
}
