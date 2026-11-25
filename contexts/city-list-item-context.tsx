"use client";
import { createContext, ReactNode, useContext, useState } from "react";

type CityListItemContextType = {
  item: string | null;
  setItem: (val: string | null) => void;
};

const CityListItemContext = createContext<CityListItemContextType | undefined>(
  undefined,
);

export function CityListItemContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [item, setItem] = useState<string | null>(null);

  return (
    <CityListItemContext.Provider value={{ item, setItem }}>
      {children}
    </CityListItemContext.Provider>
  );
}

export function useCityListItemContext() {
  const context = useContext(CityListItemContext);

  if (!context) {
    throw new Error("CityListItemContext must be used within ThemeProvider");
  }

  return context;
}
