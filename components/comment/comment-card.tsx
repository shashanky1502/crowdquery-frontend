"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Comment, Channel } from "@/types/api";
import {
  MessageCircle,
  Clock,
  User,
  Reply,
  MoreVertical,
  ChevronDown,
  ChevronRight,
  Loader2,
  Edit,
  Trash2,
} from "lucide-react";
import { ReactionButton } from "@/components/reaction/reaction-button";
import { CreateCommentDialog } from "@/components/comment/create-comment-dialog";
import { formatDistanceToNow } from "date-fns";
import { ReactionSummary } from "../reaction/ReactionSummary";
import { AvatarImage } from "@radix-ui/react-avatar";
import { commentApi } from "@/lib/api/comments";
import { useToast } from "@/hooks/use-toast";
import { EditCommentDialog } from "./EditCommentDialog";
import Link from "next/link";

interface CommentCardProps {
  comment: Comment;
  showQuestion?: boolean;
  channel?: Channel;
  onReplyCreated?: () => void;
  onCommentUpdated?: () => void;
  onCommentDeleted?: () => void;
}

export function CommentCard({
  comment,
  showQuestion = false,
  channel,
  onReplyCreated,
  onCommentUpdated,
  onCommentDeleted,
}: CommentCardProps) {
  const [showReplyDialog, setShowReplyDialog] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [replies, setReplies] = useState<Comment[]>([]);
  const [repliesLoading, setRepliesLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  const canEdit = comment.owner;
  const canDelete = comment.owner || channel?.channelCreator;

  const handleReplyCreated = () => {
    onReplyCreated?.();
    setShowReplyDialog(false);

    if (showReplies) {
      loadReplies();
    }
  };

  const loadReplies = async () => {
    if (repliesLoading) return;

    setRepliesLoading(true);
    try {
      const data = await commentApi.getReplies({
        commentId: comment.id,
        limit: 20,
        offset: 0,
        sortBy: "createdAt",
        sortDir: "asc",
      });
      setReplies(data.data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load replies",
        variant: "destructive",
      });
    } finally {
      setRepliesLoading(false);
    }
  };

  const toggleReplies = () => {
    if (!showReplies && replies.length === 0) {
      loadReplies();
    }
    setShowReplies(!showReplies);
  };

  const handleNestedReplyCreated = () => {
    // Reload replies when a nested reply is created
    if (showReplies) {
      loadReplies();
    }
  };

  const handleEdit = () => {
    setShowEditDialog(true);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await commentApi.deleteComment(comment.id);
      toast({
        title: "Success",
        description: "Comment deleted successfully",
      });
      onCommentDeleted?.();
      setShowDeleteDialog(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete comment",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleNestedCommentUpdated = () => {
    // Reload replies when a nested comment is updated
    if (showReplies) {
      loadReplies();
    }
  };

  const handleNestedCommentDeleted = () => {
    // Reload replies when a nested comment is deleted
    if (showReplies) {
      loadReplies();
    }
  };

  return (
    <>
      <Card
        className={`${
          comment.commentLevel > 0 ? "ml-8 border-l-2 border-blue-200" : ""
        }`}
      >
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                {comment.authorImageUrl ? (
                  <AvatarImage
                    src={comment.authorImageUrl}
                    alt={comment.authorAnonymousUsername}
                  />
                ) : (
                  <AvatarFallback>
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                )}
              </Avatar>
              <div>
                <Link href={`/profile/${comment.authorAnonymousUsername}`}>
                  <p className="font-medium text-sm">
                    {comment.authorAnonymousUsername}
                  </p>
                </Link>
                <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                  <Clock className="h-3 w-3" />
                  {formatDistanceToNow(new Date(comment.createdAt), {
                    addSuffix: true,
                  })}
                  {comment.edited && (
                    <Badge variant="secondary" className="text-xs">
                      Edited
                    </Badge>
                  )}
                  {comment.commentLevel > 0 && (
                    <Badge variant="outline" className="text-xs">
                      Reply
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Three Dot Menu */}
            {(canEdit || canDelete) && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {canEdit && (
                    <DropdownMenuItem onClick={handleEdit}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Comment
                    </DropdownMenuItem>
                  )}
                  {canDelete && (
                    <DropdownMenuItem
                      onClick={() => setShowDeleteDialog(true)}
                      className="text-red-600 focus:text-red-600"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Comment
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-sm leading-relaxed p-2">{comment.text}</p>
          </div>

          <ReactionSummary reactions={comment.reactions} />

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <ReactionButton
                targetId={comment.id}
                targetType="COMMENT"
                reactions={comment.reactions}
              />
              {comment.replyCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleReplies}
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                >
                  {repliesLoading ? (
                    <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  ) : showReplies ? (
                    <ChevronDown className="h-3 w-3 mr-1" />
                  ) : (
                    <ChevronRight className="h-3 w-3 mr-1" />
                  )}
                  <MessageCircle className="h-3 w-3 mr-1" />
                  {comment.replyCount}{" "}
                  {comment.replyCount === 1 ? "reply" : "replies"}
                </Button>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowReplyDialog(true)}
            >
              <Reply className="h-4 w-4 mr-1" />
              Reply
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Nested Replies */}
      {showReplies && (
        <div className="ml-4 space-y-4">
          {replies.map((reply) => (
            <CommentCard
              key={reply.id}
              comment={reply}
              channel={channel}
              onReplyCreated={handleNestedReplyCreated}
              onCommentUpdated={handleNestedCommentUpdated}
              onCommentDeleted={handleNestedCommentDeleted}
            />
          ))}
        </div>
      )}

      {/* Edit Comment Dialog */}
      <EditCommentDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        comment={comment}
        onCommentUpdated={() => {
          onCommentUpdated?.();
          setShowEditDialog(false);
        }}
      />

      {/* Reply Dialog */}
      <CreateCommentDialog
        open={showReplyDialog}
        onOpenChange={setShowReplyDialog}
        questionId={comment.parentQuestionId}
        parentCommentId={comment.id}
        onCommentCreated={handleReplyCreated}
        isReply
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Comment</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this comment? This action cannot
              be undone and all replies will be lost.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Comment
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
