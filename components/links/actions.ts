"use server";

import { z } from "zod";
import { auth } from "@clerk/nextjs/server";
import { createLink, updateLink, deleteLink } from "@/data/links";

const createLinkSchema = z.object({
  originalUrl: z.string().url("Please enter a valid URL"),
  customSlug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(32, "Slug must be at most 32 characters")
    .regex(
      /^[a-zA-Z0-9-_]+$/,
      "Slug can only contain letters, numbers, hyphens, and underscores",
    )
    .optional()
    .or(z.literal("")),
});

type CreateLinkInput = z.infer<typeof createLinkSchema>;

export async function createLinkAction(input: CreateLinkInput) {
  try {
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return { error: "Unauthorized - Please sign in" };
    }

    // Validate input
    const validatedInput = createLinkSchema.parse(input);

    // Create the link
    const result = await createLink(
      userId,
      validatedInput.originalUrl,
      validatedInput.customSlug || undefined,
    );

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.issues[0];
      return {
        error: firstError?.message || "Validation error",
      };
    }

    if (error instanceof Error) {
      return { error: error.message };
    }

    return { error: "Failed to create link" };
  }
}

const updateLinkSchema = z.object({
  linkId: z.number("Link ID must be a number"),
  originalUrl: z.string().url("Please enter a valid URL"),
  customSlug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(32, "Slug must be at most 32 characters")
    .regex(
      /^[a-zA-Z0-9-_]+$/,
      "Slug can only contain letters, numbers, hyphens, and underscores",
    )
    .optional()
    .or(z.literal("")),
});

type UpdateLinkInput = z.infer<typeof updateLinkSchema>;

export async function updateLinkAction(input: UpdateLinkInput) {
  try {
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return { error: "Unauthorized - Please sign in" };
    }

    // Validate input
    const validatedInput = updateLinkSchema.parse(input);

    // Update the link
    const result = await updateLink(
      userId,
      validatedInput.linkId,
      validatedInput.originalUrl,
      validatedInput.customSlug || undefined,
    );

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.issues[0];
      return {
        error: firstError?.message || "Validation error",
      };
    }

    if (error instanceof Error) {
      return { error: error.message };
    }

    return { error: "Failed to update link" };
  }
}

const deleteLinkSchema = z.object({
  linkId: z.number("Link ID must be a number"),
});

type DeleteLinkInput = z.infer<typeof deleteLinkSchema>;

export async function deleteLinkAction(input: DeleteLinkInput) {
  try {
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return { error: "Unauthorized - Please sign in" };
    }

    // Validate input
    const validatedInput = deleteLinkSchema.parse(input);

    // Delete the link
    await deleteLink(userId, validatedInput.linkId);

    return {
      success: true,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.issues[0];
      return {
        error: firstError?.message || "Validation error",
      };
    }

    if (error instanceof Error) {
      return { error: error.message };
    }

    return { error: "Failed to delete link" };
  }
}
