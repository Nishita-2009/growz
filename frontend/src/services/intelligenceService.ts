export interface CategoryScore {
  category: string;
  score: number | null;
  status: 'excellent' | 'healthy' | 'attention' | 'critical' | 'insufficient_data';
  data_status: 'sufficient' | 'insufficient_data';
  explanation: string;
}

export interface GrowthScore {
  overall_score: number | null;
  data_status: 'sufficient_data' | 'insufficient_data' | 'no_data';
  categories_available: number;
  categories_missing: number;
  confidence: number;
  categories: CategoryScore[];
}

export interface OpportunityItem {
  id: string;
  title: string;
  category: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  problem: string;
  evidence: string;
  reasoning: string;
  recommended_action: string;
  expected_impact: string;
  difficulty: 'easy' | 'moderate' | 'hard';
  confidence: number;
  related_module: string;
}

export interface IntelligenceOverview {
  growth_score: GrowthScore;
  opportunities: OpportunityItem[];
}

import { useAuthStore } from '../stores/useAuthStore';
import { useBusinessProfileStore } from '../stores/useBusinessProfileStore';
import { DEMO_INTELLIGENCE_OVERVIEW, computeGuestIntelligence } from '../data/intelligenceDemoData';

function getServiceHeaders(businessId?: string): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  const authState = useAuthStore.getState();

  if (authState.isDemoMode) {
    headers['X-Business-ID'] = 'demo-business-id';
    return headers;
  }

  if (authState.token) {
    headers['Authorization'] = `Bearer ${authState.token}`;
  }

  const activeId = businessId || authState.userProfile?.organizations?.[0]?.id;
  if (activeId) {
    headers['X-Business-ID'] = activeId;
  }

  return headers;
}

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const intelligenceService = {
  /**
   * Fetches Growth Score and detected business opportunities.
   * Returns consistent demo intelligence immediately in demo mode,
   * derives isolated tailored intelligence for guest sessions,
   * and queries PostgreSQL for authenticated users.
   */
  async getIntelligenceOverview(businessId?: string): Promise<IntelligenceOverview> {
    const authState = useAuthStore.getState();

    // 1. Instant full demo intelligence for demo mode
    if (authState.isDemoMode) {
      return DEMO_INTELLIGENCE_OVERVIEW;
    }

    // 2. Query backend with graceful fallback for guest or cold-starting server
    const headers = getServiceHeaders(businessId);
    const cleanBase = BASE_URL.replace(/\/+$/, '');
    const endpoint = cleanBase.endsWith('/api/v1')
      ? `${cleanBase}/intelligence/overview`
      : `${cleanBase}/api/v1/intelligence/overview`;

    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers,
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data.growth_score && data.growth_score.overall_score !== null) {
          return data;
        }
      }
    } catch (err) {
      console.warn('Backend intelligence service unreachable, using local intelligence engine:', err);
    }

    // Fallback for guest mode or when backend has not yet processed data
    const profile = useBusinessProfileStore.getState().profile;
    return computeGuestIntelligence(profile);
  },
};
