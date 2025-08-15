import { apiRequest, apiUpload } from "./base";
import type { Question, PaginatedResponse } from "@/types/api";

interface GetQuestionsParams {
  channelCode: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDir?: "asc" | "desc";
}

interface GetUserQuestionsParams {
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDir?: "asc" | "desc";
}

interface CreateQuestionData {
  text: string;
  channelCode: string;
  images?: File[];
}

interface UpdateQuestionData {
  text: string;
  channelCode: string;
  images?: File[];
  existingImageUrls?: string[];
  removedImageUrls?: string[];
}

export const questionApi = {
  async createQuestion(data: CreateQuestionData): Promise<Question> {
    const formData = new FormData();
    formData.append("text", data.text);
    formData.append("channelCode", data.channelCode);

    if (data.images) {
      data.images.forEach((image) => {
        formData.append("images", image);
      });
    }

    return apiUpload<Question>("/questions", formData);
  },

  async getQuestions(
    params: GetQuestionsParams
  ): Promise<PaginatedResponse<Question>> {
    const searchParams = new URLSearchParams({
      channelCode: params.channelCode,
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      sortBy: params.sortBy || "createdAt",
      sortDir: params.sortDir || "desc",
    });

    return apiRequest<PaginatedResponse<Question>>(
      `/questions?${searchParams}`
    );
  },

  async getQuestion(questionId: string): Promise<Question> {
    return apiRequest<Question>(`/questions/${questionId}`);
  },

  async getUserQuestions(
    params: GetUserQuestionsParams
  ): Promise<PaginatedResponse<Question>> {
    const searchParams = new URLSearchParams({
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      sortBy: params.sortBy || "createdAt",
      sortDir: params.sortDir || "desc",
    });

    return apiRequest<PaginatedResponse<Question>>(
      `/questions/me?${searchParams}`
    );
  },

  async getQuestionsByUser(
    username: string,
    params: GetUserQuestionsParams
  ): Promise<PaginatedResponse<Question>> {
    const searchParams = new URLSearchParams({
      limit: (params.limit || 20).toString(),
      offset: (params.offset || 0).toString(),
      sortBy: params.sortBy || "createdAt",
      sortDir: params.sortDir || "desc",
    });

    return apiRequest<PaginatedResponse<Question>>(
      `/questions/user/${username}?${searchParams}`
    );
  },

  async updateQuestion(
    questionId: string,
    data: UpdateQuestionData
  ): Promise<Question> {
    const formData = new FormData();

    formData.append("text", data.text);
    formData.append("channelCode", data.channelCode);

    // Add existing image URLs to keep
    if (data.existingImageUrls && data.existingImageUrls.length > 0) {
      data.existingImageUrls.forEach((url) => {
        formData.append("existingImageUrls", url);
      });
    }

    // Add removed image URLs
    if (data.removedImageUrls && data.removedImageUrls.length > 0) {
      data.removedImageUrls.forEach((url) => {
        formData.append("removedImageUrls", url);
      });
    }

    // Add new images
    if (data.images && data.images.length > 0) {
      data.images.forEach((image) => {
        formData.append("images", image);
      });
    }

    return apiUpload<Question>(`/questions/${questionId}`, formData, {
      method: "PUT",
    });
  },

  async deleteQuestion(questionId: string): Promise<void> {
    await apiRequest<void>(`/questions/${questionId}`, { method: "DELETE" });
  },
};
