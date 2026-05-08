// ═══════════════════════════════════════════════════════════════
// ChatContext — State Management (React Context API)
// Location: src/common/Contexts/ChatContext.tsx
//
// Follows the mandatory Syarah Context pattern.
// ═══════════════════════════════════════════════════════════════
import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import {
  api__sendChatMessage,
  api__getChatSuggestions,
  api__getChatHistory,
} from '@/apis/chatbot/chatbot';
import { trackEvents } from '@/common/events/events';

// ── Types ──
export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  cars?: CarCard[];
  suggestions?: string[];
  financeGuide?: boolean;
  timestamp: Date;
  responseTimeMs?: number;
}

export interface CarCard {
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

export interface Suggestion {
  text: string;
  index: number;
}

interface ChatContextType {
  messages: ChatMessage[];
  isOpen: boolean;
  isLoading: boolean;
  suggestions: Suggestion[];
  conversationId: string | null;
  sendMessage: (text: string) => Promise<void>;
  selectSuggestion: (suggestion: Suggestion) => void;
  toggleChat: () => void;
  clearChat: () => void;
}

// ── Context ──
const ChatContext = createContext<ChatContextType | undefined>(undefined);

// ── Provider ──
export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const hasGreeted = useRef(false);

  // Get user ID from auth context (placeholder — wire to actual auth)
  const getUserId = (): number => {
    // In production: return useAuth().user?.id || 0;
    return 0;
  };

  const toggleChat = useCallback(async () => {
    const opening = !isOpen;
    setIsOpen(opening);

    if (opening) {
      trackEvents('chat_opened', { page: window.location.pathname, is_logged_in: getUserId() > 0 });

      if (!hasGreeted.current) {
        hasGreeted.current = true;
        await initializeChat();
      }
    }
  }, [isOpen]);

  const initializeChat = async () => {
    const userId = getUserId();

    // Add welcome message
    addBotMessage('أهلاً! 👋 أنا مستشارك الذكي في سيارة. كيف أقدر أساعدك اليوم؟');

    // Fetch personalized suggestions
    try {
      const result = await api__getChatSuggestions(userId);
      const chips = (result.suggestions || []).map((text: string, index: number) => ({
        text,
        index,
      }));
      setSuggestions(chips);
    } catch {
      // Default suggestions
      setSuggestions([
        { text: 'سيارات موثوقة تحت 100 ألف', index: 0 },
        { text: 'أفضل سيارات بالتقسيط', index: 1 },
        { text: 'سيارات عائلية واسعة', index: 2 },
        { text: 'سيارات اقتصادية', index: 3 },
      ]);
    }
  };

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    // Add user message
    addUserMessage(text);
    setSuggestions([]); // Clear current suggestions
    setIsLoading(true);

    trackEvents('chat_message_sent', { message_length: text.length });

    try {
      const response = await api__sendChatMessage(text, getUserId(), conversationId || undefined);

      setConversationId(response.conversationId);

      // Add bot response with cars
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'bot',
        content: response.message,
        cars: response.cars,
        suggestions: response.suggestions,
        financeGuide: response.showFinanceGuide,
        timestamp: new Date(),
        responseTimeMs: response.responseTimeMs,
      };

      setMessages((prev) => [...prev, botMsg]);

      // Track cars shown
      if (response.cars?.length > 0) {
        trackEvents('chat_cars_shown', {
          car_count: response.cars.length,
          response_time_ms: response.responseTimeMs,
        });
      }

      // Set follow-up suggestions
      if (response.suggestions?.length > 0) {
        setSuggestions(
          response.suggestions.map((text: string, index: number) => ({ text, index })),
        );
      }
    } catch (error) {
      addBotMessage('عذراً، حدث خطأ. حاول مرة ثانية أو تحدث مع موظف.');
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, conversationId]);

  const selectSuggestion = useCallback((suggestion: Suggestion) => {
    trackEvents('chat_suggestion_clicked', {
      suggestion_text: suggestion.text,
      suggestion_index: suggestion.index,
    });
    sendMessage(suggestion.text);
  }, [sendMessage]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setConversationId(null);
    hasGreeted.current = false;
    setSuggestions([]);
  }, []);

  // ── Helpers ──
  const addUserMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        content,
        timestamp: new Date(),
      },
    ]);
  };

  const addBotMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-${Date.now()}`,
        role: 'bot',
        content,
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        isOpen,
        isLoading,
        suggestions,
        conversationId,
        sendMessage,
        selectSuggestion,
        toggleChat,
        clearChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

// ── Hook ──
export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

export default ChatContext;
