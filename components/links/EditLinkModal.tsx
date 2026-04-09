"use client";

import { useState } from "react";
import { updateLinkAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface EditLinkModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  linkId: number;
  initialUrl: string;
  initialShortCode: string;
  onSuccess?: () => void;
}

export function EditLinkModal({
  open,
  onOpenChange,
  linkId,
  initialUrl,
  initialShortCode,
  onSuccess,
}: EditLinkModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    originalUrl: initialUrl,
    customSlug: initialShortCode,
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = await updateLinkAction({
        linkId,
        originalUrl: formData.originalUrl,
        customSlug: formData.customSlug || undefined,
      });

      if (result.error) {
        setError(result.error);
        setIsLoading(false);
        return;
      }

      // Success - reset form and close modal
      setFormData({ originalUrl: initialUrl, customSlug: initialShortCode });
      onOpenChange(false);
      onSuccess?.();
    } catch (err) {
      setError("An unexpected error occurred");
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({ originalUrl: initialUrl, customSlug: initialShortCode });
    setError(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Link</DialogTitle>
          <DialogDescription>
            Update the URL for this shortened link.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="originalUrl">Original URL *</Label>
            <Input
              id="originalUrl"
              type="url"
              placeholder="https://example.com/very/long/url"
              value={formData.originalUrl}
              onChange={(e) =>
                setFormData({ ...formData, originalUrl: e.target.value })
              }
              disabled={isLoading}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="customSlug">Custom Short Code (optional)</Label>
            <Input
              id="customSlug"
              placeholder="my-link"
              value={formData.customSlug}
              onChange={(e) =>
                setFormData({ ...formData, customSlug: e.target.value })
              }
              disabled={isLoading}
              maxLength={32}
            />
            <p className="text-xs text-muted-foreground">
              Leave blank for auto-generated code. Can only contain letters,
              numbers, hyphens, and underscores.
            </p>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">
              {error}
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
