'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { usePortfolioData } from '../hooks/usePortfolio';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { PortfolioData } from '../types/portfolio';

const PortfolioContentContext = createContext<PortfolioData>(PORTFOLIO_DATA);

export function PortfolioContentProvider({ children }: { children: ReactNode }) {
  const { data } = usePortfolioData();
  return <PortfolioContentContext.Provider value={data ?? PORTFOLIO_DATA}>{children}</PortfolioContentContext.Provider>;
}

export function usePortfolioContent() {
  return useContext(PortfolioContentContext);
}
