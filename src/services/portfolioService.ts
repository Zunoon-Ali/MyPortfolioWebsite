import type { PortfolioData } from '../types/portfolio';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * Portfolio data service.
 * Simulates an async API call so TanStack Query can manage
 * caching, loading, and error states.
 * To connect a real CMS or Laravel API, replace this
 * function body with a real fetch/axios call.
 */
export async function fetchPortfolioData(): Promise<PortfolioData> {
  // Simulate a small network delay so TanStack Query demonstrates real loading states.
  // In production, replace with:
  //   const res = await fetch('/api/portfolio');
  //   return res.json();
  await new Promise((resolve) => setTimeout(resolve, 0));
  return PORTFOLIO_DATA;
}
