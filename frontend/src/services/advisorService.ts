import { useAuthStore } from '../stores/useAuthStore';
import { useBusinessProfileStore } from '../stores/useBusinessProfileStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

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

export interface AdvisorRequest {
  question: string;
}

export interface AdvisorResponse {
  question: string;
  answer: string;
  key_facts: string[];
  recommended_action: string;
  related_opportunity_id?: string | null;
  confidence: string;
}

export const advisorService = {
  async askAdvisor(question: string, businessId?: string): Promise<AdvisorResponse> {
    const authState = useAuthStore.getState();
    const isDemo = authState.isDemoMode;

    // For real authenticated sessions, attempt the live backend AI endpoint
    if (!isDemo && authState.token) {
      const headers = getServiceHeaders(businessId);
      const cleanBase = API_BASE_URL.replace(/\/+$/, '');
      const endpoint = cleanBase.endsWith('/api/v1')
        ? `${cleanBase}/ai/advisor`
        : `${cleanBase}/api/v1/ai/advisor`;

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({ question }),
        });

        if (response.ok) {
          return await response.json();
        }
      } catch (err) {
        console.warn('Live AI Advisor endpoint unavailable, falling back to simulated advisor engine:', err);
      }
    }

    // High-quality contextual responses for Nish Cafe Demo
    const qLower = question.toLowerCase();

    if (qLower.includes('focus') || qLower.includes('month') || qLower.includes('first') || qLower.includes('act')) {
      return {
        question,
        answer: "For Nish Cafe & Artisan Kitchen this month, your highest-leverage priority is shifting Swiggy & Zomato delivery eaters into direct WhatsApp takeaway customers. You generated ₹1,45,500 in third-party delivery orders last month but incurred ₹32,010 in 22% aggregator commission fees. Recovering even 25% of these direct orders adds over ₹18,000 in monthly net profit.",
        key_facts: [
          "Delivery platform monthly sales: ₹1,45,500",
          "Commission fee loss: ₹32,010 (22% take rate)",
          "WhatsApp direct ordering ROAS: 40.3x",
          "Projected net profit recovery: +₹18,000/month"
        ],
        recommended_action: "Deploy the 'Shift Delivery Orders to WhatsApp Direct' Growth Mission by inserting 10% off QR flyers in all takeaway bags.",
        related_opportunity_id: "opp-shift-direct-delivery",
        confidence: "95% (AI Model Simulation • Demo Mode)"
      };
    }

    if (qLower.includes('slow') || qLower.includes('growth') || qLower.includes('risk') || qLower.includes('stock') || qLower.includes('coffee') || qLower.includes('inventory')) {
      return {
        question,
        answer: "Nish Cafe's primary operational risk is an impending stockout of your hero SKU, Specialty Arabica Coffee Beans. Current inventory is down to 8 bags (just 4 days of safety stock at 4.5 bags/day burn rate). With supplier delivery timelines of 5 days in Hyderabad, a stockout over the upcoming weekend risks losing ~₹45,000 in morning beverage sales.",
        key_facts: [
          "Hero SKU: Arabica Coffee Beans (1kg bags)",
          "Current stock: 8 bags (Reorder safety threshold: 25 bags)",
          "Coffee & beverage contribution: 45% of total sales",
          "Supplier lead time: 5 days from local roaster"
        ],
        recommended_action: "Issue an immediate purchase order for 30 kg Arabica Coffee Beans to secure weekend supply.",
        related_opportunity_id: "opp-prevent-stockout",
        confidence: "96% (AI Model Simulation • Demo Mode)"
      };
    }

    if (qLower.includes('profit') || qLower.includes('margin') || qLower.includes('improve') || qLower.includes('cost') || qLower.includes('expense')) {
      return {
        question,
        answer: "Nish Cafe maintains an enviable 60.0% gross margin and 45.4% net profit margin (₹2,20,000 monthly net profit). To expand margins further, tackle off-peak capacity: foot traffic between 3 PM and 6 PM drops from ₹4,800/hour at lunch to only ₹1,200/hour. A targeted 'High-Tea & Artisan Pastry' combo will monetize idle kitchen staff and tables.",
        key_facts: [
          "Monthly Revenue: ₹4,85,000 (compounding +14.2% MoM)",
          "Net Profit: ₹2,20,000 (45.4% net margin)",
          "Off-peak 3-6 PM hourly sales: ₹1,200 vs ₹4,800 lunch peak",
          "Potential off-peak revenue lift: +₹25,000/week"
        ],
        recommended_action: "Launch a ₹199 'Irani Chai + Osmania Biscuit / Snack' combo targeting HITEC City tech professionals during afternoon tea hours.",
        related_opportunity_id: "opp-afternoon-combo",
        confidence: "93% (AI Model Simulation • Demo Mode)"
      };
    }

    if (qLower.includes('customer') || qLower.includes('retention') || qLower.includes('repeat') || qLower.includes('churn') || qLower.includes('patron')) {
      return {
        question,
        answer: "Your customer base is strong at 1,428 total patrons with an above-average 44.9% repeat customer rate (hospitality industry benchmark is 35%). However, analytics detect that 142 previously active regulars have not visited or ordered in the past 45 days. Re-engaging these warm patrons via automated WhatsApp incentives costs 5x less than acquiring new diners.",
        key_facts: [
          "Total Active Diners: 1,428 patrons",
          "Repeat Customer Rate: 44.9% (+3.5% MoM)",
          "At-Risk Lapsed Regulars: 142 customers",
          "Average Customer Lifetime Value (LTV): ₹4,850"
        ],
        recommended_action: "Broadcast an automated 'We miss you — Free dessert on orders over ₹499' WhatsApp voucher to the 142 lapsed diners.",
        related_opportunity_id: "opp-reengage-lapsed-diners",
        confidence: "94% (AI Model Simulation • Demo Mode)"
      };
    }

    if (qLower.includes('marketing') || qLower.includes('ad') || qLower.includes('instagram') || qLower.includes('roas') || qLower.includes('spend')) {
      return {
        question,
        answer: "Nish Cafe's marketing efficiency is outstanding with an overall ROAS of 5.49x on a modest monthly spend of ₹26,500. Your highest performing organic channel is Google Business Profile (32.5x ROAS), followed by WhatsApp VIP broadcasts (40.3x ROAS). Instagram geo-targeted reels in Jubilee Hills yield great local branding at ₹144 blended CAC.",
        key_facts: [
          "Monthly Marketing Spend: ₹26,500",
          "Marketing Attributed Revenue: ₹1,45,500 (5.49x overall ROAS)",
          "Blended Customer Acquisition Cost: ₹144 per diner",
          "Top ROI Channels: WhatsApp Broadcasts and Google Maps"
        ],
        recommended_action: "Reallocate ₹5,000 from broad Instagram ads into WhatsApp VIP customer loyalty perks and local Google Maps review incentives.",
        related_opportunity_id: "opp-afternoon-combo",
        confidence: "92% (AI Model Simulation • Demo Mode)"
      };
    }

    // Personalized fallback for guest mode businesses
    if (authState.isGuestMode) {
      const profile = useBusinessProfileStore.getState().profile;
      const bizName = profile.businessName || 'Your Business';
      const rev = profile.avgMonthlyRevenue ? `₹${parseFloat(profile.avgMonthlyRevenue).toLocaleString('en-IN')}` : '₹2,50,000';
      const mainOffering = profile.mainOffering || 'Primary Offering';

      return {
        question,
        answer: `Strategic analysis for ${bizName}: Your current business baseline shows monthly revenue of ${rev} with focus on "${mainOffering}". Based on your target goals (${profile.goals.join(', ')}), our intelligence engine suggests standardizing pricing tiers and launching a direct WhatsApp customer retention channel to maximize repeat purchases.`,
        key_facts: [
          `Business Name: ${bizName}`,
          `Industry: ${profile.businessType || 'MSME Enterprise'}`,
          `Primary Revenue Channel: ${profile.primarySalesChannels?.[0] || 'Direct Store'}`,
          `Key Goal: ${profile.goals?.[0] || 'Revenue Expansion'}`
        ],
        recommended_action: `Implement a structured 30-day growth mission focusing on your primary goal: ${profile.goals?.[0] || 'Accelerate Sales'}.`,
        related_opportunity_id: "guest-opp-1",
        confidence: "90% (AI Model Simulation • Guest Workspace)"
      };
    }

    // Default general overview for Nish Cafe
    return {
      question,
      answer: "Nish Cafe & Artisan Kitchen is performing solidly in Hyderabad's competitive cafe market with ₹4,85,000 monthly revenue (+14.2% MoM growth), 60.0% gross profit margin, and ₹2,20,000 net profit. Your growth score is 88/100 (Excellent). Immediate upside lies in shifting delivery orders to WhatsApp direct and securing hero Arabica coffee stock.",
      key_facts: [
        "Monthly Revenue: ₹4,85,000 (+14.2% MoM)",
        "Net Operating Profit: ₹2,20,000 (45.4% margin)",
        "Repeat Customer Rate: 44.9% across 1,428 diners",
        "Overall Growth Score: 88/100 (Excellent rating)"
      ],
      recommended_action: "Review your active Growth Missions in the Growth Missions tab to track weekly progress.",
      related_opportunity_id: "opp-shift-direct-delivery",
      confidence: "94% (AI Model Simulation • Demo Mode)"
    };
  }
};
