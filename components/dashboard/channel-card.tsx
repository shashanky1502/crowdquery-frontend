"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ExternalLink, LogOut, Loader2, Trash2, User } from "lucide-react"
import Link from "next/link"
import type { Channel } from "@/types/api"
import { HighlightedText } from "@/components/ui/highlighted-text"
import { channelApi } from "@/lib/api/channels"
import { useToast } from "@/hooks/use-toast"

interface ChannelCardProps {
    channel: Channel
    searchTerm?: string
    onChannelLeft?: (channelId: string) => void
    onChannelDeleted?: (channelId: string) => void
}

export function ChannelCard({ channel, searchTerm, onChannelLeft, onChannelDeleted }: ChannelCardProps) {
    const [isLeaving, setIsLeaving] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [showLeaveDialog, setShowLeaveDialog] = useState(false)
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const { toast } = useToast()

    const handleLeaveChannel = async () => {
        setIsLeaving(true)
        try {
            await channelApi.leaveChannel(channel.id)
            toast({
                title: "Success",
                description: `Left ${channel.name} successfully`,
            })
            onChannelLeft?.(channel.id)
            setShowLeaveDialog(false)
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to leave channel",
                variant: "destructive",
            })
        } finally {
            setIsLeaving(false)
        }
    }

    const handleDeleteChannel = async () => {
        setIsDeleting(true)
        try {
            await channelApi.deleteChannel(channel.channelCode)
            toast({
                title: "Success",
                description: `Deleted ${channel.name} successfully`,
            })
            onChannelDeleted?.(channel.id)
            setShowDeleteDialog(false)
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to delete channel",
                variant: "destructive",
            })
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <>
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                    <div className="flex-1">
                        <CardTitle className="text-lg">
                            {searchTerm ? (
                                <HighlightedText text={channel.name} highlight={searchTerm} />
                            ) : (
                                channel.name
                            )}
                        </CardTitle>
                        <CardDescription>
                            Code: {searchTerm ? (
                                <HighlightedText text={channel.channelCode} highlight={searchTerm} />
                            ) : (
                                channel.channelCode
                            )}
                        </CardDescription>
                    </div>
                    {channel.logoImageUrl ? (
                        <img
                            src={channel.logoImageUrl}
                            alt={channel.name}
                            className="h-10 w-10 rounded-full object-cover"
                            onError={(e) => {
                                e.currentTarget.onerror = null
                                e.currentTarget.style.display = "none"
                                const fallback = document.createElement("div")
                                fallback.className = "h-10 w-10 rounded-full bg-muted flex items-center justify-center"
                                fallback.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`
                                e.currentTarget.parentNode?.appendChild(fallback)
                            }}
                        />
                    ) : (
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                            <User className="h-4 w-4" />
                        </div>
                    )}
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            {channel.channelCreator && <Badge variant="outline">Creator</Badge>}
                        </div>
                        <div className="flex items-center gap-2">
                            {channel.channelCreator ? (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setShowDeleteDialog(true)}
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete
                                </Button>
                            ) : (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setShowLeaveDialog(true)}
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Leave
                                </Button>
                            )}
                            <Button asChild size="sm">
                                <Link href={`/channel/${channel.channelCode}`}>
                                    <ExternalLink className="h-4 w-4 mr-2" />
                                    Open
                                </Link>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Dialog open={showLeaveDialog} onOpenChange={setShowLeaveDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Leave Channel</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to leave "{channel.name}"? You'll need to rejoin this channel to access its content again.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setShowLeaveDialog(false)}
                            disabled={isLeaving}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleLeaveChannel}
                            disabled={isLeaving}
                        >
                            {isLeaving ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Leaving...
                                </>
                            ) : (
                                <>
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Leave Channel
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Channel</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete "{channel.name}"? This action cannot be undone and all channel data will be permanently lost.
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
                            onClick={handleDeleteChannel}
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
                                    Delete Channel
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
