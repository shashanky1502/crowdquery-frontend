export interface User {
  id: string;
  email: string;
  anonymousUsername: string;
  avatarUrl: string;
  role: "USER" | "ADMIN";
}

export interface Channel {
  id: string;
  name: string;
  channelCode: string;
  logoImageUrl: string;
  readOnly: boolean;
  channelCreator: boolean;
}

export interface ChannelMember {
  id: string;
  anonymousUsername: string;
  avatarUrl: string;
  role: "MODERATOR" | "PARTICIPANT";
  joinedAt: string | null;
  creator: boolean;
}

export interface Question {
  id: string;
  text: string;
  channelCode: string;
  channelName: string;
  authorAnonymousUsername: string;
  authorImageUrl: string;
  status: "ACTIVE" | "FLAGGED" | "DELETED";
  imageUrls: string[];
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
  commentCount: number;
  owner: boolean;
  reactions: ReactionSummary;
}

export interface Comment {
  id: string;
  text: string;
  parentQuestionId: string;
  parentCommentId?: string;
  authorAnonymousUsername: string;
  authorImageUrl: string;
  status: "ACTIVE" | "FLAGGED" | "DELETED";
  createdAt: string;
  updatedAt: string;
  owner: boolean;
  commentLevel: number;
  replyCount: number;
  edited: boolean;
  reactions: ReactionSummary;
}

export interface Poll {
  id: string;
  question: string;
  channelCode: string;
  authorAnonymousUsername: string;
  authorImageUrl: string;
  status: "ACTIVE" | "EXPIRED";
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
  isOwner: boolean;
  canVote: boolean;
  totalVotes: number;
  userVote?: string;
  options: PollOption[];
  reactions: ReactionSummary;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

export interface ReactionSummary {
  reactions: Record<
    string,
    {
      count: number;
      users: Array<{
        userAnonymousUsername: string;
        userImageUrl: string;
        reactedAt: string;
        isCurrentUser: boolean;
      }>;
    }
  >;
  userReaction?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    limit: number;
    offset: number;
    total: number;
    hasMore: boolean;
  };
}

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}
