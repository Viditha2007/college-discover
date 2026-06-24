"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { College } from "@prisma/client";

const STORAGE_KEY = "collegevista-compare";
const MAX_COMPARE = 3;

interface CompareContextType {
  colleges: College[];
  addCollege: (college: College) => boolean;
  removeCollege: (id: string) => void;
  clearAll: () => void;
  isInCompare: (id: string) => boolean;
  isFull: boolean;
}

const CompareContext = createContext<CompareContextType | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [colleges, setColleges] = useState<College[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setColleges(JSON.parse(stored));
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(colleges));
    }
  }, [colleges, hydrated]);

  const addCollege = useCallback((college: College) => {
    let added = false;
    setColleges((prev) => {
      if (prev.length >= MAX_COMPARE) return prev;
      if (prev.some((c) => c.id === college.id)) return prev;
      added = true;
      return [...prev, college];
    });
    return added;
  }, []);

  const removeCollege = useCallback((id: string) => {
    setColleges((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setColleges([]);
  }, []);

  const isInCompare = useCallback(
    (id: string) => colleges.some((c) => c.id === id),
    [colleges]
  );

  return (
    <CompareContext.Provider
      value={{
        colleges,
        addCollege,
        removeCollege,
        clearAll,
        isInCompare,
        isFull: colleges.length >= MAX_COMPARE,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return context;
}
