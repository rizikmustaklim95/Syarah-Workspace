// ═══════════════════════════════════════════════════════════════
// Chat Controller — API Endpoints
// ═══════════════════════════════════════════════════════════════
import { Controller, Post, Get, Delete, Body, Param, Query } from '@nestjs/common';
import { ChatService } from './chat.service';
import { SendMessageDto, GetSuggestionsDto, ChatResponseDto } from './dto/chat.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  /**
   * POST /api/v1/chat/message
   * Send a user message and receive AI response + car recommendations
   */
  @Post('message')
  async sendMessage(@Body() dto: SendMessageDto): Promise<ChatResponseDto> {
    return this.chatService.processMessage(dto);
  }

  /**
   * POST /api/v1/chat/suggestions
   * Get smart suggestions for the chat entry state
   * Personalized for logged-in users, default for anonymous
   */
  @Post('suggestions')
  async getSuggestions(@Body() dto: GetSuggestionsDto) {
    return this.chatService.getSuggestions(dto);
  }

  /**
   * GET /api/v1/chat/history/:userId
   * Retrieve conversation history for a user
   */
  @Get('history/:userId')
  async getHistory(
    @Param('userId') userId: number,
    @Query('limit') limit: number = 10,
  ) {
    return this.chatService.getConversationHistory(userId, limit);
  }

  /**
   * DELETE /api/v1/chat/:conversationId
   * End/clear a conversation
   */
  @Delete(':conversationId')
  async endConversation(@Param('conversationId') conversationId: string) {
    return this.chatService.endConversation(conversationId);
  }

  /**
   * POST /api/v1/chat/track-click
   * Track when user clicks a car card in chat
   */
  @Post('track-click')
  async trackCarClick(
    @Body() body: { conversationId: string; postId: number; position: number },
  ) {
    return this.chatService.trackCarClick(body.conversationId, body.postId, body.position);
  }
}
