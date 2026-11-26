export interface FinancialMetrics {
  total_revenue: number;
  total_expenses: number;
  net_profit: number;
  profit_margin: number | null;
  revenue_growth: number | null;
  expense_growth: number | null;
  average_order_value: number;
}

export interface CustomerMetrics {
  total_customers: number;
  new_customers: number;
  repeat_customers: number;
  repeat_customer_rate: number | null;
  average_revenue_per_customer: number | null;
  customer_growth_rate: number | null;
}

export interface TopProductItem {
  product_id: string | null;
  name: string;
  units_sold: number;
  revenue: number;
}

export interface PeriodSalesItem {
  period: string;
  orders_count: number;
  revenue: number;
}

export interface SalesMetrics {
  total_orders: number;
  total_units_sold: number;
  average_order_value: number;
  top_products: TopProductItem[];
  sales_by_period: PeriodSalesItem[];
}

export interface InventoryMetrics {
  total_products: number;
  total_stock: number;
  low_stock_count: number;
  out_of_stock_count: number;
  total_inventory_value: number;
  turnover_rate: number | null;
}

export interface MarketingMetrics {
  total_spend: number;
  total_leads: number;
  total_conversions: number;
  conversion_rate: number | null;
  marketing_attributed_revenue: number;
  roas: number | null;
}

export interface BusinessAnalytics {
  business_id: string;
  generated_at: string;
  data_status: 'sufficient_data' | 'insufficient_data' | 'no_data';
  financials: FinancialMetrics;
  customers: CustomerMetrics;
  sales: SalesMetrics;
  inventory: InventoryMetrics;
  marketing: MarketingMetrics;
}


import { useAuthStore } from '../stores/useAuthStore';
import { useBusinessProfileStore } from '../stores/useBusinessProfileStore';
import { DEMO_BUSINESS_ANALYTICS, computeGuestAnalytics } from '../data/analyticsDemoData';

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

export const analyticsService = {
  /**
   * Fetches deterministic business analytics.
   * Returns consistent demo data immediately in demo mode,
   * derives isolated baseline analytics for guest sessions,
   * and queries PostgreSQL for authenticated users.
   */
  async getBusinessAnalytics(businessId?: string): Promise<BusinessAnalytics> {
    const authState = useAuthStore.getState();

    // 1. Instant full demo dataset for demo mode
    if (authState.isDemoMode) {
      return DEMO_BUSINESS_ANALYTICS;
    }

    // 2. For guest mode or if offline, attempt backend with graceful deterministic fallback
    const headers = getServiceHeaders(businessId);
    const cleanBase = BASE_URL.replace(/\/+$/, '');
    const endpoint = cleanBase.endsWith('/api/v1')
      ? `${cleanBase}/analytics/overview`
      : `${cleanBase}/api/v1/analytics/overview`;

    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers,
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data.data_status !== 'no_data') {
          return data;
        }
      }
    } catch (err) {
      console.warn('Backend analytics service unreachable, falling back to local business analytics engine:', err);
    }

    // Fallback for guest mode or new businesses without backend data imports
    const profile = useBusinessProfileStore.getState().profile;
    return computeGuestAnalytics(profile);
  },
};
