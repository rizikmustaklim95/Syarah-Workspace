// ═══════════════════════════════════════════════════════════════
// Chat Module — Conversation Orchestration
// ═══════════════════════════════════════════════════════════════
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { Conversation, ConversationSchema } from './schemas/conversation.schema';
import { LlmModule } from '../llm/llm.module';
import { RecommendationModule } from '../recommendation/recommendation.module';
import { PersonalizationModule } from '../personalization/personalization.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Conversation.name, schema: ConversationSchema }]),
    LlmModule,
    RecommendationModule,
    PersonalizationModule,
  ],
  controllers: [ChatController],
  providers: [ChatService],
  exports: [ChatService],
})
export class ChatModule {}
