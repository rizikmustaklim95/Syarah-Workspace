// ═══════════════════════════════════════════════════════════════
// Conversation Schema — MongoDB Document
// ═══════════════════════════════════════════════════════════════
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ConversationDocument = Conversation & Document;

// ── Message subdocument ──
@Schema({ _id: false, timestamps: false })
export class Message {
  @Prop({ required: true, enum: ['user', 'bot'] })
  role: 'user' | 'bot';

  @Prop({ required: true })
  content: string;

  /** If bot responded with car recommendations */
  @Prop({ type: [Object], default: [] })
  cars: CarRecommendation[];

  /** If bot showed follow-up suggestions */
  @Prop({ type: [String], default: [] })
  suggestions: string[];

  /** Response latency in ms (bot messages only) */
  @Prop()
  responseTimeMs?: number;

  @Prop({ default: () => new Date() })
  timestamp: Date;
}

export interface CarRecommendation {
  postId: number;
  title: string;
  price: number;
  monthlyInstallment: number;
  imageUrl: string;
  userMatchScore: number;
  businessScore: number;
  finalScore: number;
}

// ── Main Conversation document ──
@Schema({
  collection: 'chat_conversations',
  timestamps: true,
  expires: '90d', // Auto-delete after 90 days
})
export class Conversation {
  @Prop({ required: true, index: true })
  userId: number;

  @Prop({ index: true })
  userUuid: string;

  @Prop({ type: [Message], default: [] })
  messages: Message[];

  /** Extracted user preferences from this conversation */
  @Prop({ type: Object, default: {} })
  extractedPreferences: {
    budgetMin?: number;
    budgetMax?: number;
    preferredMakes?: string[];
    preferredBodyTypes?: string[];
    financingInterest?: boolean;
    condition?: 'new' | 'used' | 'any';
  };

  /** Conversation metadata */
  @Prop({ default: 'ar' })
  language: string;

  @Prop({ default: 'web' })
  source: string;

  @Prop()
  pageUrl?: string;

  /** Analytics */
  @Prop({ default: 0 })
  totalCarsShown: number;

  @Prop({ default: 0 })
  totalCarsClicked: number;

  @Prop({ default: 0 })
  vdpNavigations: number;

  @Prop({ default: false })
  ledToOrder: boolean;

  @Prop()
  attributedOrderId?: number;

  @Prop({ default: 'active', enum: ['active', 'ended', 'escalated'] })
  status: string;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);

// Indexes for common queries
ConversationSchema.index({ userId: 1, createdAt: -1 });
ConversationSchema.index({ status: 1 });
ConversationSchema.index({ ledToOrder: 1 });
