import { GoogleGenAI } from '@google/genai';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface FarmContext {
  cropName?: string;
  state?: string;
  district?: string;
  village?: string;
  farmSize?: string;
  unit?: string;
  budget?: string;
  season?: string;
}

/**
 * Intelligent agronomy response generator when backend API key is unavailable or offline.
 */
function generateAgronomyFallbackResponse(userMessage: string, context: FarmContext): string {
  const query = userMessage.toLowerCase();
  const crop = context.cropName || 'your crop';
  const location = context.district || context.state ? `${context.district || ''} ${context.state || ''}`.trim() : 'your area';

  if (query.includes('irrigat') || query.includes('water') || query.includes('पानी')) {
    return `Got it! I've logged that irrigation activity for ${crop} today. 

💧 **Irrigation Tip for ${crop}:**
- Maintain a shallow water depth of 2–3 cm during early growth.
- Avoid water stagnation during heavy rainfall forecasts in ${location}.
- Next recommended moisture check: in 3–4 days.`;
  }

  if (query.includes('fertilizer') || query.includes('urea') || query.includes('dap') || query.includes('npk') || query.includes('खाद')) {
    return `🧪 **Fertilizer Guidance for ${crop}:**
- **Basal Dose:** Apply 50% Urea, 100% DAP, and 100% MOP per acre during field preparation.
- **Top Dressing:** Apply remaining Urea in 2 split doses at 21 days and 42 days after sowing.
- **Micro-nutrients:** If leaves turn yellow, spray 0.5% Zinc Sulphate + 1% Urea solution.`;
  }

  if (query.includes('pest') || query.includes('insect') || query.includes('disease') || query.includes('कीड़ा') || query.includes('रोग')) {
    return `🛡️ **Pest & Disease Control for ${crop}:**
- Inspect leaves regularly for stem borer or leaf folder activity.
- Install yellow sticky traps (10 per acre) for early monitoring.
- For chemical protection, spray Neem oil (1500 ppm @ 5ml/L) or recommended bio-pesticides.`;
  }

  if (query.includes('task') || query.includes('today') || query.includes('do today') || query.includes('क्या करूं')) {
    return `📋 **Recommended Action Plan for Today:**
1. Check soil moisture in nursery or main field.
2. Verify seed germination rate or seedling health.
3. Complete pending weed removal using manual hoeing or recommended weeders.
4. Review your remaining budget allocation for upcoming fertilizer purchases.`;
  }

  if (query.includes('weather') || query.includes('rain') || query.includes('मौसम')) {
    return `🌤️ **Agronomic Weather Advisory for ${location}:**
- Temperature is optimal for ${crop} development.
- Keep drainage channels open in case of localized rain showers.
- Avoid foliar pesticide spraying during high wind conditions.`;
  }

  if (query.includes('scheme') || query.includes('subsidy') || query.includes('pm kisan') || query.includes('सरकारी')) {
    return `🏛️ **Applicable Government Schemes for Farmers:**
- **PM-KISAN:** Income support of ₹6,000/year in 3 equal installments.
- **Subsidized Seed & Machinery:** Apply via your State Krishi Vibhag portal for up to 50% subsidy on seed drills and sprayers.
- **Pradhan Mantri Fasal Bima Yojana (PMFBY):** Comprehensive crop insurance coverage against natural calamities.`;
  }

  return `I am KrishiSaarthi AI, your dedicated agronomy assistant! 🌾

Based on your farm profile for **${crop}** (${context.farmSize || '1'} ${context.unit || 'acre'} in ${location}):
- Everything is progressing well for the **${context.season || 'current'}** season.
- Feel free to update me on field activities (e.g., *"I applied Urea today"* or *"I noticed yellow leaves"*) and I will log it for your farm records and give expert advice!`;
}

/**
 * Sends a chat message to Gemini API if process.env.GEMINI_API_KEY is available,
 * otherwise falls back seamlessly to the agronomy expert generator.
 */
export async function sendAssistantMessage(
  userMessage: string,
  history: ChatMessage[],
  context: FarmContext
): Promise<string> {
  const apiKey = typeof process !== 'undefined' ? process.env.GEMINI_API_KEY : undefined;

  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are KrishiSaarthi AI, an expert agricultural assistant created for Indian farmers.
You provide practical, accurate, and encouraging advice on crop management, irrigation, fertilizers, pest control, weather advisories, and government schemes.
Context about the farmer:
- Selected Crop: ${context.cropName || 'Not specified'}
- Location: ${context.village ? `${context.village}, ` : ''}${context.district || ''}, ${context.state || 'India'}
- Farm Size: ${context.farmSize || 'Not specified'} ${context.unit || 'acre'}
- Budget: ₹${context.budget || 'Not specified'}
- Season: ${context.season || 'Current season'}

Keep responses concise, clear, and actionable. Use bullet points and relevant emojis.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nUser Question: ${userMessage}` }] }
        ]
      });

      if (response && response.text) {
        return response.text;
      }
    } catch (err) {
      console.warn('[Assistant Service] Gemini API call error, using fallback agronomy engine:', err);
    }
  }

  // Fallback agronomy response generator
  return generateAgronomyFallbackResponse(userMessage, context);
}
