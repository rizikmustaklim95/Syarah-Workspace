// ═══════════════════════════════════════════════════════════════
// Personalization Service — User Profile Aggregation
// Pulls behavior data from Syarah MySQL to build profiles
// ═══════════════════════════════════════════════════════════════
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface UserProfile {
  userId: number;
  hasData: boolean;

  // ── Preferences (extracted from behavior) ──
  budgetRange?: string;           // e.g. "50000-100000"
  budgetMin?: number;
  budgetMax?: number;
  preferredMakes?: number[];      // make IDs
  preferredMakeNames?: string[];  // make names for display
  preferredBodyTypes?: string[];  // suv, sedan, etc.
  preferredCondition?: 'new' | 'used' | 'any';
  financingInterest?: boolean;

  // ── Behavior signals ──
  viewedMakes?: number[];
  viewedModels?: number[];
  favoritePostIds?: number[];
  recentSearchFilters?: any[];
  totalSearches?: number;
  totalFavorites?: number;
}

@Injectable()
export class PersonalizationService {
  private readonly logger = new Logger(PersonalizationService.name);
  private readonly apiBaseUrl: string;

  // In-memory cache (production: use Redis)
  private profileCache = new Map<number, { profile: UserProfile; expiresAt: number }>();
  private readonly CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

  constructor(private configService: ConfigService) {
    this.apiBaseUrl = this.configService.get<string>(
      'SYARAH_API_URL',
      'http://newapi:80',
    );
  }

  /**
   * Get or build user profile
   * Checks cache first, then aggregates from multiple data sources
   */
  async getUserProfile(userId: number): Promise<UserProfile | null> {
    if (!userId || userId <= 0) return null;

    // Check cache
    const cached = this.profileCache.get(userId);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.profile;
    }

    try {
      const profile = await this.buildProfile(userId);

      // Cache it
      this.profileCache.set(userId, {
        profile,
        expiresAt: Date.now() + this.CACHE_TTL_MS,
      });

      return profile;
    } catch (error) {
      this.logger.error(`Failed to build profile for user ${userId}`, error);
      return null;
    }
  }

  /**
   * Build user profile from Syarah API data
   *
   * In production, this calls the monolith API endpoint:
   * GET /api/v1/user/{id}/behavior-profile
   *
   * That endpoint aggregates:
   *  - user_recent_search (recent search filters)
   *  - c_post_favorite (favorited cars)
   *  - saved_search (saved search criteria)
   *  - c_user.recent_view_cars (recently viewed JSON)
   *  - search_log_archive (historical search patterns)
   */
  private async buildProfile(userId: number): Promise<UserProfile> {
    const profile: UserProfile = { userId, hasData: false };

    try {
      // Call Syarah API for user behavior data
      const response = await fetch(
        `${this.apiBaseUrl}/api/v1/user/${userId}/behavior-profile`,
        {
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(3000),
        },
      );

      if (!response.ok) {
        this.logger.warn(`Behavior API returned ${response.status} for user ${userId}`);
        return profile;
      }

      const data = await response.json();

      // ── Extract budget pattern ──
      if (data.recentSearches?.length > 0) {
        const prices = data.recentSearches
          .filter((s: any) => s.price_to)
          .map((s: any) => s.price_to);
        if (prices.length > 0) {
          profile.budgetMax = Math.max(...prices);
          profile.budgetMin = Math.min(...prices.filter((p: number) => p > 0));
          profile.budgetRange = `${profile.budgetMin}-${profile.budgetMax}`;
        }
      }

      // ── Extract brand preferences ──
      if (data.recentSearches?.length > 0) {
        const makes = data.recentSearches
          .filter((s: any) => s.car_make)
          .map((s: any) => s.car_make);
        profile.preferredMakes = [...new Set(makes)] as number[];
      }

      if (data.viewedPosts?.length > 0) {
        profile.viewedMakes = [...new Set(data.viewedPosts.map((p: any) => p.make_id))] as number[];
        profile.viewedModels = [...new Set(data.viewedPosts.map((p: any) => p.model_id))] as number[];
      }

      // ── Favorites ──
      if (data.favorites?.length > 0) {
        profile.favoritePostIds = data.favorites.map((f: any) => f.post_id);
        profile.totalFavorites = data.favorites.length;
      }

      // ── Financing interest ──
      profile.financingInterest = data.recentSearches?.some(
        (s: any) => s.post_type_payment === 2 || s.installment > 0,
      );

      // ── Condition preference ──
      const newSearches = data.recentSearches?.filter((s: any) => s.is_new === 1).length || 0;
      const usedSearches = data.recentSearches?.filter((s: any) => s.is_new === 0).length || 0;
      if (newSearches > usedSearches * 2) profile.preferredCondition = 'new';
      else if (usedSearches > newSearches * 2) profile.preferredCondition = 'used';
      else profile.preferredCondition = 'any';

      profile.totalSearches = data.recentSearches?.length || 0;
      profile.hasData = (profile.totalSearches > 0) || (profile.totalFavorites > 0);

      return profile;
    } catch (error) {
      this.logger.error(`Profile build failed for user ${userId}`, error);
      return profile;
    }
  }

  /**
   * Generate personalized suggestion texts based on user profile
   */
  buildPersonalizedSuggestions(profile: UserProfile, isArabic: boolean): string[] {
    const suggestions: string[] = [];

    // Budget-based suggestion
    if (profile.budgetMax) {
      const budgetK = Math.round(profile.budgetMax / 1000);
      suggestions.push(
        isArabic
          ? `سيارات تحت ${budgetK} ألف ر.س`
          : `Cars under ${budgetK}K SAR`,
      );
    }

    // Brand-based suggestion
    if (profile.preferredMakeNames?.length > 0) {
      const brand = profile.preferredMakeNames[0];
      suggestions.push(
        isArabic
          ? `أحدث موديلات ${brand}`
          : `Latest ${brand} models`,
      );
    }

    // Financing interest
    if (profile.financingInterest) {
      suggestions.push(
        isArabic
          ? 'أقل قسط شهري متاح'
          : 'Lowest monthly installment',
      );
    }

    // Condition preference
    if (profile.preferredCondition === 'new') {
      suggestions.push(
        isArabic
          ? 'سيارات جديدة بأقل سعر'
          : 'New cars at best price',
      );
    } else if (profile.preferredCondition === 'used') {
      suggestions.push(
        isArabic
          ? 'مستعمل مضمون بسعر ممتاز'
          : 'Certified used, great price',
      );
    }

    return suggestions;
  }
}
