"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { commentApi } from "@/lib/api/comments"
import { useToast } from "@/hooks/use-toast"
import { Loader2, MessageCircle } from "lucide-react"

interface CreateCommentDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    questionId: string
    parentCommentId?: string
    onCommentCreated?: () => void
    isReply?: boolean
}

export function CreateCommentDialog({
    open,
    onOpenChange,
    questionId,
    parentCommentId,
    onCommentCreated,
    isReply = false,
}: CreateCommentDialogProps) {
    const [text, setText] = useState("")
    const [loading, setLoading] = useState(false)
    const { toast } = useToast()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!text.trim()) return

        setLoading(true)
        try {
            await commentApi.createComment({
                text: text.trim(),
                parentQuestionId: questionId,
                parentCommentId,
            })

            toast({
                title: "Success",
                description: `${isReply ? "Reply" : "Comment"} added successfully!`,
            })

            setText("")
            onCommentCreated?.()
            onOpenChange(false)
        } catch (error) {
            toast({
                title: "Error",
                description: `Failed to add ${isReply ? "reply" : "comment"}`,
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{isReply ? "Add Reply" : "Add Comment"}</DialogTitle>
                    <DialogDescription>
                        {isReply ? "Reply to this comment" : "Share your thoughts on this question"}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="text">{isReply ? "Reply" : "Comment"}</Label>
                            <Textarea
                                id="text"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder={isReply ? "Write your reply..." : "Write your comment..."}
                                className="min-h-[100px]"
                                required
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading || !text.trim()}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            <MessageCircle className="mr-2 h-4 w-4" />
                            {isReply ? "Post Reply" : "Post Comment"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
