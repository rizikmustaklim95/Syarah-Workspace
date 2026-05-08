// ═══════════════════════════════════════════════════════════════
// Recommendation Service — Dual-Scoring Model
// Final Score = (User Match × 0.7) + (Business Score × 0.3)
// ═══════════════════════════════════════════════════════════════
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

interface RecommendationRequest {
  filters: any;
  userId: number;
  userProfile: any;
  limit: number;
}

interface ScoredCar {
  postId: number;
  title: string;
  titleEn: string;
  price: number;
  monthlyInstallment: number;
  imageUrl: string;
  specs: string;
  tag: string;
  year: number;
  bodyType: string;
  makeId: number;
  isNew: boolean;
  ownedByUs: boolean;
  profitMargin: number;
  conversionRate: number;
  userMatchScore: number;
  businessScore: number;
  finalScore: number;
}

@Injectable()
export class RecommendationService {
  private readonly logger = new Logger(RecommendationService.name);
  private typesenseHost: string;

  constructor(private configService: ConfigService) {
    this.typesenseHost = this.configService.get<string>(
      'TYPESENSE_HOST',
      'http://typesense:8108',
    );
  }

  /**
   * Main entry: Search Typesense → Score → Sort → Return top N
   */
  async getRecommendations(request: RecommendationRequest): Promise<ScoredCar[]> {
    // 1. Build Typesense search query from LLM-extracted filters
    const searchParams = this.buildSearchParams(request.filters);

    // 2. Fetch from Typesense (via search-service-server proxy or direct)
    const rawResults = await this.searchTypesense(searchParams);

    // 3. Apply dual scoring
    const scored = rawResults.map((car) => {
      const userMatchScore = this.calculateUserMatchScore(car, request.userProfile, request.filters);
      const businessScore = this.calculateBusinessScore(car);
      const finalScore = userMatchScore * 0.7 + businessScore * 0.3;

      return { ...car, userMatchScore, businessScore, finalScore };
    });

    // 4. Sort by final score descending
    scored.sort((a, b) => b.finalScore - a.finalScore);

    // 5. Return top N
    return scored.slice(0, request.limit);
  }

  // ────────────────────────────────────────────
  //  USER MATCH SCORE (0-100)
  //  Measures how well this car fits the user
  // ────────────────────────────────────────────
  private calculateUserMatchScore(car: any, profile: any, filters: any): number {
    let score = 50; // Base score
    const weights = {
      budget: 30,     // Budget fit is most important
      brand: 20,      // Brand affinity
      bodyType: 15,   // Body type preference
      behavior: 15,   // Past interaction signals
      financing: 10,  // Financing preference match
      condition: 10,  // New/Used preference
    };

    // ── Budget Fit (0-30) ──
    if (filters.priceMax) {
      const budgetRatio = car.price / filters.priceMax;
      if (budgetRatio <= 0.8) score += weights.budget * 0.7;      // Well under budget
      else if (budgetRatio <= 1.0) score += weights.budget;        // Within budget (best)
      else if (budgetRatio <= 1.1) score += weights.budget * 0.5;  // Slightly over
      else score -= weights.budget * 0.5;                           // Over budget
    }

    // ── Brand Affinity (0-20) ──
    if (profile?.preferredMakes?.length > 0) {
      if (profile.preferredMakes.includes(car.makeId)) {
        score += weights.brand;
      }
    }
    if (filters.makeNames?.length > 0) {
      // Direct brand match from query
      score += weights.brand;
    }

    // ── Body Type (0-15) ──
    if (filters.bodyTypes?.length > 0) {
      if (filters.bodyTypes.includes(car.bodyType)) {
        score += weights.bodyType;
      }
    }

    // ── Behavior Signals (0-15) ──
    if (profile?.viewedMakes?.includes(car.makeId)) score += weights.behavior * 0.5;
    if (profile?.viewedModels?.includes(car.modelId)) score += weights.behavior;
    if (profile?.favoritePostIds?.includes(car.postId)) score += weights.behavior;

    // ── Financing Preference (0-10) ──
    if (filters.hasFinancing && car.monthlyInstallment > 0) {
      score += weights.financing;
    }

    // ── Condition (0-10) ──
    if (filters.isNew !== undefined) {
      if ((filters.isNew && car.isNew) || (!filters.isNew && !car.isNew)) {
        score += weights.condition;
      }
    }

    return Math.min(100, Math.max(0, score));
  }

