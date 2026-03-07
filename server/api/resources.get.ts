import { prisma } from "../utils/prisma";
import type { H3Event } from "h3";
import { defineEventHandler } from "h3";

export default defineEventHandler(async (event: H3Event) => {
  const resources = await prisma.resource.findMany();
  return resources;
});
