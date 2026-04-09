import db from "@/db";
import { shortLinks } from "@/db/schema";
import { eq } from "drizzle-orm";
import { desc } from "drizzle-orm/sql/expressions/select";

// Generate a unique short code
function generateShortCode(): string {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export async function getLinksByUser(userId: string) {
  if (!userId) throw new Error("userId is required");
  return db
    .select()
    .from(shortLinks)
    .where(eq(shortLinks.userId, userId))
    .orderBy(desc(shortLinks.updatedAt));
}

export async function createLink(
  userId: string,
  originalUrl: string,
  customSlug?: string,
) {
  if (!userId) throw new Error("userId is required");
  if (!originalUrl) throw new Error("originalUrl is required");

  const shortCode = customSlug || generateShortCode();

  // Check if short code already exists
  const existing = await db
    .select()
    .from(shortLinks)
    .where(eq(shortLinks.shortCode, shortCode));

  if (existing.length > 0) {
    throw new Error("Short code already exists");
  }

  const result = await db
    .insert(shortLinks)
    .values({
      userId,
      url: originalUrl,
      shortCode,
    })
    .returning();

  return result[0];
}

export async function updateLink(
  userId: string,
  linkId: number,
  originalUrl: string,
  customSlug?: string,
) {
  if (!userId) throw new Error("userId is required");
  if (!linkId) throw new Error("linkId is required");
  if (!originalUrl) throw new Error("originalUrl is required");

  // Verify the link belongs to the user
  const existingLink = await db
    .select()
    .from(shortLinks)
    .where(eq(shortLinks.id, linkId));

  if (existingLink.length === 0) {
    throw new Error("Link not found");
  }

  if (existingLink[0].userId !== userId) {
    throw new Error("Unauthorized - cannot update this link");
  }

  // If customSlug is provided and different from current, check if it's available
  if (customSlug && customSlug !== existingLink[0].shortCode) {
    const existingSlug = await db
      .select()
      .from(shortLinks)
      .where(eq(shortLinks.shortCode, customSlug));

    if (existingSlug.length > 0) {
      throw new Error("Short code already exists");
    }
  }

  const updateData: any = {
    url: originalUrl,
    updatedAt: new Date(),
  };

  // Only update shortCode if a new one is provided
  if (customSlug) {
    updateData.shortCode = customSlug;
  }

  const result = await db
    .update(shortLinks)
    .set(updateData)
    .where(eq(shortLinks.id, linkId))
    .returning();

  return result[0];
}

export async function deleteLink(userId: string, linkId: number) {
  if (!userId) throw new Error("userId is required");
  if (!linkId) throw new Error("linkId is required");

  // Verify the link belongs to the user
  const existingLink = await db
    .select()
    .from(shortLinks)
    .where(eq(shortLinks.id, linkId));

  if (existingLink.length === 0) {
    throw new Error("Link not found");
  }

  if (existingLink[0].userId !== userId) {
    throw new Error("Unauthorized - cannot delete this link");
  }

  await db.delete(shortLinks).where(eq(shortLinks.id, linkId));

  return true;
}

export async function getLinkByShortCode(shortCode: string) {
  if (!shortCode) throw new Error("shortCode is required");

  const result = await db
    .select()
    .from(shortLinks)
    .where(eq(shortLinks.shortCode, shortCode));

  return result[0] || null;
}
