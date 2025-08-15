import { apiRequest } from "./base";
import type { Comment, PaginatedResponse } from "@/types/api";

interface GetCommentsParams {
  questionId: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDir?: "asc" | "desc";
}

interface GetRepliesParams {
  commentId: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDir?: "asc" | "desc";
}

interface GetUserCommentsParams {
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDir?: "asc" | "desc";
}

interface GetCommentsByUserParams {
  username: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDir?: string;
}

interface CreateCommentData {
  text: string;
  parentQuestionId: string;
  parentCommentId?: string;
}

interface UpdateCommentData {
  text: string;
}

export const commentApi = {
  async createComment(data: CreateCommentData): Promise<Comment> {
    return apiRequest<Comment>("/comments", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async getComments(
    params: GetCommentsParams
  ): Promise<PaginatedResponse<Comment>> {
    const searchParams = new URLSearchParams({
      questionId: params.questionId,
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      sortBy: params.sortBy || "createdAt",
      sortDir: params.sortDir || "desc",
    });

    return apiRequest<PaginatedResponse<Comment>>(`/comments?${searchParams}`);
  },

  async getReplies(
    params: GetRepliesParams
  ): Promise<PaginatedResponse<Comment>> {
    const searchParams = new URLSearchParams({
      commentId: params.commentId,
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      sortBy: params.sortBy || "createdAt",
      sortDir: params.sortDir || "asc",
    });

    return apiRequest<PaginatedResponse<Comment>>(
      `/comments/replies?${searchParams}`
    );
  },

  async getUserComments(
    params: GetUserCommentsParams
  ): Promise<PaginatedResponse<Comment>> {
    const searchParams = new URLSearchParams({
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      sortBy: params.sortBy || "createdAt",
      sortDir: params.sortDir || "desc",
    });

    return apiRequest<PaginatedResponse<Comment>>(
      `/comments/me?${searchParams}`
    );
  },

  async getCommentsByUser(
    params: GetCommentsByUserParams
  ): Promise<PaginatedResponse<Comment>> {
    const searchParams = new URLSearchParams({
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      sortBy: params.sortBy || "createdAt",
      sortDir: params.sortDir || "desc",
    });

    return apiRequest<PaginatedResponse<Comment>>(
      `/comments/user/${params.username}?${searchParams}`
    );
  },

  async updateComment(
    commentId: string,
    data: UpdateCommentData
  ): Promise<Comment> {
    return apiRequest<Comment>(`/comments/${commentId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  async deleteComment(commentId: string): Promise<void> {
    return apiRequest<void>(`/comments/${commentId}`, {
      method: "DELETE",
    });
  },
};
