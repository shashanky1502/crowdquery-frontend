"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import type { Poll } from "@/types/api";
import { BarChart3, Clock, User, Vote, CheckCircle } from "lucide-react";
import { pollApi } from "@/lib/api/polls";
import { ReactionButton } from "@/components/reaction/reaction-button";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import { ReactionSummary } from "../reaction/ReactionSummary";
import { AvatarImage } from "@radix-ui/react-avatar";
import Link from "next/link";

interface PollCardProps {
  poll: Poll;
  onVoteUpdate?: () => void;
}

export function PollCard({ poll, onVoteUpdate }: PollCardProps) {
  const [selectedOption, setSelectedOption] = useState<string>(
    poll.userVote || ""
  );
  const [voting, setVoting] = useState(false);
  const { toast } = useToast();

  const isExpired = new Date(poll.expiresAt) < new Date();
  const canVote = poll.canVote && !isExpired;

  const handleVote = async (optionId: string) => {
    if (!canVote || voting) return;

    setVoting(true);
    try {
      if (poll.userVote) {
        if (poll.userVote === optionId) {
          // Remove vote if clicking same option
          await pollApi.removeVote(poll.id);
          setSelectedOption("");
        } else {
          // Update vote
          await pollApi.updateVote(poll.id, { pollOptionId: optionId });
          setSelectedOption(optionId);
        }
      } else {
        // Add new vote
        await pollApi.votePoll(poll.id, { pollOptionId: optionId });
        setSelectedOption(optionId);
      }

      onVoteUpdate?.();
      toast({
        title: "Success",
        description: "Vote updated successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update vote",
        variant: "destructive",
      });
    } finally {
      setVoting(false);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              {poll.authorImageUrl ? (
                <AvatarImage
                  src={poll.authorImageUrl}
                  alt={poll.authorAnonymousUsername}
                />
              ) : (
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              )}
            </Avatar>
            <div>
              <Link href={`/profile/${poll.authorAnonymousUsername}`}>
                <p className="font-medium">{poll.authorAnonymousUsername}</p>
              </Link>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Clock className="h-3 w-3" />
                {formatDistanceToNow(new Date(poll.createdAt), {
                  addSuffix: true,
                })}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isExpired ? (
              <Badge variant="destructive">Expired</Badge>
            ) : (
              <Badge variant="secondary">
                Expires{" "}
                {formatDistanceToNow(new Date(poll.expiresAt), {
                  addSuffix: true,
                })}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="prose dark:prose-invert max-w-none">
          <h3 className="text-lg font-semibold mb-4">{poll.question}</h3>
        </div>

        {/* Poll Options */}
        <div className="space-y-3">
          {poll.options.map((option) => {
            const isSelected = selectedOption === option.id;
            const hasVoted = !!poll.userVote;

            return (
              <div key={option.id} className="space-y-2">
                <Button
                  variant={isSelected ? "default" : "outline"}
                  className="w-full justify-between h-auto p-4"
                  onClick={() => handleVote(option.id)}
                  disabled={!canVote || voting}
                >
                  <div className="flex items-center gap-2">
                    {isSelected && <CheckCircle className="h-4 w-4" />}
                    <span>{option.text}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{option.votes} votes</span>
                    {hasVoted && (
                      <span className="text-sm">({option.percentage}%)</span>
                    )}
                  </div>
                </Button>
                {hasVoted && (
                  <Progress value={option.percentage} className="h-2" />
                )}
              </div>
            );
          })}
        </div>

        {/* Poll Stats */}
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <Vote className="h-4 w-4" />
            {poll.totalVotes} total votes
          </div>
          {!canVote && !isExpired && <span>You cannot vote on this poll</span>}
        </div>

        <ReactionSummary reactions={poll.reactions} />

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <ReactionButton
            targetId={poll.id}
            targetType="POLL"
            reactions={poll.reactions}
          />
          <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
            <BarChart3 className="h-4 w-4" />
            Poll
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