  // ────────────────────────────────────────────
  //  BUSINESS SCORE (0-100)
  //  Measures business value of showing this car
  // ────────────────────────────────────────────
  private calculateBusinessScore(car: any): number {
    let score = 50;

    // ── Inventory Priority (0-25) ──
    // Syarah-owned inventory gets higher priority (we earn full margin)
    if (car.ownedByUs) {
      score += 25;
    }

    // ── Profit Margin (0-25) ──
    if (car.profitMargin > 0) {
      const marginScore = Math.min(25, car.profitMargin * 2.5); // 10% margin = 25 score
      score += marginScore;
    }

    // ── Conversion Performance (0-25) ──
    // Cars that historically convert well get a boost
    if (car.conversionRate > 0) {
      score += Math.min(25, car.conversionRate * 250); // 10% conversion = 25 score
    }

    // ── Active Campaigns (0-15) ──
    if (car.hasCampaign) score += 10;
    if (car.freeShipping) score += 5;

    // ── Aging Penalty (-10) ──
    // Cars sitting in inventory too long get deprioritized
    if (car.daysInInventory > 60) score -= 5;
    if (car.daysInInventory > 90) score -= 10;

    return Math.min(100, Math.max(0, score));
  }

  // ────────────────────────────────────────────
  //  TYPESENSE SEARCH
  // ────────────────────────────────────────────
  private buildSearchParams(filters: any): any {
    const params: any = {
      q: '*',
      query_by: 'title,title_en',
      per_page: 20,
      filter_by: ['status:=1'], // Only active listings
    };

    if (filters.priceMax) params.filter_by.push(`price_original:<=${filters.priceMax}`);
    if (filters.priceMin) params.filter_by.push(`price_original:>=${filters.priceMin}`);
    if (filters.isNew !== undefined) params.filter_by.push(`is_new:=${filters.isNew ? 1 : 0}`);
    if (filters.yearMin) params.filter_by.push(`year:>=${filters.yearMin}`);
    if (filters.bodyTypes?.length > 0) {
      // Map body type names to IDs — in production, use actual car_shape IDs
      params.filter_by.push(`car_shape_name:[${filters.bodyTypes.join(',')}]`);
    }
    if (filters.makeNames?.length > 0) {
      params.filter_by.push(`make_name_en:[${filters.makeNames.join(',')}]`);
    }

    params.filter_by = params.filter_by.join(' && ');
    params.sort_by = 'featured:desc,record_insert_date:desc';

    return params;
  }

  private async searchTypesense(params: any): Promise<any[]> {
    try {
      const url = `${this.typesenseHost}/collections/posts/documents/search`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'X-TYPESENSE-API-KEY': this.configService.get('TYPESENSE_API_KEY', ''),
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Typesense error: ${response.status}`);
      }

      const data = await response.json();
      return (data.hits || []).map((hit: any) => this.mapTypesenseDoc(hit.document));
    } catch (error) {
      this.logger.error('Typesense search failed', error);
      return [];
    }
  }

  private mapTypesenseDoc(doc: any): any {
    return {
      postId: doc.id,
      title: doc.title || doc.title_ar,
      titleEn: doc.title_en,
      price: doc.price_original,
      monthlyInstallment: doc.monthly_installment || 0,
      imageUrl: doc.featured_image_name
        ? `https://cdn.syarah.com/tr:n-listing/${doc.featured_image_name}`
        : '',
      specs: `${doc.car_shape_name || ''} • ${doc.transmission_type === 1 ? 'أوتوماتيك' : 'عادي'} • ${doc.fuel_type === 1 ? 'بنزين' : 'ديزل'}`,
      tag: doc.owned_by_us ? 'سيارة مضمونة' : '',
      year: doc.year,
      bodyType: doc.car_shape_name,
      makeId: doc.make_id,
      modelId: doc.model_id,
      isNew: doc.is_new === 1,
      ownedByUs: doc.owned_by_us === 1,
      profitMargin: doc.profit_margin || 0,
      conversionRate: 0, // Populated from analytics in production
      hasCampaign: false,
      freeShipping: doc.free_shipping === 1,
      daysInInventory: 0, // Calculated from record_insert_date in production
    };
  }
}
