'use client';

import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioData } from '../hooks/usePortfolio';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { PortfolioData } from '../types/portfolio';

const PortfolioContentContext = createContext<PortfolioData>(PORTFOLIO_DATA);

export function PortfolioContentProvider({ children }: { children: ReactNode }) {
  const { data } = usePortfolioData();
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (max-width: 767px)').matches) return;
    // API content may replace fallback copy after mount, changing pinned rail widths
    // and section positions. Refresh once React has committed the updated layout.
    const first = requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
    return () => cancelAnimationFrame(first);
  }, [data]);
  return <PortfolioContentContext.Provider value={data ?? PORTFOLIO_DATA}>{children}</PortfolioContentContext.Provider>;
}

export function usePortfolioContent() {
  return useContext(PortfolioContentContext);
}
