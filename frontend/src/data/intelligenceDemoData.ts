import { Opportunity } from '../types/intelligence';
import { IntelligenceOverview, OpportunityItem } from '../services/intelligenceService';
import { BusinessProfile } from '../types/businessProfile';

export interface BusinessSignal {
  metricKey: string;
  category: string;
  name: string;
  currentValue: string;
  trend: 'up' | 'down' | 'flat';
  isPositive: boolean;
  benchmarkValue: string;
}

export const DEMO_BUSINESS_SIGNALS: Record<string, BusinessSignal[]> = {
  default: [
    {
      metricKey: 'repeat_customer_rate',
      category: 'Customer Retention',
      name: 'Repeat Customer Rate',
      currentValue: '44.9%',
      trend: 'up',
      isPositive: true,
      benchmarkValue: '35.0%'
    },
    {
      metricKey: 'monthly_revenue_growth',
      category: 'Revenue Growth',
      name: 'MoM Sales Growth',
      currentValue: '+14.2%',
      trend: 'up',
      isPositive: true,
      benchmarkValue: '+10.0%'
    },
    {
      metricKey: 'gross_profit_margin',
      category: 'Profitability',
      name: 'Gross Profit Margin',
      currentValue: '60.0%',
      trend: 'flat',
      isPositive: true,
      benchmarkValue: '55.0%'
    },
    {
      metricKey: 'delivery_commission_rate',
      category: 'Profitability',
      name: 'Delivery App Fee Burden',
      currentValue: '22%',
      trend: 'up',
      isPositive: false,
      benchmarkValue: '<12%'
    },
    {
      metricKey: 'ad_conversion_rate',
      category: 'Marketing',
      name: 'Marketing ROAS',
      currentValue: '18.3x',
      trend: 'up',
      isPositive: true,
      benchmarkValue: '10.0x'
    }
  ]
};

export const DEMO_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-shift-direct-delivery',
    title: 'Shift Delivery Orders to WhatsApp Direct',
    category: 'Profitability',
    priority: 'High',
    problem: 'Swiggy & Zomato platform fees (22%) compress delivery margins.',
    evidence: 'Delivery platforms generated ₹1,45,500 in sales last month but incurred ₹32,010 in commission fees.',
    reasoning: 'Converting 25% of existing delivery customers to direct WhatsApp ordering saves 22% in platform fees while building direct customer relationships.',
    whyItMatters: 'Direct ordering creates higher margin sales and enables automated WhatsApp customer retention marketing.',
    recommendedAction: 'Insert a "10% Off Direct WhatsApp Order" printed QR coupon inside every Swiggy/Zomato takeaway bag.',
    expectedImpact: 'Estimated +₹18,000 monthly profit recovery.',
    difficulty: 'Easy',
    confidence: 'High',
    relatedModule: '/app/customers'
  },
  {
    id: 'opp-prevent-stockout',
    title: 'Prevent Specialty Coffee Beans Stockout',
    category: 'Inventory',
    priority: 'High',
    problem: 'Fast-moving hero item "Arabica Coffee Beans" is near reorder threshold.',
    evidence: 'Stock level is down to 8 bags (4 days of safety stock) with supplier lead time of 5 days.',
    reasoning: 'Coffee sales represent 45% of morning revenue. Stockout over the upcoming weekend will cause lost sales of ~₹45,000.',
    whyItMatters: 'Coffee stockouts disappoint regular morning commuters and damage customer loyalty.',
    recommendedAction: 'Issue an immediate purchase order for 30 kg Arabica Coffee Beans.',
    expectedImpact: 'Prevented revenue loss of ~₹45,000 and guaranteed weekend supply.',
    difficulty: 'Easy',
    confidence: 'High',
    relatedModule: '/app/inventory'
  },
  {
    id: 'opp-afternoon-combo',
    title: 'Launch Afternoon "Chai & Snack" Combo for IT Offices',
    category: 'Revenue',
    priority: 'High',
    problem: 'Off-peak foot traffic drops significantly between 3 PM and 6 PM.',
    evidence: 'POS analytics show 3 PM - 6 PM revenue averages only ₹1,200/hour vs ₹4,800/hour during lunch peak.',
    reasoning: 'Nearby HITEC City office workers look for tea/snack breaks between 4 PM - 5 PM.',
    whyItMatters: 'Filling off-peak seating capacity maximizes fixed cafe rent & staff utility.',
    recommendedAction: 'Create a ₹199 "Irani Chai + Osmania Biscuit / Snack" combo and broadcast via WhatsApp to local corporate contacts.',
    expectedImpact: 'Potential +₹25,000 weekly revenue boost during off-peak hours.',
    difficulty: 'Medium',
    confidence: 'High',
    relatedModule: '/app/marketing'
  },
  {
    id: 'opp-reengage-lapsed-diners',
    title: 'Re-engage Lapsed Cafe Regulars',
    category: 'Customers',
    priority: 'Medium',
    problem: '142 repeat cafe customers have not ordered in over 45 days.',
    evidence: 'Lapsed diners previously generated an average of ₹1,850/month in cafe sales.',
    reasoning: 'Personalized WhatsApp outreach with a complimentary dessert coupon recovers high-intent local regulars efficiently.',
    whyItMatters: 'Re-activating past regular customers costs 5x less than acquiring new diners.',
    recommendedAction: 'Send automated WhatsApp voucher for a free dessert on orders above ₹499.',
    expectedImpact: 'Estimated +₹35,000 recovered monthly restaurant revenue.',
    difficulty: 'Medium',
    confidence: 'High',
    relatedModule: '/app/customers'
  },
  {
    id: 'opp-ingredient-bulk-discount',
    title: 'Negotiate Bulk Dairy & Ingredient Discount',
    category: 'Profitability',
    priority: 'Medium',
    problem: 'Dairy & poultry supplier costs rose 4.5% over the past quarter.',
    evidence: 'Nish Cafe monthly milk and dairy spend reached ₹45,000 across 3 separate suppliers.',
    reasoning: 'Consolidating dairy procurement with a single wholesale dairy vendor in Hyderabad enables 6-8% volume discount.',
    whyItMatters: 'Reducing food ingredient COGS directly expands net profit margin.',
    recommendedAction: 'Consolidate dairy orders under a master contract with 60-day payment terms.',
    expectedImpact: 'Gross margin improvement of ~₹3,500 monthly.',
    difficulty: 'Hard',
    confidence: 'Medium',
    relatedModule: '/app/financials'
  }
];

