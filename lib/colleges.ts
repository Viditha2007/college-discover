import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface CollegeFilters {
  search?: string;
  state?: string;
  minFees?: number;
  maxFees?: number;
  minRating?: number;
  type?: string;
  page?: number;
  limit?: number;
}

export function buildCollegeWhere(filters: CollegeFilters): Prisma.CollegeWhereInput {
  const conditions: Prisma.CollegeWhereInput[] = [];

  if (filters.search) {
    conditions.push({
      OR: [
        { name: { contains: filters.search, mode: "insensitive" } },
        { city: { contains: filters.search, mode: "insensitive" } },
        { state: { contains: filters.search, mode: "insensitive" } },
      ],
    });
  }

  if (filters.state) {
    conditions.push({ state: filters.state });
  }

  if (filters.type) {
    conditions.push({ type: filters.type });
  }

  if (filters.minFees !== undefined) {
    conditions.push({ fees: { gte: filters.minFees } });
  }

  if (filters.maxFees !== undefined) {
    conditions.push({ fees: { lte: filters.maxFees } });
  }

  if (filters.minRating !== undefined) {
    conditions.push({ rating: { gte: filters.minRating } });
  }

  return conditions.length > 0 ? { AND: conditions } : {};
}

export async function getColleges(filters: CollegeFilters = {}) {
  const page = Math.max(1, filters.page ?? 1);
  const limit = Math.min(50, Math.max(1, filters.limit ?? 9));
  const skip = (page - 1) * limit;
  const where = buildCollegeWhere(filters);

  const [colleges, total] = await Promise.all([
    prisma.college.findMany({
      where,
      orderBy: { rating: "desc" },
      skip,
      take: limit,
    }),
    prisma.college.count({ where }),
  ]);

  return {
    colleges,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getCollegeById(id: string) {
  return prisma.college.findUnique({ where: { id } });
}

export async function getCollegeStates() {
  const states = await prisma.college.findMany({
    select: { state: true },
    distinct: ["state"],
    orderBy: { state: "asc" },
  });
  return states.map((s) => s.state);
}

export async function getCollegeTypes() {
  const types = await prisma.college.findMany({
    select: { type: true },
    distinct: ["type"],
    orderBy: { type: "asc" },
  });
  return types.map((t) => t.type);
}
