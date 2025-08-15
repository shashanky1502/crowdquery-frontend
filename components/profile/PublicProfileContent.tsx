"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User, MessageCircle, ArrowLeft } from "lucide-react";
import { QuestionCard } from "@/components/question/question-card";
import { CommentCard } from "@/components/comment/comment-card";
import { userApi } from "@/lib/api/users";
import { questionApi } from "@/lib/api/questions";
import { commentApi } from "@/lib/api/comments";
import { useToast } from "@/hooks/use-toast";
import type { User as UserType, Question, Comment } from "@/types/api";
import { PublicProfileSkeleton } from "./PublicProfileSkeleton";

interface PublicProfileContentProps {
  username: string;
}

export function PublicProfileContent({ username }: PublicProfileContentProps) {
  const [user, setUser] = useState<Omit<UserType, "email"> | null>(null);
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  const [loadingMoreQuestions, setLoadingMoreQuestions] = useState(false);
  const [loadingMoreComments, setLoadingMoreComments] = useState(false);
  const [hasMoreQuestions, setHasMoreQuestions] = useState(true);
  const [hasMoreComments, setHasMoreComments] = useState(true);
  const [questionsOffset, setQuestionsOffset] = useState(0);
  const [commentsOffset, setCommentsOffset] = useState(0);
  const { toast } = useToast();
  const router = useRouter();

  const LIMIT = 20;

  useEffect(() => {
    loadUserProfile();
    loadUserQuestions();
    loadUserComments();
  }, [username]);

  const loadUserProfile = async () => {
    try {
      setLoading(true);
      const userData = await userApi.getUserByUsername(username);
      setUser(userData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load user profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadUserQuestions = async (offset = 0, append = false) => {
    try {
      if (append) {
        setLoadingMoreQuestions(true);
      } else {
        setLoadingQuestions(true);
      }

      const response = await questionApi.getQuestionsByUser(
        username,
        {
          limit: LIMIT,
          offset,
          sortBy: "createdAt",
          sortDir: "desc",
        }
      );

      if (append) {
        setQuestions((prev) => [...prev, ...response.data]);
      } else {
        setQuestions(response.data);
      }

      setHasMoreQuestions(response.pagination.hasMore);
      setQuestionsOffset(offset + LIMIT);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load questions",
        variant: "destructive",
      });
    } finally {
      setLoadingQuestions(false);
      setLoadingMoreQuestions(false);
    }
  };

  const loadUserComments = async (offset = 0, append = false) => {
    try {
      if (append) {
        setLoadingMoreComments(true);
      } else {
        setLoadingComments(true);
      }

      const response = await commentApi.getCommentsByUser({
        username,
        limit: LIMIT,
        offset,
        sortBy: "createdAt",
        sortDir: "desc",
      });

      if (append) {
        setComments((prev) => [...prev, ...response.data]);
      } else {
        setComments(response.data);
      }

      setHasMoreComments(response.pagination.hasMore);
      setCommentsOffset(offset + LIMIT);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load comments",
        variant: "destructive",
      });
    } finally {
      setLoadingComments(false);
      setLoadingMoreComments(false);
    }
  };

  const handleLoadMoreQuestions = () => {
    loadUserQuestions(questionsOffset, true);
  };

  const handleLoadMoreComments = () => {
    loadUserComments(commentsOffset, true);
  };

  if (loading) {
    return <PublicProfileSkeleton />;
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">User Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            The user you're looking for doesn't exist.
          </p>
          <Button onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {/* Profile Header */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Public Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Avatar Section */}
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20">
                {user.avatarUrl ? (
                  <AvatarImage
                    src={user.avatarUrl}
                    alt={user.anonymousUsername}
                  />
                ) : (
                  <AvatarFallback>
                    <User className="h-8 w-8" />
                  </AvatarFallback>
                )}
              </Avatar>
              <div>
                <h2 className="text-xl font-semibold mb-2">
                  @{user.anonymousUsername}
                </h2>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Tabs */}
        <Tabs defaultValue="questions" className="space-y-6">
          <TabsList className="w-full">
            <TabsTrigger value="questions" className="flex-1">
              Questions
            </TabsTrigger>
            <TabsTrigger value="comments" className="flex-1">
              Comments
            </TabsTrigger>
          </TabsList>

          <TabsContent value="questions" className="space-y-4">
            {loadingQuestions ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : questions.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <MessageCircle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Questions Yet</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    This user hasn't posted any questions yet.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <>
                {questions.map((question) => (
                  <QuestionCard key={question.id} question={question} />
                ))}
                {hasMoreQuestions && (
                  <div className="text-center">
                    <Button
                      variant="outline"
                      onClick={handleLoadMoreQuestions}
                      disabled={loadingMoreQuestions}
                    >
                      {loadingMoreQuestions ? "Loading..." : "Load More"}
                    </Button>
                  </div>
                )}
              </>
            )}
          </TabsContent>

          <TabsContent value="comments" className="space-y-4">
            {loadingComments ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : comments.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <MessageCircle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Comments Yet</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    This user hasn't posted any comments yet.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <>
                {comments.map((comment) => (
                  <CommentCard
                    key={comment.id}
                    comment={comment}
                    showQuestion
                  />
                ))}
                {hasMoreComments && (
                  <div className="text-center">
                    <Button
                      variant="outline"
                      onClick={handleLoadMoreComments}
                      disabled={loadingMoreComments}
                    >
                      {loadingMoreComments ? "Loading..." : "Load More"}
                    </Button>
                  </div>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
