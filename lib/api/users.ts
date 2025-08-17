import { apiRequest, apiUpload } from "./base";
import type { User } from "@/types/api";

interface UpdateUsernameData {
  anonymousUsername: string;
}

export const userApi = {
async getMe(): Promise<User> {
  const response = await fetch("https://crowdquery.centralindia.cloudapp.azure.com/user/me", {
    method: "GET",
    credentials: "include", // ensures cookies are sent
    headers: {
      "Accept": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data: User = await response.json();
  return data;
},

  async getUserByUsername(username: string): Promise<Omit<User, "email">> {
    return apiRequest<Omit<User, "email">>(`/user/${username}`);
  },

  async updateUsername(anonymousUsername: string): Promise<void> {
    return apiRequest<void>("/user/me/username", {
      method: "PUT",
      body: JSON.stringify({ anonymousUsername }),
    });
  },

  async uploadAvatar(formData: FormData): Promise<void> {
    return apiUpload<void>("/user/me/avatar", formData);
  },

  async checkUsername(username: string): Promise<boolean> {
    return apiRequest<boolean>(
      `/user/check-username?username=${encodeURIComponent(username)}`
    );
  },
};
