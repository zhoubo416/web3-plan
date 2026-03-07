import { prisma } from "../utils/prisma";
import type { H3Event } from "h3";
import { defineEventHandler, readBody, createError } from "h3";

export default defineEventHandler(async (event: H3Event) => {
  const body = await readBody(event);
  const { userId, sectionId, title, url, summary, tags } = body;

  if (!sectionId || !title || !url) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields: sectionId, title, url"
    });
  }

  const newResource = await prisma.resource.create({
    data: {
      userId: userId || "", // Handle optional userId
      sectionId,
      title,
      url,
      summary,
      tags
    }
  });
  return newResource;
});
