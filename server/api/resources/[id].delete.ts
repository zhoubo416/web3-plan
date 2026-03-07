import { prisma } from "../../utils/prisma";
import type { H3Event } from "h3";
import { defineEventHandler, createError } from "h3";

export default defineEventHandler(async (event: H3Event) => {
  const resourceId = event.context.params?.id;

  if (!resourceId) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing resource ID"
    });
  }

  try {
    await prisma.resource.delete({
      where: { id: resourceId }
    });
    return { status: "success" };
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to delete resource: ${error.message}`
    });
  }
});
