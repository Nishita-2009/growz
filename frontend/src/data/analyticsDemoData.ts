import { BusinessAnalytics } from '../services/analyticsService';
import { BusinessProfile } from '../types/businessProfile';

export const DEMO_BUSINESS_ANALYTICS: BusinessAnalytics = {
  business_id: 'demo-nish-cafe-001',
  generated_at: new Date().toISOString(),
  data_status: 'sufficient_data',
  financials: {
    total_revenue: 485000,
    total_expenses: 265000,
    net_profit: 220000,
    profit_margin: 45.4,
    revenue_growth: 14.2,
    expense_growth: 6.1,
    average_order_value: 420,
  },
  customers: {
    total_customers: 1428,
    new_customers: 184,
    repeat_customers: 642,
    repeat_customer_rate: 44.9,
    average_revenue_per_customer: 4850,
    customer_growth_rate: 12.4,
  },
  sales: {
    total_orders: 1155,
    total_units_sold: 2750,
    average_order_value: 420,
    top_products: [
      { product_id: 'prod-1', name: 'Arabica Specialty Pour-over & Espresso', units_sold: 480, revenue: 144000 },
      { product_id: 'prod-2', name: 'Hyderabadi Dum Biryani Executive Box', units_sold: 310, revenue: 108500 },
      { product_id: 'prod-3', name: 'Artisan Sourdough Sandwiches', units_sold: 260, revenue: 72800 },
      { product_id: 'prod-4', name: 'Belgian Dark Chocolate Croissant', units_sold: 340, revenue: 61200 },
      { product_id: 'prod-5', name: 'Cold Brew & Signature Tonics', units_sold: 290, revenue: 58000 },
      { product_id: 'prod-6', name: 'Breakfast & Evening Savory Snacks', units_sold: 380, revenue: 40500 },
    ],
    sales_by_period: [
      { period: 'Oct 2025', orders_count: 810, revenue: 340000 },
      { period: 'Nov 2025', orders_count: 870, revenue: 365000 },
      { period: 'Dec 2025', orders_count: 980, revenue: 410000 },
      { period: 'Jan 2026', orders_count: 930, revenue: 390000 },
      { period: 'Feb 2026', orders_count: 940, revenue: 395000 },
      { period: 'Mar 2026', orders_count: 1000, revenue: 420000 },
      { period: 'Apr 2026', orders_count: 1040, revenue: 435000 },
      { period: 'May 2026', orders_count: 1050, revenue: 440000 },
      { period: 'Jun 2026', orders_count: 1080, revenue: 455000 },
      { period: 'Jul 2026', orders_count: 1095, revenue: 460000 },
      { period: 'Aug 2026', orders_count: 1120, revenue: 472000 },
      { period: 'Sep 2026', orders_count: 1155, revenue: 485000 },
    ],
  },
  inventory: {
    total_products: 48,
    total_stock: 1420,
    low_stock_count: 3,
    out_of_stock_count: 1,
    total_inventory_value: 384500,
    turnover_rate: 6.8,
  },
  marketing: {
    total_spend: 26500,
    total_leads: 482,
    total_conversions: 184,
    conversion_rate: 38.2,
    marketing_attributed_revenue: 145500,
    roas: 5.49,
  },
};

/**
 * Derives realistic deterministic business analytics for guest users based on their onboarding profile inputs.
 */
export function computeGuestAnalytics(profile: BusinessProfile): BusinessAnalytics {
  const rev = parseFloat(profile.avgMonthlyRevenue || '250000') || 250000;
  const exp = parseFloat(profile.avgMonthlyExpenses || '150000') || 150000;
  const profit = rev - exp;
  const profitMargin = rev > 0 ? parseFloat(((profit / rev) * 100).toFixed(1)) : 0;
  const aov = parseFloat(profile.avgOrderValue || '350') || 350;
  const orders = aov > 0 ? Math.round(rev / aov) : 300;
  const custCount = parseInt(profile.activeCustomersCount || '450', 10) || 450;
  const repeatPct = parseFloat(profile.repeatCustomersPercentage || '35') || 35;
  const repeatCount = Math.round(custCount * (repeatPct / 100));
  const newCount = parseInt(profile.newCustomersPerMonth || '50', 10) || 50;
  const mktgSpend = parseFloat(profile.monthlyMarketingSpend || '15000') || 15000;
  const growth = parseFloat(profile.monthlySalesGrowth || '8.5') || 8.5;

  return {
    business_id: 'guest-business',
    generated_at: new Date().toISOString(),
    data_status: 'sufficient_data',
    financials: {
      total_revenue: rev,
      total_expenses: exp,
      net_profit: profit,
      profit_margin: profitMargin,
      revenue_growth: growth,
      expense_growth: parseFloat((growth * 0.45).toFixed(1)),
      average_order_value: aov,
    },
    customers: {
      total_customers: custCount,
      new_customers: newCount,
      repeat_customers: repeatCount,
      repeat_customer_rate: repeatPct,
      average_revenue_per_customer: custCount > 0 ? Math.round(rev / custCount) : aov,
      customer_growth_rate: growth,
    },
    sales: {
      total_orders: orders,
      total_units_sold: Math.round(orders * 1.8),
      average_order_value: aov,
      top_products: [
        { product_id: 'p-1', name: profile.mainOffering || 'Core Primary Offering', units_sold: Math.round(orders * 0.45), revenue: Math.round(rev * 0.45) },
        { product_id: 'p-2', name: 'Secondary Product Line', units_sold: Math.round(orders * 0.3), revenue: Math.round(rev * 0.3) },
        { product_id: 'p-3', name: 'Add-on & Seasonal Items', units_sold: Math.round(orders * 0.25), revenue: Math.round(rev * 0.25) },
      ],
      sales_by_period: [
        { period: 'Month -5', orders_count: Math.round(orders * 0.82), revenue: Math.round(rev * 0.82) },
        { period: 'Month -4', orders_count: Math.round(orders * 0.86), revenue: Math.round(rev * 0.86) },
        { period: 'Month -3', orders_count: Math.round(orders * 0.90), revenue: Math.round(rev * 0.90) },
        { period: 'Month -2', orders_count: Math.round(orders * 0.94), revenue: Math.round(rev * 0.94) },
        { period: 'Month -1', orders_count: Math.round(orders * 0.97), revenue: Math.round(rev * 0.97) },
        { period: 'Current Month', orders_count: orders, revenue: rev },
      ],
    },
    inventory: {
      total_products: parseInt(profile.offeringCount || '25', 10) || 25,
      total_stock: Math.round(orders * 1.2),
      low_stock_count: profile.maintainsInventory === 'Yes' ? 2 : 0,
      out_of_stock_count: 0,
      total_inventory_value: Math.round(rev * 0.6),
      turnover_rate: 5.2,
    },
    marketing: {
      total_spend: mktgSpend,
      total_leads: Math.round(newCount * 2.8),
      total_conversions: newCount,
      conversion_rate: 35.7,
      marketing_attributed_revenue: Math.round(rev * 0.32),
      roas: mktgSpend > 0 ? parseFloat(((rev * 0.32) / mktgSpend).toFixed(2)) : 4.2,
    },
  };
}
