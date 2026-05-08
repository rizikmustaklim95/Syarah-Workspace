// ═══════════════════════════════════════════════════════════════
// Chat DTOs — Request/Response Validation
// ═══════════════════════════════════════════════════════════════
import { IsString, IsNumber, IsOptional, IsEnum, MaxLength } from 'class-validator';

export class SendMessageDto {
  @IsString()
  @MaxLength(500)
  message: string;

  @IsNumber()
  userId: number;

  @IsOptional()
  @IsString()
  conversationId?: string;

  @IsOptional()
  @IsString()
  language?: string;

  @IsOptional()
  @IsString()
  pageUrl?: string;

  @IsOptional()
  @IsString()
  source?: string;
}

export class GetSuggestionsDto {
  @IsNumber()
  userId: number;

  @IsOptional()
  @IsString()
  language?: string;
}

export class ChatResponseDto {
  conversationId: string;
  message: string;
  cars: CarCardDto[];
  suggestions: string[];
  responseTimeMs: number;
  showFinanceGuide: boolean;
}

export class CarCardDto {
  postId: number;
  title: string;
  titleEn: string;
  price: number;
  monthlyInstallment: number;
  imageUrl: string;
  specs: string;
  tag: string;
  year: number;
  score: number;
}
