// ═══════════════════════════════════════════════════════════════
// Chatbot API Client
// Location: src/apis/chatbot/chatbot.ts
//
// Follows existing Syarah API layer pattern with axios fetchers.
// ═══════════════════════════════════════════════════════════════

// In production: import chatbotFetcher from '@/common/fetchChatbotService';
// For now, using fetch directly
const CHATBOT_BASE_URL = process.env.CHATBOT_SERVICE_URL || 'http://localhost:3001/api/v1';

/**
 * Send a user message and receive AI response + car recommendations
 */
export const api__sendChatMessage = async (
  message: string,
  userId: number,
  conversationId?: string,
  language?: string,
) => {
  const res = await fetch(`${CHATBOT_BASE_URL}/chat/message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      userId,
      conversationId,
      language: language || document.documentElement.lang || 'ar',
      pageUrl: window.location.pathname,
      source: 'web',
    }),
  });

  if (!res.ok) throw new Error(`Chat API error: ${res.status}`);
  return res.json();
};

/**
 * Get smart suggestions for the entry state
 */
export const api__getChatSuggestions = async (userId: number, language?: string) => {
  const res = await fetch(`${CHATBOT_BASE_URL}/chat/suggestions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId,
      language: language || document.documentElement.lang || 'ar',
    }),
  });

  if (!res.ok) throw new Error(`Suggestions API error: ${res.status}`);
  return res.json();
};

/**
 * Get conversation history for a user
 */
export const api__getChatHistory = async (userId: number, limit: number = 10) => {
  const res = await fetch(`${CHATBOT_BASE_URL}/chat/history/${userId}?limit=${limit}`);
  if (!res.ok) throw new Error(`History API error: ${res.status}`);
  return res.json();
};

/**
 * Track car click for analytics attribution
 */
export const api__trackChatCarClick = async (
  conversationId: string,
  postId: number,
  position: number,
) => {
  await fetch(`${CHATBOT_BASE_URL}/chat/track-click`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ conversationId, postId, position }),
  });
};
