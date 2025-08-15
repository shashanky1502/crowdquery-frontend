"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, Upload, X, Hash } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { channelApi } from "@/lib/api/channels";
import type { Channel } from "@/types/api";

const MAX_CHANNEL_NAME_LENGTH = 50;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];

interface EditChannelDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  channel: Channel;
  onChannelUpdated: (channel: Channel) => void;
}

export function EditChannelDialog({
  open,
  onOpenChange,
  channel,
  onChannelUpdated,
}: EditChannelDialogProps) {
  const [newName, setNewName] = useState(channel.name);
  const [readOnly, setReadOnly] = useState(channel.readOnly);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const isNameTooLong = newName.length > MAX_CHANNEL_NAME_LENGTH;
  const isNameValid = newName.trim().length > 0 && !isNameTooLong;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please select a valid image file (JPG, PNG, GIF, WebP)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      toast({
        title: "File too large",
        description: "Please select an image smaller than 5MB",
        variant: "destructive",
      });
      return;
    }

    setLogoFile(file);
  };

  const handleRemoveFile = () => {
    setLogoFile(null);
  };

  const handleDialogOpenChange = (newOpen: boolean) => {
    if (!isLoading) {
      onOpenChange(newOpen);
      if (!newOpen) {
        // Reset form when dialog closes
        setNewName(channel.name);
        setReadOnly(channel.readOnly);
        setLogoFile(null);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isNameValid) {
      toast({
        title: "Invalid channel name",
        description: "Please enter a valid channel name",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const updatedChannel = await channelApi.updateChannel(
        channel.channelCode,
        {
          newName: newName.trim(),
          readOnly,
          logoImage: logoFile || undefined,
        }
      );

      onChannelUpdated(updatedChannel);
      toast({
        title: "Success",
        description: "Channel updated successfully",
      });

      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update channel. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Channel</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4">
            {/* Current Channel Info */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <Avatar className="h-10 w-10">
                {channel.logoImageUrl ? (
                  <AvatarImage src={channel.logoImageUrl} alt={channel.name} />
                ) : (
                  <AvatarFallback>
                    <Hash className="h-5 w-5" />
                  </AvatarFallback>
                )}
              </Avatar>
              <div>
                <p className="font-medium">{channel.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Code: {channel.channelCode}
                </p>
              </div>
            </div>

            {/* Channel Name */}
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="name">
                  Channel Name <span className="text-red-500">*</span>
                </Label>
                <span
                  className={`text-xs ${
                    isNameTooLong ? "text-red-500" : "text-gray-400"
                  }`}
                >
                  {newName.length}/{MAX_CHANNEL_NAME_LENGTH}
                </span>
              </div>
              <Input
                id="name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Enter channel name"
                required
                className={isNameTooLong ? "border-red-500" : ""}
              />
              {isNameTooLong && (
                <p className="text-red-500 text-sm">
                  Channel name must be {MAX_CHANNEL_NAME_LENGTH} characters or
                  less
                </p>
              )}
            </div>

            {/* Logo Update */}
            <div className="grid gap-2">
              <Label>Update Channel Logo (optional)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="logo-file"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("logo-file")?.click()}
                  className="flex-1"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {logoFile ? logoFile.name : "Choose New Logo"}
                </Button>
                {logoFile && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={handleRemoveFile}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
              {logoFile && (
                <div className="flex items-center gap-2">
                  <p className="text-xs text-green-600">
                    New logo selected: {logoFile.name} (
                    {(logoFile.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                </div>
              )}
              <p className="text-xs text-gray-500">
                Upload a new image to replace the current logo (JPG, PNG, GIF,
                WebP). Max size: 5MB
              </p>
            </div>

            {/* Read-Only Toggle */}
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="read-only">Read-Only Mode</Label>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Prevent new questions from being posted
                </p>
              </div>
              <Switch
                id="read-only"
                checked={readOnly}
                onCheckedChange={setReadOnly}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleDialogOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading || !isNameValid}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Channel
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
