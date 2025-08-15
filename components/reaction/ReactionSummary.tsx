"use client";

import { use, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ReactionSummary as ReactionSummaryType } from "@/types/api";
import { User } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";

interface ReactionSummaryProps {
  reactions: ReactionSummaryType;
}

export function ReactionSummary({ reactions }: ReactionSummaryProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalReactions = Object.values(reactions.reactions).reduce(
    (sum, reaction) => sum + reaction.count,
    0
  );
  const reactionEntries = Object.entries(reactions.reactions).sort(
    (a, b) => b[1].count - a[1].count
  );

  const [hasUserReacted, setHasUserReacted] = useState(
    reactions.userReaction !== null
  );

  if (totalReactions === 0) return null;

  const getReactionText = () => {
    if (hasUserReacted) {
      if (totalReactions === 1) {
        return "You";
      } else {
        return `You and ${totalReactions - 1} other${
          totalReactions - 1 > 1 ? "s" : ""
        }`;
      }
    } else {
      return `${totalReactions} reaction${totalReactions > 1 ? "s" : ""}`;
    }
  };

  // Get all users across all reactions for "All" tab
  const getAllUsers = () => {
    const allUsers: Array<{
      userAnonymousUsername: string;
      userImageUrl?: string;
      reactedAt: string;
      isCurrentUser: boolean;
      emoji: string;
    }> = [];

    reactionEntries.forEach(([emoji, data]) => {
      if (data.users) {
        data.users.forEach((user) => {
          allUsers.push({
            ...user,
            emoji,
          });
        });
      } else {
        // Fallback if users data is not available
        for (let i = 0; i < data.count; i++) {
          allUsers.push({
            userAnonymousUsername: `Anonymous User ${i + 1}`,
            reactedAt: new Date().toISOString(),
            isCurrentUser: false,
            emoji,
          });
        }
      }
    });

    // Sort by reaction time (most recent first)
    return allUsers.sort(
      (a, b) =>
        new Date(b.reactedAt).getTime() - new Date(a.reactedAt).getTime()
    );
  };

  return (
    <>
      <div className="flex items-center gap-2">
        {/* Reaction Icons */}
        <div className="flex -space-x-1">
          {reactionEntries.slice(0, 3).map(([emoji], index) => (
            <div
              key={emoji}
              className="flex items-center justify-center w-5 h-5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-full text-xs shadow-sm"
              style={{ zIndex: 10 - index }}
            >
              {emoji}
            </div>
          ))}
          {reactionEntries.length > 3 && (
            <div className="flex items-center justify-center w-5 h-5 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400 shadow-sm">
              +{reactionEntries.length - 3}
            </div>
          )}
        </div>

        {/* Reaction Text */}
        <Button
          variant="ghost"
          size="sm"
          className="h-auto p-0 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-transparent hover:underline"
          onClick={() => setIsModalOpen(true)}
        >
          {getReactionText()}
        </Button>
      </div>

      {/* Reaction Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[600px] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Reactions</DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="all" className="">
            <TabsList className="flex  gap-2 justify-normal h-auto p-1">
              {/* All Tab */}
              <TabsTrigger value="all" className="flex items-center gap-2">
                <span>All</span>
                <Badge variant="secondary" className="text-xs">
                  {totalReactions}
                </Badge>
              </TabsTrigger>

              {/* Individual Emoji Tabs */}
              {reactionEntries.map(([emoji, data]) => (
                <TabsTrigger
                  key={emoji}
                  value={emoji}
                  className="flex items-center gap-1"
                >
                  <span>{emoji}</span>
                  <Badge variant="secondary" className="text-xs">
                    {data.count}
                  </Badge>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* All Users Tab Content */}
            <TabsContent value="all" className="mt-4">
              <div className="space-y-2 overflow-y-auto max-h-[400px] pr-2">
                {getAllUsers().map((user, index) => (
                  <div key={index} className="flex items-center gap-3 py-2">
                    <Avatar className="h-8 w-8">
                      {user.userImageUrl ? (
                        <img
                          src={user.userImageUrl}
                          alt={user.userAnonymousUsername}
                          className="h-full w-full rounded-full object-cover"
                        />
                      ) : (
                        <AvatarFallback className="text-xs bg-gray-100 dark:bg-gray-700">
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Link href={`/profile/${user.userAnonymousUsername}`}>
                          <span className="text-sm font-medium truncate">
                            {user.userAnonymousUsername}
                          </span>
                        </Link>
                        {user.isCurrentUser && (
                          <Badge variant="outline" className="text-xs">
                            You
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDistanceToNow(new Date(user.reactedAt), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                    <div className="text-lg">{user.emoji}</div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Individual Emoji Tab Contents */}
            {reactionEntries.map(([emoji, data]) => (
              <TabsContent key={emoji} value={emoji} className="mt-4">
                <div className="space-y-2 overflow-y-auto max-h-[400px] pr-2">
                  {data.users?.map((user, index) => (
                    <div key={index} className="flex items-center gap-3 py-2">
                      <Avatar className="h-8 w-8">
                        {user.userImageUrl ? (
                          <img
                            src={user.userImageUrl}
                            alt={user.userAnonymousUsername}
                            className="h-full w-full rounded-full object-cover"
                          />
                        ) : (
                          <AvatarFallback className="text-xs bg-gray-100 dark:bg-gray-700">
                            <User className="h-4 w-4" />
                          </AvatarFallback>
                        )}
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium truncate">
                            {user.userAnonymousUsername}
                          </span>
                          {user.isCurrentUser && (
                            <Badge variant="outline" className="text-xs">
                              You
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {formatDistanceToNow(new Date(user.reactedAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>
                    </div>
                  )) ||
                    // Fallback if users data is not available
                    Array.from({ length: data.count }, (_, i) => (
                      <div key={i} className="flex items-center gap-3 py-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs bg-gray-100 dark:bg-gray-700">
                            <User className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Anonymous User {i + 1}
                        </span>
                      </div>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </DialogContent>
      </Dialog>
    </>
  );
}
