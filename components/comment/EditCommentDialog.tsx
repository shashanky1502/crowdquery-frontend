"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"
import type { Comment } from "@/types/api"
import { commentApi } from "@/lib/api/comments"
import { useToast } from "@/hooks/use-toast"

interface EditCommentDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    comment: Comment
    onCommentUpdated: () => void
}

export function EditCommentDialog({
    open,
    onOpenChange,
    comment,
    onCommentUpdated
}: EditCommentDialogProps) {
    const [text, setText] = useState(comment.text)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const { toast } = useToast()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!text.trim()) {
            toast({
                title: "Error",
                description: "Comment text cannot be empty",
                variant: "destructive",
            })
            return
        }

        setIsSubmitting(true)
        try {
            await commentApi.updateComment(comment.id, { text: text.trim() })
            toast({
                title: "Success",
                description: "Comment updated successfully",
            })
            onCommentUpdated()
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to update comment",
                variant: "destructive",
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleCancel = () => {
        setText(comment.text) // Reset to original text
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Edit Comment</DialogTitle>
                    <DialogDescription>
                        Make changes to your comment below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="comment-text">Comment</Label>
                            <Textarea
                                id="comment-text"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="Write your comment..."
                                className="min-h-[100px]"
                                disabled={isSubmitting}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                "Update Comment"
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}