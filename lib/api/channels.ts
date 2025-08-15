import { apiRequest, apiUpload } from "./base";
import type { Channel, ChannelMember } from "@/types/api";

export const channelApi = {
  async createChannel(data: {
    name: string;
    logoImageUrl?: string;
    logoImage?: File;
  }): Promise<Channel> {
    const formData = new FormData();

    // Add the channel name
    formData.append("name", data.name);

    // Add logo URL if provided (and no file is being uploaded)
    if (data.logoImageUrl && !data.logoImage) {
      formData.append("logoImageUrl", data.logoImageUrl);
    }

    // Add logo image if provided
    if (data.logoImage) {
      formData.append("logoImage", data.logoImage);
    }

    return apiUpload<Channel>("/channels", formData, {
      method: "POST",
    });
  },

  async joinChannel(channelCode: string): Promise<void> {
    return apiRequest<void>(`/channels/join?channelCode=${channelCode}`, {
      method: "POST",
    });
  },

  async leaveChannel(channelId: string): Promise<void> {
    return apiRequest<void>(`/channels/${channelId}/leave`, {
      method: "POST",
    });
  },

  async deleteChannel(channelCode: string): Promise<void> {
    return apiRequest<void>(`/channels/code/${channelCode}`, {
      method: "DELETE",
    });
  },

  async getJoinedChannels(): Promise<Channel[]> {
    return apiRequest<Channel[]>("/channels/joined");
  },

  async getChannelByCode(channelCode: string): Promise<Channel> {
    return apiRequest<Channel>(`/channels/code/${channelCode}`);
  },

  async getChannelMembers(channelCode: string): Promise<ChannelMember[]> {
    return apiRequest<ChannelMember[]>(`/channels/code/${channelCode}/members`);
  },

  async updateChannel(
    channelCode: string,
    data: { 
      newName: string; 
      readOnly: boolean; 
      logoImage?: File;
    }
  ): Promise<Channel> {
    const formData = new FormData();
    
    formData.append("newName", data.newName);
    formData.append("readOnly", data.readOnly.toString());
    
    if (data.logoImage) {
      formData.append("logoImage", data.logoImage);
    }

    return apiUpload<Channel>(`/channels/code/${channelCode}`, formData, {
      method: "PATCH",
    });
  },
};