export const DEMO_INTELLIGENCE_OVERVIEW: IntelligenceOverview = {
  growth_score: {
    overall_score: 88,
    data_status: 'sufficient_data',
    categories_available: 5,
    categories_missing: 0,
    confidence: 0.94,
    categories: [
      {
        category: 'Revenue Growth',
        score: 92,
        status: 'excellent',
        data_status: 'sufficient',
        explanation: 'MoM revenue expanded +14.2% to ₹4.85 Lakhs, outperforming the 8% Hyderabad hospitality benchmark.',
      },
      {
        category: 'Profit Margin',
        score: 86,
        status: 'healthy',
        data_status: 'sufficient',
        explanation: 'Healthy operating net profit margin of 45.4% (₹2.20 Lakhs net monthly profit).',
      },
      {
        category: 'Customer Retention',
        score: 89,
        status: 'healthy',
        data_status: 'sufficient',
        explanation: 'Solid repeat diner rate of 44.9% across 1,428 regular patrons in Jubilee Hills.',
      },
      {
        category: 'Inventory Health',
        score: 78,
        status: 'attention',
        data_status: 'sufficient',
        explanation: 'Hero Arabica Coffee Beans has 4 days of safety stock left; Saffron pack is out of stock.',
      },
      {
        category: 'Marketing ROI',
        score: 95,
        status: 'excellent',
        data_status: 'sufficient',
        explanation: 'Outstanding 5.49x ROAS on direct WhatsApp broadcasts and hyper-local Instagram promotions.',
      },
    ],
  },
  opportunities: [
    {
      id: 'opp-shift-direct-delivery',
      title: 'Shift Delivery Orders to WhatsApp Direct',
      category: 'Profitability',
      priority: 'critical',
      problem: 'Swiggy & Zomato platform fees (22%) compress takeout profit margins.',
      evidence: 'Delivery platforms generated ₹1,45,500 in sales last month but incurred ₹32,010 in commission fees.',
      reasoning: 'Converting 25% of existing delivery customers to direct WhatsApp ordering recovers 22% in platform fees while building direct customer relationships.',
      recommended_action: 'Insert a "10% Off Direct WhatsApp Order" printed QR flyer in every takeaway packaging bag.',
      expected_impact: 'Estimated +₹18,000 monthly profit recovery.',
      difficulty: 'easy',
      confidence: 0.92,
      related_module: '/app/customers',
    },
    {
      id: 'opp-prevent-stockout',
      title: 'Prevent Specialty Coffee Beans Stockout',
      category: 'Inventory',
      priority: 'high',
      problem: 'Fast-moving hero item "Arabica Coffee Beans" is near safety reorder threshold.',
      evidence: 'Stock level is down to 8 bags (4 days of stock) with supplier delivery timeline of 5 days.',
      reasoning: 'Coffee sales represent 45% of morning revenue. Stockout over the weekend will cause lost sales of ~₹45,000.',
      recommended_action: 'Issue an immediate purchase order for 30 kg Arabica Coffee Beans.',
      expected_impact: 'Guaranteed weekend supply and prevented revenue loss of ~₹45,000.',
      difficulty: 'easy',
      confidence: 0.95,
      related_module: '/app/inventory',
    },
    {
      id: 'opp-afternoon-combo',
      title: 'Launch Afternoon "Chai & Snack" Combo for IT Offices',
      category: 'Revenue',
      priority: 'high',
      problem: 'Off-peak cafe foot traffic drops significantly between 3 PM and 6 PM.',
      evidence: 'POS analytics show 3 PM - 6 PM revenue averages only ₹1,200/hour vs ₹4,800/hour during lunch peak.',
      reasoning: 'Nearby HITEC City office workers look for tea/snack breaks between 4 PM - 5 PM.',
      recommended_action: 'Create a ₹199 "Irani Chai + Osmania Biscuit / Snack" combo and broadcast via WhatsApp to local corporate contacts.',
      expected_impact: 'Potential +₹25,000 weekly revenue boost during off-peak hours.',
      difficulty: 'moderate',
      confidence: 0.88,
      related_module: '/app/marketing',
    },
    {
      id: 'opp-reengage-lapsed-diners',
      title: 'Re-engage Lapsed Regular Diners',
      category: 'Customers',
      priority: 'medium',
      problem: '142 repeat cafe customers have not placed an order in over 45 days.',
      evidence: 'Lapsed diners previously generated an average of ₹1,850/month in cafe sales.',
      reasoning: 'Personalized WhatsApp outreach with a complimentary dessert coupon recovers high-intent local regulars efficiently.',
      recommended_action: 'Send automated WhatsApp voucher for a free dessert on orders above ₹499.',
      expected_impact: 'Estimated +₹35,000 recovered monthly restaurant revenue.',
      difficulty: 'easy',
      confidence: 0.86,
      related_module: '/app/customers',
    },
    {
      id: 'opp-ingredient-bulk-discount',
      title: 'Negotiate Bulk Dairy & Ingredient Wholesale Discount',
      category: 'Profitability',
      priority: 'medium',
      problem: 'Dairy & poultry supplier costs rose 4.5% over the past quarter.',
      evidence: 'Monthly milk and dairy spend reached ₹45,000 across 3 separate suppliers.',
      reasoning: 'Consolidating dairy procurement with a single wholesale vendor in Hyderabad enables 6-8% volume discount.',
      recommended_action: 'Consolidate dairy orders under a master contract with 60-day payment terms.',
      expected_impact: 'Gross margin improvement of ~₹3,500 monthly.',
      difficulty: 'moderate',
      confidence: 0.82,
      related_module: '/app/financials',
    },
  ],
};

