import { apiRequest } from "./base";
import type { ReactionSummary } from "@/types/api";

interface AddReactionData {
  targetId: string;
  targetType: "QUESTION" | "COMMENT" | "POLL";
  emoji: string;
}

interface RemoveReactionParams {
  targetId: string;
  targetType: "QUESTION" | "COMMENT" | "POLL";
}

interface GetReactionsParams {
  targetId: string;
  targetType: "QUESTION" | "COMMENT" | "POLL";
}

export const reactionApi = {
  async addReaction(data: AddReactionData): Promise<void> {
    return apiRequest<void>("/reactions", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async removeReaction(params: RemoveReactionParams): Promise<void> {
    const searchParams = new URLSearchParams({
      targetId: params.targetId,
      targetType: params.targetType,
    });

    return apiRequest<void>(`/reactions?${searchParams}`, {
      method: "DELETE",
    });
  },

  async getReactions(params: GetReactionsParams): Promise<ReactionSummary> {
    const searchParams = new URLSearchParams({
      targetId: params.targetId,
      targetType: params.targetType,
    });

    return apiRequest<ReactionSummary>(`/reactions?${searchParams}`);
  },
};
