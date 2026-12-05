// src/services/orderChatService.ts
import apiClient from "./apiClient";

/** One message in an order's room - mirrors the API's OrderMessage. */
export interface OrderMessage {
  id: string;
  orderId: string;
  senderId: string;
  content: string;
  createdAt: string;
  readAt: string | null;
}

interface PageOfOrderMessage {
  content: OrderMessage[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

/**
 * The order room. The API returns a paged envelope (`{content, page, size, ...}`), not a bare
 * array, and names the field `orderId` - both were wrong here before the chat shipped.
 */
export const orderChatService = {
  /** GET /orders/{orderId}/messages - the room, oldest first. */
  async getMessages(orderId: string, page = 0, size = 50): Promise<OrderMessage[]> {
    const { data } = await apiClient.get<PageOfOrderMessage>(`/orders/${orderId}/messages`, {
      params: { page, size },
    });
    return data.content;
  },

  /** POST /orders/{orderId}/messages - buyer or maker only, from escrow onward. */
  async sendMessage(orderId: string, content: string): Promise<OrderMessage> {
    const { data } = await apiClient.post<OrderMessage>(`/orders/${orderId}/messages`, { content });
    return data;
  },
};
