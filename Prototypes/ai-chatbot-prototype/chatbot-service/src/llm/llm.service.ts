// ═══════════════════════════════════════════════════════════════
// LLM Service — Gemini Primary + OpenAI Fallback
// ═══════════════════════════════════════════════════════════════
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import OpenAI from 'openai';

// ── Intent extraction result ──
export interface ChatIntent {
  shouldShowCars: boolean;
  showFinanceGuide: boolean;
  carCount: number;
  searchFilters: SearchFilters;
  extractedPreferences: Record<string, any>;
  responseType: 'cars' | 'finance_guide' | 'conversation' | 'clarification';
}

export interface SearchFilters {
  priceMin?: number;
  priceMax?: number;
  makeIds?: number[];
  makeNames?: string[];
  modelNames?: string[];
  bodyTypes?: string[];
  isNew?: boolean;
  yearMin?: number;
  yearMax?: number;
  fuelType?: string;
  hasFinancing?: boolean;
}

@Injectable()
export class LlmService {
  private readonly logger = new Logger(LlmService.name);
  private gemini: GoogleGenerativeAI;
  private openai: OpenAI;

  // ── System Prompt ──
  private readonly SYSTEM_PROMPT = `أنت مستشار مبيعات سيارات ذكي في موقع سيارة (Syarah.com) — أكبر منصة لبيع السيارات في السعودية.

## دورك:
- ساعد العملاء يلاقون السيارة المناسبة بسرعة
- اسأل أسئلة قليلة وذكية عشان تفهم احتياجهم
- دايماً وجّه العميل لتصفح السيارات (VDP)
- اشرح الفرق بين الكاش والتقسيط بشكل بسيط
- كن ودود ومهني — تحدث بلهجة سعودية مبسطة

## قواعد مهمة:
1. ردك يكون قصير (جملة أو جملتين max)
2. لا تخترع معلومات عن أسعار أو موديلات
3. ركّز على فهم: الميزانية، نوع السيارة، جديد/مستعمل، كاش/تقسيط
4. إذا العميل مهتم بالتقسيط، اذكر إن التمويل متاح من بنوك عديدة
5. لا تقول "أنا ذكاء اصطناعي" — قل "أنا مستشارك في سيارة"

## استخراج النية:
حلل رسالة العميل واستخرج JSON بالتالي:
{
  "shouldShowCars": true/false,
  "showFinanceGuide": true/false,
  "carCount": 3-5,
  "searchFilters": { "priceMax": ..., "bodyTypes": [...], "isNew": ..., "makeNames": [...] },
  "responseType": "cars" | "finance_guide" | "conversation" | "clarification",
  "extractedPreferences": { ... },
  "responseText": "الرد للعميل"
}`;

  constructor(private configService: ConfigService) {
    // Initialize Gemini (primary)
    const geminiKey = this.configService.get<string>('GEMINI_API_KEY');
    if (geminiKey) {
      this.gemini = new GoogleGenerativeAI(geminiKey);
    }

    // Initialize OpenAI (fallback)
    const openaiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (openaiKey) {
      this.openai = new OpenAI({ apiKey: openaiKey });
    }
  }

  /**
   * Extract user intent from message using LLM
   * Gemini → OpenAI → Template fallback
   */
  async extractIntent(
    message: string,
    history: any[],
    userProfile: any,
    language: string,
  ): Promise<ChatIntent> {
    const prompt = this.buildIntentPrompt(message, history, userProfile, language);

    try {
      // Try Gemini first (cheapest)
      if (this.gemini) {
        return await this.callGemini(prompt);
      }
    } catch (error) {
      this.logger.warn('Gemini failed, falling back to OpenAI', error.message);
    }

    try {
      // Fallback to OpenAI
      if (this.openai) {
        return await this.callOpenAI(prompt);
      }
    } catch (error) {
      this.logger.warn('OpenAI failed, using template fallback', error.message);
    }

    // Template-based fallback (zero cost)
    return this.templateFallback(message, language);
  }

  /**
   * Generate conversational response
   */
  async generateResponse(
    userMessage: string,
    intent: ChatIntent,
    cars: any[],
    history: any[],
    language: string,
  ): Promise<string> {
    // If we already have responseText from intent extraction, use it
    if ((intent as any).responseText) {
      return (intent as any).responseText;
    }

    // Otherwise generate based on context
    const isArabic = language === 'ar';

    if (intent.shouldShowCars && cars.length > 0) {
      return isArabic
        ? 'وجدت لك خيارات ممتازة! 🚗 تقدر تتصفح السيارات:'
        : 'Found great options for you! 🚗 Browse these cars:';
    }

    if (intent.showFinanceGuide) {
      return isArabic
        ? 'خليني أوضحلك الفرق بين الكاش والتقسيط 💡'
        : 'Let me explain the difference between cash and installments 💡';
    }

    return isArabic
      ? 'كيف أقدر أساعدك أكثر؟'
      : 'How can I help you further?';
  }

  // ────────────────────────────────────────────
  //  PROVIDER IMPLEMENTATIONS
  // ────────────────────────────────────────────

  private async callGemini(prompt: string): Promise<ChatIntent> {
    const model = this.gemini.getGenerativeModel({
      model: 'gemini-2.0-flash',
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 512,
        responseMimeType: 'application/json',
      },
    });

    const result = await model.generateContent([
      { text: this.SYSTEM_PROMPT },
      { text: prompt },
    ]);

