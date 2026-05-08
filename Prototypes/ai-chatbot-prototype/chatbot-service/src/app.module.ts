// ═══════════════════════════════════════════════════════════════
// App Module — Root Module
// ═══════════════════════════════════════════════════════════════
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ChatModule } from './chat/chat.module';
import { RecommendationModule } from './recommendation/recommendation.module';
import { PersonalizationModule } from './personalization/personalization.module';
import { LlmModule } from './llm/llm.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/chatbot_service'),
    ChatModule,
    RecommendationModule,
    PersonalizationModule,
    LlmModule,
  ],
})
export class AppModule {}
