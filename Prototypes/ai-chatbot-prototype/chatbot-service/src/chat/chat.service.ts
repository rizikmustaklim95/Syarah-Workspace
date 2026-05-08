// ═══════════════════════════════════════════════════════════════
// Chat Service — Conversation Orchestration Logic
// ═══════════════════════════════════════════════════════════════
import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Conversation, ConversationDocument } from './schemas/conversation.schema';
import { SendMessageDto, GetSuggestionsDto, ChatResponseDto } from './dto/chat.dto';
import { LlmService } from '../llm/llm.service';
import { RecommendationService } from '../recommendation/recommendation.service';
import { PersonalizationService } from '../personalization/personalization.service';

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(
    @InjectModel(Conversation.name) private conversationModel: Model<ConversationDocument>,
    private readonly llmService: LlmService,
    private readonly recommendationService: RecommendationService,
    private readonly personalizationService: PersonalizationService,
  ) {}

  /**
   * Core message processing pipeline:
   * 1. Get/create conversation
   * 2. Build user profile for context
   * 3. Extract intent via LLM
   * 4. Fetch scored recommendations
   * 5. Generate conversational response
   * 6. Store & return
   */
  async processMessage(dto: SendMessageDto): Promise<ChatResponseDto> {
    const startTime = Date.now();

    // 1. Get or create conversation
    const conversation = dto.conversationId
      ? await this.conversationModel.findById(dto.conversationId)
      : await this.conversationModel.create({
          userId: dto.userId,
          language: dto.language || 'ar',
          source: dto.source || 'web',
          pageUrl: dto.pageUrl,
        });

    if (!conversation) {
      throw new Error('Conversation not found');
    }

    // Add user message
    conversation.messages.push({
      role: 'user',
      content: dto.message,
      cars: [],
      suggestions: [],
      timestamp: new Date(),
    });

    // 2. Get user behavioral profile
    const userProfile = await this.personalizationService.getUserProfile(dto.userId);

    // 3. Extract intent via LLM
    const conversationHistory = conversation.messages.slice(-6); // Last 6 messages for context
    const intent = await this.llmService.extractIntent(
      dto.message,
      conversationHistory,
      userProfile,
      dto.language || 'ar',
    );

    // 4. Fetch scored car recommendations
    let cars = [];
    let showFinanceGuide = false;

    if (intent.shouldShowCars) {
      cars = await this.recommendationService.getRecommendations({
        filters: intent.searchFilters,
        userId: dto.userId,
        userProfile,
        limit: intent.carCount || 4,
      });

      // Update total cars shown
      conversation.totalCarsShown += cars.length;
    }

    if (intent.showFinanceGuide) {
      showFinanceGuide = true;
    }

    // 5. Generate conversational response
    const botResponse = await this.llmService.generateResponse(
      dto.message,
      intent,
      cars,
      conversationHistory,
      dto.language || 'ar',
    );

    // 6. Build follow-up suggestions
    const suggestions = this.buildFollowUpSuggestions(intent, cars, dto.language || 'ar');

    const responseTimeMs = Date.now() - startTime;

    // Store bot message
    conversation.messages.push({
      role: 'bot',
      content: botResponse,
      cars: cars.map((c) => ({
        postId: c.postId,
        title: c.title,
        price: c.price,
        monthlyInstallment: c.monthlyInstallment,
        imageUrl: c.imageUrl,
        userMatchScore: c.userMatchScore,
        businessScore: c.businessScore,
        finalScore: c.finalScore,
      })),
      suggestions,
      responseTimeMs,
      timestamp: new Date(),
    });

    // Update extracted preferences
    if (intent.extractedPreferences) {
      conversation.extractedPreferences = {
        ...conversation.extractedPreferences,
        ...intent.extractedPreferences,
      };
    }

    await conversation.save();

    this.logger.log(`Message processed in ${responseTimeMs}ms for user ${dto.userId}`);

    return {
      conversationId: conversation._id.toString(),
      message: botResponse,
      cars: cars.map((c) => ({
        postId: c.postId,
        title: c.title,
        titleEn: c.titleEn,
        price: c.price,
        monthlyInstallment: c.monthlyInstallment,
        imageUrl: c.imageUrl,
        specs: c.specs,
        tag: c.tag,
        year: c.year,
        score: c.finalScore,
      })),
      suggestions,
      responseTimeMs,
      showFinanceGuide,
    };
  }

  /**
   * Smart suggestions based on user profile
   */
  async getSuggestions(dto: GetSuggestionsDto) {
    const isArabic = (dto.language || 'ar') === 'ar';

    // Default suggestions (anonymous/new users)
    const defaults = isArabic
      ? [
          'سيارات موثوقة تحت 100 ألف',
          'أفضل سيارات بالتقسيط',
          'سيارات عائلية واسعة',
          'سيارات اقتصادية في الوقود',
          'عروض اليوم',
          'جديد بدون دفعة أولى',
        ]
      : [
          'Reliable cars under 100K SAR',
          'Best cars for installments',
          'Spacious family SUVs',
          'Fuel-efficient cars',
          'Today\'s deals',
          'New cars, zero down payment',
        ];

    if (!dto.userId || dto.userId <= 0) {
      return { suggestions: defaults, personalized: false };
    }

    // Personalized suggestions for logged-in users
    try {
      const profile = await this.personalizationService.getUserProfile(dto.userId);

      if (!profile || !profile.hasData) {
        return { suggestions: defaults, personalized: false };
      }

      const personalized = this.personalizationService.buildPersonalizedSuggestions(
        profile,
        isArabic,
      );

      // Mix: 3 personalized + 3 defaults (deduplicated)
      const mixed = [...personalized.slice(0, 3), ...defaults.slice(0, 3)];
      return { suggestions: mixed, personalized: true };
    } catch (error) {
      this.logger.error(`Personalization failed for user ${dto.userId}`, error);
      return { suggestions: defaults, personalized: false };
    }
  }

  /**
   * Get conversation history
   */
  async getConversationHistory(userId: number, limit: number = 10) {
    return this.conversationModel
      .find({ userId, status: { $ne: 'ended' } })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
  }

  /**
   * End/archive a conversation
   */
  async endConversation(conversationId: string) {
    await this.conversationModel.findByIdAndUpdate(conversationId, { status: 'ended' });
    return { success: true };
  }

  /**
   * Track car click for analytics
   */
  async trackCarClick(conversationId: string, postId: number, position: number) {
    await this.conversationModel.findByIdAndUpdate(conversationId, {
      $inc: { totalCarsClicked: 1, vdpNavigations: 1 },
    });
    return { tracked: true };
  }

  /**
   * Build context-aware follow-up suggestions
   */
  private buildFollowUpSuggestions(
    intent: any,
    cars: any[],
    language: string,
  ): string[] {
    const isArabic = language === 'ar';

    if (cars.length === 0) {
      return isArabic
        ? ['وسّع البحث', 'سيارات مشابهة', 'تحدث مع موظف']
        : ['Broaden search', 'Similar cars', 'Talk to agent'];
    }

    // Contextual follow-ups based on what was shown
    const hasExpensiveCars = cars.some((c) => c.price > 100000);
    const hasSUVs = cars.some((c) => c.bodyType === 'suv');

    if (isArabic) {
      const options = ['قسط أقل', 'سيارة أحدث'];
      if (!hasSUVs) options.push('SUV عائلي');
      if (hasExpensiveCars) options.push('ميزانية أقل');
      options.push('قارن بين سيارتين');
      return options.slice(0, 4);
    } else {
      const options = ['Lower installment', 'Newer car'];
      if (!hasSUVs) options.push('Family SUV');
      if (hasExpensiveCars) options.push('Lower budget');
      options.push('Compare two cars');
      return options.slice(0, 4);
    }
  }
}
