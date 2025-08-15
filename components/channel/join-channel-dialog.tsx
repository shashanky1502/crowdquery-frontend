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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { channelApi } from "@/lib/api/channels"
import { useToast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"

interface JoinChannelDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onChannelJoined?: () => void
}

export function JoinChannelDialog({ open, onOpenChange, onChannelJoined }: JoinChannelDialogProps) {
  const [channelCode, setChannelCode] = useState("")
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!channelCode.trim()) return

    setLoading(true)
    try {
      await channelApi.joinChannel(channelCode.trim())

      toast({
        title: "Success",
        description: "Joined channel successfully!",
      })

      setChannelCode("")
      onChannelJoined?.()
      onOpenChange(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to join channel. Please check the channel code.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Join Channel</DialogTitle>
          <DialogDescription>Enter the 8-character channel code to join an existing channel.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="channelCode">Channel Code</Label>
              <Input
                id="channelCode"
                value={channelCode}
                onChange={(e) => setChannelCode(e.target.value.toUpperCase())}
                placeholder="ABC12345"
                maxLength={8}
                className="font-mono"
                required
              />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Channel codes are 8 characters long (letters and numbers)
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading || !channelCode.trim()}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Join Channel
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
