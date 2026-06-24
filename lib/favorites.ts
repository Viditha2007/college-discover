import { prisma } from "@/lib/prisma";

export async function getSavedCollegeIds(userId: string): Promise<Set<string>> {
  const saved = await prisma.savedCollege.findMany({
    where: { userId },
    select: { collegeId: true },
  });
  return new Set(saved.map((s) => s.collegeId));
}
