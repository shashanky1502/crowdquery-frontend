import { apiRequest } from "./base";
import type { Poll, PaginatedResponse } from "@/types/api";

interface GetPollsParams {
  channelCode: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDir?: "asc" | "desc";
}

interface CreatePollData {
  question: string;
  channelCode: string;
  options: string[];
  expiryHours: number;
}

interface VotePollData {
  pollOptionId: string;
}

export const pollApi = {
  async createPoll(data: CreatePollData): Promise<Poll> {
    return apiRequest<Poll>("/polls", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async getPolls(params: GetPollsParams): Promise<PaginatedResponse<Poll>> {
    const searchParams = new URLSearchParams({
      channelCode: params.channelCode,
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      sortBy: params.sortBy || "createdAt",
      sortDir: params.sortDir || "desc",
    });

    return apiRequest<PaginatedResponse<Poll>>(`/polls?${searchParams}`);
  },

  async getPoll(pollId: string): Promise<Poll> {
    return apiRequest<Poll>(`/polls/${pollId}`);
  },

  async votePoll(pollId: string, data: VotePollData): Promise<void> {
    return apiRequest<void>(`/polls/${pollId}/vote`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async updateVote(pollId: string, data: VotePollData): Promise<void> {
    return apiRequest<void>(`/polls/${pollId}/vote`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  async removeVote(pollId: string): Promise<void> {
    return apiRequest<void>(`/polls/${pollId}/vote`, {
      method: "DELETE",
    });
  },

  async deletePoll(pollId: string): Promise<void> {
    return apiRequest<void>(`/polls/${pollId}`, {
      method: "DELETE",
    });
  },
};