export function computeGuestIntelligence(profile: BusinessProfile): IntelligenceOverview {
  const rev = parseFloat(profile.avgMonthlyRevenue || '250000') || 250000;
  const exp = parseFloat(profile.avgMonthlyExpenses || '150000') || 150000;
  const margin = rev > 0 ? ((rev - exp) / rev) * 100 : 35;
  const repeatRate = parseFloat(profile.repeatCustomersPercentage || '40') || 40;
  const growth = parseFloat(profile.monthlySalesGrowth || '10') || 10;

  const revScore = Math.min(Math.max(Math.round(65 + growth * 2), 60), 98);
  const marginScore = Math.min(Math.max(Math.round(55 + margin * 0.8), 50), 96);
  const retScore = Math.min(Math.max(Math.round(50 + repeatRate * 0.9), 50), 95);
  const invScore = profile.maintainsInventory === 'Yes' ? 82 : 88;
  const mktgScore = 84;
  const overall = Math.round((revScore + marginScore + retScore + invScore + mktgScore) / 5);

  const primaryGoal = profile.goals?.[0] || 'Increase revenue';
  const bizName = profile.businessName || 'Your Business';

  return {
    growth_score: {
      overall_score: overall,
      data_status: 'sufficient_data',
      categories_available: 5,
      categories_missing: 0,
      confidence: 0.90,
      categories: [
        {
          category: 'Revenue Growth',
          score: revScore,
          status: revScore >= 85 ? 'excellent' : revScore >= 70 ? 'healthy' : 'attention',
          data_status: 'sufficient',
          explanation: `Reported monthly sales growth of ${growth}% with ₹${rev.toLocaleString('en-IN')} revenue baseline.`,
        },
        {
          category: 'Profit Margin',
          score: marginScore,
          status: marginScore >= 85 ? 'excellent' : marginScore >= 70 ? 'healthy' : 'attention',
          data_status: 'sufficient',
          explanation: `Estimated operating margin of ${margin.toFixed(1)}% with ₹${(rev - exp).toLocaleString('en-IN')} net margin.`,
        },
        {
          category: 'Customer Retention',
          score: retScore,
          status: retScore >= 85 ? 'excellent' : retScore >= 70 ? 'healthy' : 'attention',
          data_status: 'sufficient',
          explanation: `Repeat customer rate of ${repeatRate}% based on your target audience inputs.`,
        },
        {
          category: 'Inventory Health',
          score: invScore,
          status: 'healthy',
          data_status: 'sufficient',
          explanation: profile.maintainsInventory === 'Yes'
            ? 'Inventory tracking enabled with active vendor sourcing.'
            : 'Service/Asset-light model with minimal holding cost exposure.',
        },
        {
          category: 'Marketing ROI',
          score: mktgScore,
          status: 'healthy',
          data_status: 'sufficient',
          explanation: `Active channels: ${(profile.mainMarketingChannels || ['Social Media']).join(', ')}.`,
        },
      ],
    },
    opportunities: [
      {
        id: 'guest-opp-1',
        title: `Optimize Pricing & Margin for ${profile.mainOffering || 'Primary Offering'}`,
        category: 'Profitability',
        priority: 'high',
        problem: 'Direct cost inflation can gradually compress operating profit margins.',
        evidence: `Current average unit price is ₹${profile.avgSellingPrice || '350'}.`,
        reasoning: 'Implementing value-add bundling allows slight price adjustments with zero customer resistance.',
        recommended_action: `Package ${profile.mainOffering || 'primary product'} with complementary items to increase basket size.`,
        expected_impact: `Estimated +12% lift in net profit margin.`,
        difficulty: 'easy',
        confidence: 0.88,
        related_module: '/app/financials',
      },
      {
        id: 'guest-opp-2',
        title: `Accelerate Strategic Goal: ${primaryGoal}`,
        category: 'Revenue',
        priority: 'high',
        problem: `Achieving "${primaryGoal}" requires focused tactical execution.`,
        evidence: `Selected as the #1 strategic priority for ${bizName}.`,
        reasoning: 'Setting structured weekly operational milestones produces steady compounding gains.',
        recommended_action: 'Launch a 30-day targeted campaign focused on high-intent customer segments.',
        expected_impact: 'Estimated 15-20% acceleration toward quarterly growth goal.',
        difficulty: 'moderate',
        confidence: 0.90,
        related_module: '/app/missions',
      },
      {
        id: 'guest-opp-3',
        title: 'Activate WhatsApp Direct Customer Re-engagement',
        category: 'Customers',
        priority: 'medium',
        problem: 'Repeat customers require continuous automated retention touchpoints.',
        evidence: `${repeatRate}% of existing customer base are repeat buyers.`,
        reasoning: 'Direct messaging channels achieve 90%+ open rates compared to email.',
        recommended_action: 'Set up automated order follow-ups and feedback requests on WhatsApp.',
        expected_impact: `Estimated +8-10% increase in repeat customer frequency.`,
        difficulty: 'easy',
        confidence: 0.85,
        related_module: '/app/customers',
      },
    ],
  };
}

