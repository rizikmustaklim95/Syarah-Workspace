// ═══════════════════════════════════════════════════════════════
// Chat Analytics Events
// Location: extend src/common/events/gtmEvents.ts
//
// Add these event definitions to the existing gtmEvents map.
// ═══════════════════════════════════════════════════════════════

/**
 * New GTM events to add to the existing `gtmEvents` object:
 *
 * chat_opened: ['uuid', 'user_id', 'page', 'is_logged_in'],
 * chat_suggestion_clicked: ['uuid', 'user_id', 'suggestion_text', 'suggestion_index'],
 * chat_message_sent: ['uuid', 'user_id', 'message_length', 'is_first_message'],
 * chat_cars_shown: ['uuid', 'user_id', 'car_count', 'car_ids', 'response_time_ms'],
 * chat_car_clicked: ['uuid', 'user_id', 'post_id', 'position', 'score', 'conversation_id'],
 * chat_vdp_navigated: ['uuid', 'user_id', 'post_id', 'conversation_length', 'conversation_id'],
 * chat_finance_guide_viewed: ['uuid', 'user_id', 'conversation_id'],
 * chat_session_ended: ['uuid', 'user_id', 'duration_seconds', 'messages_count', 'cars_shown', 'conversation_id'],
 * chat_order_attributed: ['uuid', 'user_id', 'order_id', 'conversation_id', 'time_to_order'],
 */

export const CHAT_EVENTS = {
  chat_opened: ['uuid', 'user_id', 'page', 'is_logged_in'],
  chat_suggestion_clicked: ['uuid', 'user_id', 'suggestion_text', 'suggestion_index'],
  chat_message_sent: ['uuid', 'user_id', 'message_length', 'is_first_message'],
  chat_cars_shown: ['uuid', 'user_id', 'car_count', 'car_ids', 'response_time_ms'],
  chat_car_clicked: ['uuid', 'user_id', 'post_id', 'position', 'score', 'conversation_id'],
  chat_vdp_navigated: ['uuid', 'user_id', 'post_id', 'conversation_length', 'conversation_id'],
  chat_finance_guide_viewed: ['uuid', 'user_id', 'conversation_id'],
  chat_session_ended: ['uuid', 'user_id', 'duration_seconds', 'messages_count', 'cars_shown', 'conversation_id'],
  chat_order_attributed: ['uuid', 'user_id', 'order_id', 'conversation_id', 'time_to_order'],
} as const;
