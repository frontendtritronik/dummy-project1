import { createContext, useContext, useState, type ReactNode } from 'react';

interface BreadcrumbContextValue {
  label: string;
  setLabel: (label: string) => void;
}

export const BreadcrumbContext = createContext<BreadcrumbContextValue | undefined>(
  undefined,
);

export function BreadcrumbProvider({ children }: { children: ReactNode }) {
  const [label, setLabel] = useState('Dashboard');
  return (
    <BreadcrumbContext.Provider value={{ label, setLabel }}>
      {children}
    </BreadcrumbContext.Provider>
  );
}

export function useBreadcrumbLabel(): BreadcrumbContextValue {
  const ctx = useContext(BreadcrumbContext);
  if (!ctx) {
    throw new Error('useBreadcrumbLabel must be used within a BreadcrumbProvider');
  }
  return ctx;
}
