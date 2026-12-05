// src/config/features.ts
// Feature switches that mirror what the backend actually serves.
//
// Chat is ON by default: the backend serves the per-order REST pair
// (GET/POST /api/v1/orders/{id}/messages) and a STOMP endpoint at /ws whose
// CONNECT frame is authenticated from the access-token cookie, and whose
// subscription interceptor only allows /topic/orders/{id} for participants.
// Set VITE_FEATURE_CHAT=false to hide every chat screen without a deploy.

export const CHAT_ENABLED = import.meta.env.VITE_FEATURE_CHAT !== "false";
