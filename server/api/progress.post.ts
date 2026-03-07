import { prisma } from "../utils/prisma";
import type { H3Event } from "h3";
import { defineEventHandler, readBody, createError } from "h3";

export default defineEventHandler(async (event: H3Event) => {
  const body = await readBody(event);
  const { userId, itemId, type, value } = body;

  if (!itemId || !type || value === undefined) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields: itemId, type, value"
    });
  }

  const existingProgress = await prisma.progress.findUnique({
    where: {
      userId_itemId_type: {
        userId: userId || "", // Handle optional userId
        itemId,
        type
      }
    }
  });

  if (existingProgress) {
    const updatedProgress = await prisma.progress.update({
      where: { id: existingProgress.id },
      data: { value }
    });
    return updatedProgress;
  } else {
    const newProgress = await prisma.progress.create({
      data: {
        userId: userId || "", // Handle optional userId
        itemId,
        type,
        value
      }
    });
    return newProgress;
  }
});
