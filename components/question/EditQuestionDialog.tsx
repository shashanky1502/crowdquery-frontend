"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Upload, Loader2, Image as ImageIcon } from "lucide-react";
import { questionApi } from "@/lib/api/questions";
import { useToast } from "@/hooks/use-toast";
import type { Question } from "@/types/api";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
];
const MAX_IMAGES = 5;

interface EditQuestionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  question: Question;
  onQuestionUpdated: (updatedQuestion?: Question) => void;
}

export function EditQuestionDialog({
  open,
  onOpenChange,
  question,
  onQuestionUpdated,
}: EditQuestionDialogProps) {
  const [text, setText] = useState(question.text);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>(
    question.imageUrls
  );
  const [removedImages, setRemovedImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (open) {
      setText(question.text);
      setSelectedFiles([]);
      setExistingImages(question.imageUrls);
      setRemovedImages([]);
    }
  }, [open, question]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const validFiles: File[] = [];

    for (const file of files) {
      // Check total images limit
      if (
        existingImages.length + selectedFiles.length + validFiles.length >=
        MAX_IMAGES
      ) {
        toast({
          title: "Too many images",
          description: `You can only have up to ${MAX_IMAGES} images total`,
          variant: "destructive",
        });
        break;
      }

      // Validate file type
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        toast({
          title: "Invalid file type",
          description: `${file.name} is not a valid image file. Please select JPG, PNG, GIF, or WebP files`,
          variant: "destructive",
        });
        continue;
      }

      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        toast({
          title: "File too large",
          description: `${file.name} is too large. Please select images smaller than 5MB`,
          variant: "destructive",
        });
        continue;
      }

      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      setSelectedFiles((prev) => [...prev, ...validFiles]);
    }

    // Clear the input
    event.target.value = "";
  };

  const removeSelectedFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (imageUrl: string) => {
    setExistingImages((prev) => prev.filter((url) => url !== imageUrl));
    setRemovedImages((prev) => [...prev, imageUrl]);
  };

  const restoreExistingImage = (imageUrl: string) => {
    setExistingImages((prev) => [...prev, imageUrl]);
    setRemovedImages((prev) => prev.filter((url) => url !== imageUrl));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (!text.trim()) {
      toast({
        title: "Question text required",
        description: "Please enter your question text",
        variant: "destructive",
      });
      return;
    }
  
    setIsSubmitting(true);
  
    try {
      const updatedQuestion = await questionApi.updateQuestion(question.id, {
        text: text.trim(),
        channelCode: question.channelCode,
        images: selectedFiles.length > 0 ? selectedFiles : undefined,
        existingImageUrls: existingImages,
        removedImageUrls: removedImages, 
      });
  
      toast({
        title: "Success!",
        description: "Question updated successfully",
      });
  
      // Pass the updated question data to the callback
      onQuestionUpdated(updatedQuestion);
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update question. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalImages = existingImages.length + selectedFiles.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Question</DialogTitle>
          <DialogDescription>
            Update your question text and images
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="question-text">
              Question Text <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="question-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What would you like to ask?"
              className="min-h-[100px] resize-none"
              maxLength={2000}
              required
            />
            <div className="text-right text-sm text-gray-500">
              {text.length}/2000
            </div>
          </div>

          {/* Existing Images */}
          {existingImages.length > 0 && (
            <div className="space-y-2">
              <Label>Current Images</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {existingImages.map((imageUrl, index) => (
                  <div key={`existing-${index}`} className="relative group">
                    <img
                      src={imageUrl}
                      alt={`Existing image ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(imageUrl)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Removed Images (with restore option) */}
          {removedImages.length > 0 && (
            <div className="space-y-2">
              <Label>Removed Images (click to restore)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {removedImages.map((imageUrl, index) => (
                  <div
                    key={`removed-${index}`}
                    className="relative group cursor-pointer opacity-50 hover:opacity-75"
                    onClick={() => restoreExistingImage(imageUrl)}
                  >
                    <img
                      src={imageUrl}
                      alt={`Removed image ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border border-dashed border-gray-400"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg">
                      <span className="text-white text-xs">
                        Click to restore
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New Images */}
          {selectedFiles.length > 0 && (
            <div className="space-y-2">
              <Label>New Images</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {selectedFiles.map((file, index) => (
                  <div key={`new-${index}`} className="relative group">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border"
                    />
                    <button
                      type="button"
                      onClick={() => removeSelectedFile(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    <Badge
                      variant="secondary"
                      className="absolute bottom-1 left-1 text-xs"
                    >
                      New
                    </Badge>
                    <div className="absolute bottom-1 right-1 bg-black bg-opacity-50 text-white text-xs px-1 rounded">
                      {(file.size / 1024 / 1024).toFixed(1)}MB
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* File Upload */}
          {totalImages < MAX_IMAGES && (
            <div className="space-y-2">
              <Label htmlFor="images">Add Images (Optional)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="images"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("images")?.click()}
                  disabled={totalImages >= MAX_IMAGES}
                  className="flex-1"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {totalImages >= MAX_IMAGES
                    ? "Maximum images reached"
                    : "Choose Images"}
                </Button>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                You can have up to {MAX_IMAGES} images total ({totalImages}/
                {MAX_IMAGES}). Supported formats: JPG, PNG, GIF, WebP. Max size:
                5MB each.
              </p>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || !text.trim()}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Question"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
