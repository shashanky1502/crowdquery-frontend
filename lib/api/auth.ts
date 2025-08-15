import { apiRequest } from "./base"
import type { User } from "@/types/api"

export const authApi = {
  async getMe(): Promise<User> {
    return apiRequest<User>("/auth/me")
  },

  async logout(): Promise<{ message: string }> {
    return apiRequest<{ message: string }>("/auth/logout", {
      method: "POST",
    })
  },

  async refreshToken(): Promise<{ message: string }> {
    return apiRequest<{ message: string }>("/auth/refresh", {
      method: "POST",
    })
  },
}
