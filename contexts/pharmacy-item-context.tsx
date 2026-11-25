"use client";

import { DutyPharmacyType, PharmacyType } from "@/types";
import { createContext, useContext, useState, ReactNode } from "react";

type PharmacyContextType = {
  item: PharmacyType | DutyPharmacyType | null;
  setItem: (val: PharmacyType | DutyPharmacyType | null) => void;
};

const PharmacyContext = createContext<PharmacyContextType | undefined>(
  undefined,
);

export function PharmacyContextProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<PharmacyType | DutyPharmacyType | null>(
    null,
  );

  return (
    <PharmacyContext.Provider value={{ item, setItem }}>
      {children}
    </PharmacyContext.Provider>
  );
}

export function usePharmacyContext() {
  const context = useContext(PharmacyContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
