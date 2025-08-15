"use client";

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
import type { Question, Channel } from "@/types/api";
import {
  MessageSquare,
  Clock,
  User,
  MoreVertical,
  Edit,
  Trash2,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { ReactionButton } from "@/components/reaction/reaction-button";
import { formatDistanceToNow } from "date-fns";
import { ImageCarousel } from "./ImageCarousel";
import { useState } from "react";
import { ReactionSummary } from "../reaction/ReactionSummary";
import { AvatarImage } from "@radix-ui/react-avatar";
import { questionApi } from "@/lib/api/questions";
import { useToast } from "@/hooks/use-toast";
import { EditQuestionDialog } from "./EditQuestionDialog";

interface QuestionCardProps {
  question: Question;
  showChannel?: boolean;
  channel?: Channel;
  onQuestionUpdated?: (updatedQuestion?: Question) => void;
  onQuestionDeleted?: () => void;
}

export function QuestionCard({
  question,
  showChannel = false,
  channel,
  onQuestionUpdated,
  onQuestionDeleted,
}: QuestionCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  // Determine if user can edit or delete
  const canEdit = question.owner;
  const canDelete = question.owner || channel?.channelCreator;

  const handleEdit = () => {
    setShowEditDialog(true);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await questionApi.deleteQuestion(question.id);
      toast({
        title: "Success",
        description: "Question deleted successfully",
      });
      onQuestionDeleted?.();
      setShowDeleteDialog(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete question",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Card className="hover:shadow-md transition-shadow">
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

            <div className="flex items-center gap-2">
              {showChannel && (
                <Badge variant="outline">{question.channelName}</Badge>
              )}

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
                        Edit Question
                      </DropdownMenuItem>
                    )}
                    {canDelete && (
                      <DropdownMenuItem
                        onClick={() => setShowDeleteDialog(true)}
                        className="text-red-600 focus:text-red-600"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Question
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="prose dark:prose-invert max-w-none">
            <p className="line-clamp-3">{question.text}</p>
          </div>

          {/* Image Carousel */}
          {question.imageUrls.length > 0 && (
            <ImageCarousel images={question.imageUrls} />
          )}
          <ReactionSummary reactions={question.reactions} />

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <ReactionButton
                targetId={question.id}
                targetType="QUESTION"
                reactions={question.reactions}
              />
              <Link href={`/question/${question.id}`}>
                <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                  <MessageSquare className="h-4 w-4" />
                  {question.commentCount} Comment
                </div>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit Question Dialog */}
      <EditQuestionDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        question={question}
        onQuestionUpdated={(updatedQuestion) => {
          onQuestionUpdated?.();
          setShowEditDialog(false);
        }}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Question</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this question? This action cannot
              be undone and all comments will be lost.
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
                  Delete Question
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
