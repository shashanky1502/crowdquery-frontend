"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Navbar } from "@/components/layout/navbar";
import { channelApi } from "@/lib/api/channels";
import { questionApi } from "@/lib/api/questions";
import { pollApi } from "@/lib/api/polls";
import type { Channel, Question, Poll, ChannelMember } from "@/types/api";
import {
  MessageSquare,
  BarChart3,
  Users,
  Copy,
  User,
  Loader2,
  Crown,
  Calendar,
  Edit,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { CreateQuestionDialog } from "@/components/question/create-question-dialog";
import { CreatePollDialog } from "@/components/poll/create-poll-dialog";
import { QuestionCard } from "@/components/question/question-card";
import { PollCard } from "@/components/poll/poll-card";
import { formatDistanceToNow } from "date-fns";
import { EditChannelDialog } from "./EditChannelDialog";

export function ChannelContent({ channelCode }: { channelCode: string }) {
  const [channel, setChannel] = useState<Channel | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [pollsLoading, setPollsLoading] = useState(false);
  const [loadingMoreQuestions, setLoadingMoreQuestions] = useState(false);
  const [loadingMorePolls, setLoadingMorePolls] = useState(false);
  const [hasMoreQuestions, setHasMoreQuestions] = useState(true);
  const [hasMorePolls, setHasMorePolls] = useState(true);
  const [questionsOffset, setQuestionsOffset] = useState(0);
  const [pollsOffset, setPollsOffset] = useState(0);
  const [showCreateQuestion, setShowCreateQuestion] = useState(false);
  const [showCreatePoll, setShowCreatePoll] = useState(false);
  const [showMembersDialog, setShowMembersDialog] = useState(false);
  const [members, setMembers] = useState<ChannelMember[]>([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("questions");
  const [showEditChannel, setShowEditChannel] = useState(false);
  const { toast } = useToast();

  const LIMIT = 20;

  useEffect(() => {
    loadChannelData();
  }, [channelCode]);

  useEffect(() => {
    if (activeTab === "questions") {
      loadQuestions();
    } else if (activeTab === "polls") {
      loadPolls();
    }
  }, [activeTab, channelCode]);

  const loadChannelData = async () => {
    try {
      const channelData = await channelApi.getChannelByCode(channelCode);
      setChannel(channelData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load channel information",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadQuestions = async () => {
    setQuestionsLoading(true);
    try {
      const data = await questionApi.getQuestions({
        channelCode,
        limit: LIMIT,
        offset: 0,
      });
      setQuestions(data.data);
      setHasMoreQuestions(data.data.length === LIMIT);
      setQuestionsOffset(LIMIT);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load questions",
        variant: "destructive",
      });
    } finally {
      setQuestionsLoading(false);
    }
  };

  const loadMoreQuestions = async () => {
    setLoadingMoreQuestions(true);
    try {
      const data = await questionApi.getQuestions({
        channelCode,
        limit: LIMIT,
        offset: questionsOffset,
      });
      setQuestions((prev) => [...prev, ...data.data]);
      setHasMoreQuestions(data.data.length === LIMIT);
      setQuestionsOffset((prev) => prev + LIMIT);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load more questions",
        variant: "destructive",
      });
    } finally {
      setLoadingMoreQuestions(false);
    }
  };
  const handleQuestionUpdated = async (updatedQuestion?: Question) => {
    if (updatedQuestion) {
      setQuestions((prev) =>
        prev.map((q) => (q.id === updatedQuestion.id ? updatedQuestion : q))
      );
    } else {
      loadQuestions();
    }
  };

  const loadPolls = async () => {
    setPollsLoading(true);
    try {
      const data = await pollApi.getPolls({
        channelCode,
        limit: LIMIT,
        offset: 0,
      });
      setPolls(data.data);
      setHasMorePolls(data.data.length === LIMIT);
      setPollsOffset(LIMIT);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load polls",
        variant: "destructive",
      });
    } finally {
      setPollsLoading(false);
    }
  };

  const loadMorePolls = async () => {
    setLoadingMorePolls(true);
    try {
      const data = await pollApi.getPolls({
        channelCode,
        limit: LIMIT,
        offset: pollsOffset,
      });
      setPolls((prev) => [...prev, ...data.data]);
      setHasMorePolls(data.data.length === LIMIT);
      setPollsOffset((prev) => prev + LIMIT);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load more polls",
        variant: "destructive",
      });
    } finally {
      setLoadingMorePolls(false);
    }
  };

  const loadChannelMembers = async () => {
    setMembersLoading(true);
    try {
      const data = await channelApi.getChannelMembers(channelCode);
      setMembers(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load channel members",
        variant: "destructive",
      });
    } finally {
      setMembersLoading(false);
    }
  };

  const handleShowMembers = () => {
    setShowMembersDialog(true);
    loadChannelMembers();
  };

  const copyChannelCode = () => {
    navigator.clipboard.writeText(channelCode);
    toast({
      title: "Copied!",
      description: "Channel code copied to clipboard",
    });
  };

  const handleQuestionCreated = () => {
    loadQuestions();
    setShowCreateQuestion(false);
  };

  const handlePollCreated = () => {
    loadPolls();
    setShowCreatePoll(false);
  };

  const handleChannelUpdated = (updatedChannel: Channel) => {
    setChannel(updatedChannel);
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Main content skeleton */}
            <div className="flex-1 lg:min-w-0 order-2 lg:order-1">
              <div className="animate-pulse">
                <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-full mb-6"></div>
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-32 bg-gray-200 dark:bg-gray-700 rounded"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
            {/* Sidebar skeleton */}
            <div className="w-full lg:w-80 lg:flex-shrink-0 order-1 lg:order-2">
              <div className="animate-pulse">
                <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!channel) {
    return (
      <div>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <Card className="text-center py-12">
            <CardContent>
              <MessageSquare className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Channel not found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                The channel you're looking for doesn't exist or you don't have
                access to it.
              </p>
              <Button asChild>
                <Link href="/dashboard">Back to Dashboard</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 lg:px-8 py-8 ">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="flex-1 lg:min-w-0 order-2 lg:order-1">
            {/* Content Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger
                  value="questions"
                  className="flex items-center gap-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Questions</span>
                </TabsTrigger>
                <TabsTrigger value="polls" className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  <span>Polls</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="questions" className="mt-6">
                {questionsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <Card key={i} className="animate-pulse">
                        <CardHeader>
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                        </CardHeader>
                        <CardContent>
                          <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : questions.length === 0 ? (
                  <Card className="text-center py-12">
                    <CardContent>
                      <MessageSquare className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-semibold mb-2">
                        No questions yet
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Be the first to ask a question in this channel!
                      </p>
                      {!channel.readOnly && (
                        <Button onClick={() => setShowCreateQuestion(true)}>
                          Ask Question
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {questions.map((question) => (
                      <QuestionCard
                        key={question.id}
                        question={question}
                        channel={channel}
                        onQuestionDeleted={loadQuestions}
                        onQuestionUpdated={handleQuestionUpdated}
                      />
                    ))}

                    {/* Load More Questions Button */}
                    {hasMoreQuestions && (
                      <div className="flex justify-center pt-4">
                        <Button
                          variant="outline"
                          onClick={loadMoreQuestions}
                          disabled={loadingMoreQuestions}
                          className="w-full max-w-xs"
                        >
                          {loadingMoreQuestions ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Loading...
                            </>
                          ) : (
                            "Load More"
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="polls" className="mt-6">
                {pollsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <Card key={i} className="animate-pulse">
                        <CardHeader>
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                        </CardHeader>
                        <CardContent>
                          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : polls.length === 0 ? (
                  <Card className="text-center py-12">
                    <CardContent>
                      <BarChart3 className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-semibold mb-2">
                        No polls yet
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Create the first poll to gather opinions from the
                        community!
                      </p>
                      {!channel.readOnly && (
                        <Button onClick={() => setShowCreatePoll(true)}>
                          Create Poll
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {polls.map((poll) => (
                      <PollCard key={poll.id} poll={poll} onVoteUpdate={loadPolls}/>
                    ))}

                    {/* Load More Polls Button */}
                    {hasMorePolls && (
                      <div className="flex justify-center pt-4">
                        <Button
                          variant="outline"
                          onClick={loadMorePolls}
                          disabled={loadingMorePolls}
                          className="w-full max-w-xs"
                        >
                          {loadingMorePolls ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Loading...
                            </>
                          ) : (
                            "Load More"
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sticky Channel Sidebar */}
          <div className="w-full lg:w-80 lg:flex-shrink-0 order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <Card className="p-3 lg:p-6">
                <div className="space-y-3 lg:space-y-4">
                  {/* Mobile Horizontal Layout */}
                  <div className="flex lg:hidden items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      {channel.logoImageUrl && (
                        <img
                          src={channel.logoImageUrl || "/placeholder.svg"}
                          alt={channel.name}
                          className="h-10 w-10 rounded-full object-cover flex-shrink-0"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <h1 className="text-sm font-bold truncate">
                          {channel.name}
                        </h1>
                        {channel.channelCreator && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowEditChannel(true)}
                            className="h-5 w-5 p-0 flex-shrink-0"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                        )}
                        <div className="flex items-center gap-1">
                          <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-xs font-mono truncate">
                            {channel.channelCode}
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={copyChannelCode}
                            className="h-5 w-5 p-0 flex-shrink-0"
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                        {channel.readOnly && (
                          <Badge variant="destructive" className="text-xs mt-1">
                            Read Only
                          </Badge>
                        )}
                      </div>
                    </div>

                    {(!channel.readOnly || channel.channelCreator) && (
                      <div className="flex gap-1 flex-col">
                        <Button
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => setShowCreateQuestion(true)}
                        >
                          <MessageSquare className="h-3 w-3" />
                          Ask Question
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => setShowCreatePoll(true)}
                        >
                          <BarChart3 className="h-3 w-3" />
                          Create Poll
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={handleShowMembers}
                        >
                          <Users className="h-3 w-3" />
                          Members
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden lg:block">
                    {/* Channel Info */}
                    <div className="text-center">
                      {channel.logoImageUrl && (
                        <img
                          src={channel.logoImageUrl || "/placeholder.svg"}
                          alt={channel.name}
                          className="h-20 w-20 rounded-full object-cover mx-auto mb-4"
                        />
                      )}
                      <h1 className="text-xl font-bold mb-2 break-words">
                        {channel.name}
                      </h1>
                      {channel.channelCreator && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowEditChannel(true)}
                          className="h-8 w-8 p-0"
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                      )}
                      <div className="flex items-center justify-center gap-2 mb-2 flex-wrap">
                        <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono break-all">
                          {channel.channelCode}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={copyChannelCode}
                          className="h-8 w-8 p-0"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                      {channel.readOnly && (
                        <Badge variant="destructive" className="">
                          Read Only
                        </Badge>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2 mt-4">
                      {(!channel.readOnly || channel.channelCreator) && (
                        <>
                          <Button
                            className="w-full"
                            onClick={() => setShowCreateQuestion(true)}
                          >
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Ask Question
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full"
                            onClick={() => setShowCreatePoll(true)}
                          >
                            <BarChart3 className="h-4 w-4 mr-2" />
                            Create Poll
                          </Button>
                        </>
                      )}
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={handleShowMembers}
                      >
                        <Users className="h-4 w-4 mr-2" />
                        View Members
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <CreateQuestionDialog
        open={showCreateQuestion}
        onOpenChange={setShowCreateQuestion}
        channelCode={channelCode}
        onQuestionCreated={handleQuestionCreated}
      />
      <CreatePollDialog
        open={showCreatePoll}
        onOpenChange={setShowCreatePoll}
        channelCode={channelCode}
        onPollCreated={handlePollCreated}
      />
      <EditChannelDialog
        open={showEditChannel}
        onOpenChange={setShowEditChannel}
        channel={channel}
        onChannelUpdated={handleChannelUpdated}
      />

      {/* Channel Members Dialog */}
      <Dialog open={showMembersDialog} onOpenChange={setShowMembersDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Channel Members
            </DialogTitle>
            <DialogDescription>Members of {channel.name}</DialogDescription>
          </DialogHeader>

          <div className="max-h-96 overflow-y-auto">
            {membersLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span className="ml-2">Loading members...</span>
              </div>
            ) : members.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No members found
              </div>
            ) : (
              <div className="space-y-3">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 p-3 rounded-lg border"
                  >
                    <Avatar className="h-10 w-10">
                      {member.avatarUrl ? (
                        <AvatarImage
                          src={member.avatarUrl}
                          alt={member.anonymousUsername}
                        />
                      ) : (
                        <AvatarFallback>
                          <User className="h-5 w-5" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Link href={`/profile/${member.anonymousUsername}`}>
                          <p className="font-medium text-sm truncate">
                            {member.anonymousUsername}
                          </p>
                        </Link>
                        {member.creator && (
                          <Badge
                            variant="secondary"
                            className="text-xs bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                          >
                            <Crown className="h-3 w-3 mr-1" />
                            Creator
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="h-3 w-3" />
                        {member.joinedAt
                          ? `Joined ${formatDistanceToNow(
                              new Date(member.joinedAt),
                              { addSuffix: true }
                            )}`
                          : "Join date unknown"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-between items-center pt-4 border-t">
            <span className="text-sm text-gray-500">
              {members.length} member{members.length !== 1 ? "s" : ""}
            </span>
            <Button
              variant="outline"
              onClick={() => setShowMembersDialog(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
