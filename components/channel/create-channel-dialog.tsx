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
import { Loader2, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { channelApi } from "@/lib/api/channels";

const MAX_CHANNEL_NAME_LENGTH = 50;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
];

interface CreateChannelDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChannelCreated: () => void;
}

export function CreateChannelDialog({
  open,
  onOpenChange,
  onChannelCreated,
}: CreateChannelDialogProps) {
  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const isNameTooLong = name.length > MAX_CHANNEL_NAME_LENGTH;
  const isNameValid = name.trim().length > 0 && !isNameTooLong;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please select a valid image file (JPG, PNG, GIF)",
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
    // Clear the URL field when a file is selected
    setLogoUrl("");
  };

  const handleRemoveFile = () => {
    setLogoFile(null);
  };

  const handleDialogOpenChange = (newOpen: boolean) => {
    if (!loading) {
      onOpenChange(newOpen);
      if (!newOpen) {
        // Reset form when dialog closes
        setName("");
        setLogoUrl("");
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

    setLoading(true);

    try {
      await channelApi.createChannel({
        name: name.trim(),
        logoImageUrl: logoUrl.trim() || undefined,
        logoImage: logoFile || undefined,
      });

      toast({
        title: "Success!",
        description: "Channel created successfully",
      });

      onChannelCreated();
      handleDialogOpenChange(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create channel. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Channel</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4">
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
                  {name.length}/{MAX_CHANNEL_NAME_LENGTH}
                </span>
              </div>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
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

            {/* Logo Upload Section */}
            <div className="grid gap-2">
              <Label>Channel Logo (optional)</Label>

              {/* File Upload */}
              <div className="grid gap-2">
                <Label htmlFor="logo-file" className="text-sm font-normal">
                  Upload Image
                </Label>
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
                    onClick={() =>
                      document.getElementById("logo-file")?.click()
                    }
                    className="flex-1"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    {logoFile ? logoFile.name : "Choose Image"}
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
                  <p className="text-xs text-green-600">
                    File selected: {logoFile.name} (
                    {(logoFile.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                )}
              </div>

              {/* URL Input (alternative to file upload) */}
              {!logoFile && (
                <div className="grid gap-2">
                  <Label htmlFor="logo-url" className="text-sm font-normal">
                    Or provide URL
                  </Label>
                  <Input
                    id="logo-url"
                    type="url"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="https://example.com/logo.jpg"
                  />
                </div>
              )}

              <p className="text-xs text-gray-500">
                Upload an image file or provide a direct link (JPG, PNG, GIF,
                WebP). Max size: 5MB
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleDialogOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading || !isNameValid}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Channel
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
