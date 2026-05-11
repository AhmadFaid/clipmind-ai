"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export function Providers({ children }: { children: React.ReactNode }) {
  const { user, setUser } = useStore();

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("clipmind-user");
    if (storedUser && !user) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("clipmind-user");
      }
    }
  }, [user, setUser]);

  return <>{children}</>;
}