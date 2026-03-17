"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "workwear-cart";
const MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours

export type WorkwearCartLine = {
  id: string;
  productSlug: string;
  productName: string;
  colorName: string;
  colorIndex: number;
  sizeBreakdown: Record<string, number>;
  unitPrice: number;
  currency: string;
  representativeSku: string;
  image?: string;
  /** Timestamp when line was added; used for 24h expiry. */
  createdAt?: number;
};

function loadFromStorage(): WorkwearCartLine[] {
  if (typeof globalThis.window === "undefined") return [];
  try {
    const raw = globalThis.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as WorkwearCartLine[];
    const lines = Array.isArray(parsed) ? parsed : [];
    const filtered = lines.filter((line) => {
      const age = Date.now() - (line.createdAt ?? 0);
      if (age >= MAX_AGE_MS) {
        for (const slot of [1, 2, 3, 4, 5, 6]) {
          globalThis.localStorage.removeItem(`editor-build-${line.id}-${slot}`);
        }
        return false;
      }
      return true;
    });
    if (filtered.length < lines.length) {
      globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    }
    return filtered;
  } catch {
    return [];
  }
}

function saveToStorage(lines: WorkwearCartLine[]) {
  if (typeof globalThis.window === "undefined") return;
  try {
    globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // ignore
  }
}

type WorkwearCartContextType = {
  lines: WorkwearCartLine[];
  totalQuantity: number;
  hydrated: boolean;
  addLine: (
    line: Omit<WorkwearCartLine, "id">,
    onAdded?: (id: string) => void
  ) => void;
  removeLine: (id: string) => void;
  updateLine: (
    id: string,
    updates: Partial<Pick<WorkwearCartLine, "sizeBreakdown">>
  ) => void;
  clearCart: () => void;
};

const WorkwearCartContext = createContext<WorkwearCartContextType | undefined>(
  undefined
);

export function WorkwearCartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lines, setLines] = useState<WorkwearCartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLines(loadFromStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveToStorage(lines);
  }, [lines, hydrated]);

  const addLine = useCallback(
    (line: Omit<WorkwearCartLine, "id" | "createdAt">, onAdded?: (id: string) => void) => {
      const now = Date.now();
      const id = `${line.productSlug}-${line.colorIndex}-${now}-${Math.random().toString(36).slice(2)}`;
      setLines((prev) => [...prev, { ...line, id, createdAt: now }]);
      onAdded?.(id);
    },
    []
  );

  const removeLine = useCallback((id: string) => {
    if (typeof globalThis.window !== "undefined") {
      for (const slot of [1, 2, 3, 4, 5, 6]) {
        globalThis.localStorage.removeItem(`editor-build-${id}-${slot}`);
      }
    }
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const updateLine = useCallback(
    (id: string, updates: Partial<Pick<WorkwearCartLine, "sizeBreakdown">>) => {
      setLines((prev) =>
        prev.map((l) =>
          l.id === id ? { ...l, ...updates } : l
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setLines((prev) => {
      if (typeof globalThis.window !== "undefined") {
        prev.forEach((line) => {
          for (const slot of [1, 2, 3, 4, 5, 6]) {
            globalThis.localStorage.removeItem(`editor-build-${line.id}-${slot}`);
          }
        });
      }
      return [];
    });
  }, []);

  const totalQuantity = useMemo(
    () =>
      lines.reduce(
        (sum, l) => sum + Object.values(l.sizeBreakdown).reduce((a, b) => a + b, 0),
        0
      ),
    [lines]
  );

  const value = useMemo(
    () => ({
      lines,
      totalQuantity,
      hydrated,
      addLine,
      removeLine,
      updateLine,
      clearCart,
    }),
    [lines, totalQuantity, hydrated, addLine, removeLine, updateLine, clearCart]
  );

  return (
    <WorkwearCartContext.Provider value={value}>
      {children}
    </WorkwearCartContext.Provider>
  );
}

export function useWorkwearCart() {
  const ctx = useContext(WorkwearCartContext);
  if (ctx === undefined) {
    throw new Error("useWorkwearCart must be used within WorkwearCartProvider");
  }
  return ctx;
}
