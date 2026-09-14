import { useQuery } from '@tanstack/react-query';
import { fetchPortfolioData } from '../services/portfolioService';
import type { PortfolioData } from '../types/portfolio';

const PORTFOLIO_QUERY_KEY = ['portfolio'] as const;

/**
 * Custom TanStack Query hook for portfolio data.
 * Caches results, handles loading/error states, and is
 * ready to power real API connections via portfolioService.ts.
 */
export function usePortfolioData() {
  return useQuery<PortfolioData, Error>({
    queryKey: PORTFOLIO_QUERY_KEY,
    queryFn: fetchPortfolioData,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 30,   // 30 minutes
    refetchOnWindowFocus: false,
  });
}
