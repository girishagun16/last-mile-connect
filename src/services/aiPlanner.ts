import { AIDeliveryPlanResult, AppLanguage } from '../types';

export async function requestAIDeliveryPlan(
  userPrompt: string,
  originDistrict?: string,
  destinationDistrict?: string,
  language: AppLanguage = 'en'
): Promise<{ plan: AIDeliveryPlanResult; isEstimate: boolean; provider: string }> {
  try {
    const response = await fetch('/api/gemini/plan-delivery', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userPrompt,
        originDistrict,
        destinationDistrict,
        language
      })
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.warn('Network request to AI Planner failed, using local offline intelligence:', err);
    // Offline local intelligence heuristic fallback
    const isPerishable = /mango|fruit|grape|onion|vegetable|milk|dairy|chilled/i.test(userPrompt);
    const isHeavy = /tractor|heavy|ton|trolley|bulk|sugarcane|grain/i.test(userPrompt);

    return {
      plan: {
        suggestedOption: isPerishable
          ? 'Express Cold-Chain & Ventilated Bolero MaxiTruck Dispatch'
          : isHeavy
          ? 'Direct Agricultural Bulk Carrier (Tractor Trolley)'
          : 'Consolidated Tata Ace (Chhota Hathi) Direct Farm-to-Market',
        vehicleRecommended: isHeavy ? 'TRACTOR_TROLLEY' : isPerishable ? 'BOLERO_MAXITRUCK' : 'TATA_ACE_PICKUP',
        estimatedCostRange: isHeavy ? '₹2,800 - ₹3,600' : isPerishable ? '₹2,200 - ₹2,900' : '₹1,400 - ₹1,950',
        approximateDeliveryTimeHours: '2.5 - 4 hours (rural roads)',
        suggestedPickupPoint: `${originDistrict || 'Local'} APMC Mandi / Gram Panchayat Hub`,
        suggestedRoute: `Direct NH65 / State Highway corridor to ${destinationDistrict || 'City Market'}`,
        bestDepartureTime: '05:30 AM (Early morning to avoid heat and produce spoilage)',
        importantConsiderations: [
          'Stack crates maximum 4 tiers high to prevent bottom load bruising.',
          'Secure rainproof & ventilated tarpaulin with heavy-duty ropes.',
          'Verify the 4-digit recipient verification OTP with receiver upon arrival.',
          'Keep transporter helpline number handy for ghat road updates.'
        ],
        confidenceScore: 92
      },
      isEstimate: true,
      provider: 'Local-Offline-Planner'
    };
  }
}
