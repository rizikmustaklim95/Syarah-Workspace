// ═══════════════════════════════════════════════════════════════
// AIChatbot MiniApp — Main Widget Component
// Location: src/_MiniApps/AIChatbot/AIChatbot.tsx
//
// This is the floating chat button + panel that renders globally.
// Gated behind the `product_recommendation` feature flag.
// ═══════════════════════════════════════════════════════════════
import React, { useEffect, useRef } from 'react';
import { useTranslation } from '@i18n';
import { useChat } from './hooks/useChat';
import ChatPanel from './components/ChatPanel';
import stl from './AIChatbot.module.css';

interface AIChatbotProps {
  /** Feature flag — when false, component renders nothing */
  enabled?: boolean;
}

const AIChatbot: React.FC<AIChatbotProps> = ({ enabled = true }) => {
  const { t } = useTranslation(['web_common']);
  const {
    isOpen,
    messages,
    suggestions,
    isLoading,
    toggleChat,
    sendMessage,
    selectSuggestion,
    clearChat,
  } = useChat();

  if (!enabled) return null;

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          className={stl.fab}
          onClick={toggleChat}
          aria-label={t('فتح المحادثة الذكية', { ns: 'web_common' })}
          id="ai-chatbot-fab"
        >
          <svg viewBox="0 0 24 24" fill="#fff" width="28" height="28">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
            <path d="M12 12c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm-4 0c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm8 0c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1z" />
          </svg>
          <span className={stl.badge}>1</span>
        </button>
      )}

      {/* Chat Panel */}
      <ChatPanel
        isOpen={isOpen}
        messages={messages}
        suggestions={suggestions}
        isLoading={isLoading}
        onClose={toggleChat}
        onSendMessage={sendMessage}
        onSelectSuggestion={selectSuggestion}
        onClearChat={clearChat}
      />
    </>
  );
};

export default AIChatbot;
