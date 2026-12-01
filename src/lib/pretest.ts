// The Cek page is available only after the pre-test (DECISIONS 2026-12-01),
// so using CekRef cannot raise pre-test scores and weaken the pre/post comparison.
import type { PrismaClient } from "@/generated/prisma/client";

export async function hasCompletedPreTest(prisma: PrismaClient, userId: string): Promise<boolean> {
  const pre = await prisma.testScore.findFirst({ where: { userId, kind: "pre" }, select: { id: true } });
  return pre !== null;
}
