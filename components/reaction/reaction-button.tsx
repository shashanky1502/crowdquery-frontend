"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import type { ReactionSummary } from "@/types/api"
import { reactionApi } from "@/lib/api/reactions"
import { useToast } from "@/hooks/use-toast"
import { Heart, Loader2 } from "lucide-react"

interface ReactionButtonProps {
    targetId: string
    targetType: "QUESTION" | "COMMENT" | "POLL"
    reactions: ReactionSummary
    onReactionUpdate?: () => void
}

const COMMON_EMOJIS = ["👍", "👎", "❤️", "😂", "😮", "😢", "😡", "🎉"]

export function ReactionButton({ targetId, targetType, reactions, onReactionUpdate }: ReactionButtonProps) {
    const [loading, setLoading] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [userReaction, setUserReaction] = useState(reactions.userReaction || null)
    const { toast } = useToast()
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)

    const handleMouseEnter = () => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current)
        }

        hoverTimeoutRef.current = setTimeout(() => {
            setIsOpen(true)
        }, 100)
    }

    const handleMouseLeave = () => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current)
        }

        hoverTimeoutRef.current = setTimeout(() => {
            setIsOpen(false)
        }, 150)
    }

    const handlePopoverMouseEnter = () => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current)
        }
    }

    const handlePopoverMouseLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setIsOpen(false)
        }, 150)
    }

    const handleClick = () => {
        setIsOpen(!isOpen)
    }

    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current)
            }
        }
    }, [])

    const handleReaction = async (emoji: string) => {
        setLoading(true)

        try {
            if (userReaction === emoji) {
                await reactionApi.removeReaction({ targetId, targetType })
                setUserReaction(null)

                toast({
                    title: "Reaction removed",
                    description: "Your reaction has been removed",
                })
            } else {
                await reactionApi.addReaction({ targetId, targetType, emoji })
                setUserReaction(emoji)

                toast({
                    title: "Reaction added",
                    description: `You reacted with ${emoji}`,
                })
            }

            setIsOpen(false)
            onReactionUpdate?.()

        } catch (error) {
            const errorMessage = error instanceof Error
                ? error.message
                : "Something went wrong"

            toast({
                title: "Error",
                description: `Failed to update reaction: ${errorMessage}`,
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
                <Button
                    ref={triggerRef}
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                    disabled={loading}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    onClick={handleClick}
                >
                    {loading ? (
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                    ) : userReaction ? (
                        <span className="mr-1">{userReaction}</span>
                    ) : (
                        <Heart className="h-4 w-4 mr-1" />
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent
                className="w-auto p-2"
                align="start"
                side="top"
                onMouseEnter={handlePopoverMouseEnter}
                onMouseLeave={handlePopoverMouseLeave}
            >
                <div className="flex gap-3">
                    {COMMON_EMOJIS.map((emoji) => (
                        <Button
                            key={emoji}
                            variant={userReaction === emoji ? "default" : "ghost"}
                            size="lg"
                            className="h-8 w-8 p-0 lg:h-12 lg:w-12 transition-all duration-200 hover:scale-110"
                            onClick={() => handleReaction(emoji)}
                            disabled={loading}
                        >
                            {emoji}
                        </Button>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    )
}