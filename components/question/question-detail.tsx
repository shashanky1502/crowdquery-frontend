"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Navbar } from "@/components/layout/navbar";
import { questionApi } from "@/lib/api/questions";
import { commentApi } from "@/lib/api/comments";
import type { Question, Comment, Channel } from "@/types/api";
import {
  MessageSquare,
  Clock,
  User,
  ArrowLeft,
  Plus,
  ImageIcon,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { CommentCard } from "@/components/comment/comment-card";
import { CreateCommentDialog } from "@/components/comment/create-comment-dialog";
import { ReactionButton } from "@/components/reaction/reaction-button";
import { formatDistanceToNow } from "date-fns";
import { ReactionSummary } from "../reaction/ReactionSummary";
import { AvatarImage } from "@radix-ui/react-avatar";
import { channelApi } from "@/lib/api/channels";

interface QuestionDetailProps {
  questionId: string;
}

export function QuestionDetail({ questionId }: QuestionDetailProps) {
  const [channel, setChannel] = useState<Channel | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [loadingMoreComments, setLoadingMoreComments] = useState(false);
  const [hasMoreComments, setHasMoreComments] = useState(true);
  const [commentsOffset, setCommentsOffset] = useState(0);
  const [showCreateComment, setShowCreateComment] = useState(false);
  const { toast } = useToast();

  const LIMIT = 10;

  useEffect(() => {
    loadQuestion();
    loadComments();
  }, [questionId]);

  const loadQuestion = async () => {
    try {
      const data = await questionApi.getQuestion(questionId);
      setQuestion(data);
      if (data.channelCode) {
        const channelData = await channelApi.getChannelByCode(data.channelCode);
        setChannel(channelData);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load question",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async () => {
    setCommentsLoading(true);
    try {
      const data = await commentApi.getComments({
        questionId,
        limit: LIMIT,
        offset: 0,
      });
      setComments(data.data);
      setHasMoreComments(data.data.length === LIMIT);
      setCommentsOffset(LIMIT);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load comments",
        variant: "destructive",
      });
    } finally {
      setCommentsLoading(false);
    }
  };

  const loadMoreComments = async () => {
    setLoadingMoreComments(true);
    try {
      const data = await commentApi.getComments({
        questionId,
        limit: LIMIT,
        offset: commentsOffset,
      });
      setComments((prev) => [...prev, ...data.data]);
      setHasMoreComments(data.data.length === LIMIT);
      setCommentsOffset((prev) => prev + LIMIT);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load more comments",
        variant: "destructive",
      });
    } finally {
      setLoadingMoreComments(false);
    }
  };

  const handleCommentCreated = () => {
    loadComments();
    loadQuestion();
    setShowCreateComment(false);
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-32 mb-6"></div>
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                    <div>
                      <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-24"></div>
                    </div>
                  </div>
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-32 bg-gray-200 rounded"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="text-center py-12">
              <CardContent>
                <MessageSquare className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Question not found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  The question you're looking for doesn't exist or you don't
                  have access to it.
                </p>
                <Button asChild>
                  <Link href="/dashboard">Back to Dashboard</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6">
            <Link href={`/channel/${question.channelCode}`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to {question.channelName}
            </Link>
          </Button>

          {/* Question Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    {question.authorImageUrl ? (
                      <AvatarImage
                        src={question.authorImageUrl}
                        alt={question.authorAnonymousUsername}
                      />
                    ) : (
                      <AvatarFallback>
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div>
                    <Link href={`/profile/${question.authorAnonymousUsername}`}>
                      <p className="font-medium">
                        {question.authorAnonymousUsername}
                      </p>
                    </Link>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="h-3 w-3" />
                      {formatDistanceToNow(new Date(question.createdAt), {
                        addSuffix: true,
                      })}
                      {question.isEdited && (
                        <Badge variant="secondary" className="text-xs">
                          Edited
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <Badge variant="outline">{question.channelName}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed">{question.text}</p>
              </div>

              {/* Images */}
              {question.imageUrls.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {question.imageUrls.map((url, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={url || "/placeholder.svg"}
                        alt={`Question image ${index + 1}`}
                        className="w-full h-48 object-contain rounded-lg border"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all rounded-lg flex items-center justify-center">
                        <ImageIcon className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <ReactionSummary reactions={question.reactions} />

              {/* Actions */}
              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-4">
                  <ReactionButton
                    targetId={question.id}
                    targetType="QUESTION"
                    reactions={question.reactions}
                  />
                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                    <MessageSquare className="h-4 w-4" />
                    {question.commentCount} comments
                  </div>
                </div>
                <Button onClick={() => setShowCreateComment(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Comment
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Comments Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                Comments ({question.commentCount})
              </h2>
            </div>

            {commentsLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                        <div>
                          <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
                          <div className="h-3 bg-gray-200 rounded w-24"></div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : comments.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <MessageSquare className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    No comments yet
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Be the first to comment on this question!
                  </p>
                  <Button onClick={() => setShowCreateComment(true)}>
                    Add Comment
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {comments.map((comment) => (
                  <CommentCard
                    key={comment.id}
                    comment={comment}
                    channel={channel ?? undefined}
                    onReplyCreated={handleCommentCreated}
                    onCommentUpdated={() => loadComments()}
                    onCommentDeleted={() => loadComments()}
                  />
                ))}

                {/* Load More Comments Button */}
                {hasMoreComments && (
                  <div className="flex justify-center pt-6">
                    <Button
                      variant="outline"
                      onClick={loadMoreComments}
                      disabled={loadingMoreComments}
                      className="w-full max-w-xs"
                    >
                      {loadingMoreComments ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Loading...
                        </>
                      ) : (
                        "Load More Comments"
                      )}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <CreateCommentDialog
        open={showCreateComment}
        onOpenChange={setShowCreateComment}
        questionId={question.id}
        onCommentCreated={handleCommentCreated}
      />
    </>
  );
}