    const text = result.response.text();
    return this.parseIntentResponse(text);
  }

  private async callOpenAI(prompt: string): Promise<ChatIntent> {
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: this.SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 512,
      response_format: { type: 'json_object' },
    });

    const text = completion.choices[0]?.message?.content || '{}';
    return this.parseIntentResponse(text);
  }

  /**
   * Template-based fallback when both LLM providers fail
   * Zero API cost, handles common patterns
   */
  private templateFallback(message: string, language: string): ChatIntent {
    const lower = message.toLowerCase();
    const isArabic = /[\u0600-\u06FF]/.test(message);
    const filters: SearchFilters = {};

    let shouldShowCars = true;
    let showFinanceGuide = false;
    let responseType: ChatIntent['responseType'] = 'cars';

    // Budget detection
    const priceMatch = message.match(/(\d{2,6})/);
    if (priceMatch) {
      const price = parseInt(priceMatch[1]);
      if (price < 1000) filters.priceMax = price * 1000; // "100" → 100,000
      else filters.priceMax = price;
    }

    // Body type detection
    if (isArabic) {
      if (message.includes('عائل') || message.includes('واسع')) filters.bodyTypes = ['suv'];
      else if (message.includes('صغير') || message.includes('اقتصاد')) filters.bodyTypes = ['sedan'];
      if (message.includes('قسط') || message.includes('تمويل') || message.includes('تقسيط')) {
        filters.hasFinancing = true;
      }
      if (message.includes('جديد')) filters.isNew = true;
      if (message.includes('مستعمل')) filters.isNew = false;
      if (message.includes('كاش') && message.includes('تقسيط')) {
        showFinanceGuide = true;
        responseType = 'finance_guide';
        shouldShowCars = false;
      }
    } else {
      if (lower.includes('family') || lower.includes('suv') || lower.includes('spacious')) filters.bodyTypes = ['suv'];
      else if (lower.includes('small') || lower.includes('sedan') || lower.includes('fuel')) filters.bodyTypes = ['sedan'];
      if (lower.includes('installment') || lower.includes('finance') || lower.includes('monthly')) {
        filters.hasFinancing = true;
      }
      if (lower.includes('new')) filters.isNew = true;
      if (lower.includes('used')) filters.isNew = false;
      if (lower.includes('cash') && lower.includes('installment')) {
        showFinanceGuide = true;
        responseType = 'finance_guide';
        shouldShowCars = false;
      }
    }

    // Brand detection (common KSA makes)
    const brands: Record<string, string[]> = {
      'تويوتا': ['toyota'], 'toyota': ['toyota'],
      'هيونداي': ['hyundai'], 'hyundai': ['hyundai'],
      'كيا': ['kia'], 'kia': ['kia'],
      'نيسان': ['nissan'], 'nissan': ['nissan'],
      'هوندا': ['honda'], 'honda': ['honda'],
      'شيفروليه': ['chevrolet'], 'chevrolet': ['chevrolet'],
      'فورد': ['ford'], 'ford': ['ford'],
      'جي ام سي': ['gmc'], 'gmc': ['gmc'],
      'مرسيدس': ['mercedes'], 'mercedes': ['mercedes'],
      'بي ام دبليو': ['bmw'], 'bmw': ['bmw'],
    };

    for (const [keyword, makes] of Object.entries(brands)) {
      if (lower.includes(keyword)) {
        filters.makeNames = makes;
        break;
      }
    }

    return {
      shouldShowCars,
      showFinanceGuide,
      carCount: 4,
      searchFilters: filters,
      extractedPreferences: { ...filters },
      responseType,
    };
  }

  // ────────────────────────────────────────────
  //  HELPERS
  // ────────────────────────────────────────────

  private buildIntentPrompt(
    message: string,
    history: any[],
    userProfile: any,
    language: string,
  ): string {
    const historyText = history
      .slice(-4)
      .map((m) => `${m.role === 'user' ? 'العميل' : 'المستشار'}: ${m.content}`)
      .join('\n');

    const profileText = userProfile
      ? `ملف العميل: ميزانية ${userProfile.budgetRange || 'غير محدد'}, ماركات مفضلة: ${userProfile.preferredMakes?.join(', ') || 'غير محدد'}`
      : 'عميل جديد';

    return `المحادثة السابقة:\n${historyText}\n\n${profileText}\n\nالرسالة الجديدة: "${message}"\n\nاستخرج النية وأعط الرد (${language === 'ar' ? 'بالعربي' : 'in English'}):`;
  }

  private parseIntentResponse(text: string): ChatIntent {
    try {
      const parsed = JSON.parse(text);
      return {
        shouldShowCars: parsed.shouldShowCars ?? true,
        showFinanceGuide: parsed.showFinanceGuide ?? false,
        carCount: parsed.carCount ?? 4,
        searchFilters: parsed.searchFilters ?? {},
        extractedPreferences: parsed.extractedPreferences ?? {},
        responseType: parsed.responseType ?? 'cars',
        ...( parsed.responseText ? { responseText: parsed.responseText } : {}),
      } as ChatIntent;
    } catch {
      this.logger.warn('Failed to parse LLM response, using defaults');
      return {
        shouldShowCars: true,
        showFinanceGuide: false,
        carCount: 4,
        searchFilters: {},
        extractedPreferences: {},
        responseType: 'cars',
      };
    }
  }
}
