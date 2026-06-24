import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
  getColleges,
  getCollegeStates,
  getCollegeTypes,
} from "@/lib/colleges";
import { getSavedCollegeIds } from "@/lib/favorites";
import CollegeCard from "@/components/CollegeCard";
import CollegeFilters from "@/components/CollegeFilters";
import Pagination from "@/components/Pagination";

interface CollegesPageProps {
  searchParams: Promise<{
    search?: string;
    state?: string;
    type?: string;
    minFees?: string;
    maxFees?: string;
    minRating?: string;
    page?: string;
  }>;
}

export default async function CollegesPage({ searchParams }: CollegesPageProps) {
  const params = await searchParams;

  const filters = {
    search: params.search,
    state: params.state,
    type: params.type,
    minFees: params.minFees ? parseInt(params.minFees, 10) : undefined,
    maxFees: params.maxFees ? parseInt(params.maxFees, 10) : undefined,
    minRating: params.minRating ? parseFloat(params.minRating) : undefined,
    page: params.page ? parseInt(params.page, 10) : 1,
    limit: 9,
  };

  const [result, states, types, session] = await Promise.all([
    getColleges(filters),
    getCollegeStates(),
    getCollegeTypes(),
    getServerSession(authOptions),
  ]);

  const savedIds = session?.user?.id
    ? await getSavedCollegeIds(session.user.id)
    : new Set<string>();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Browse Colleges</h1>
        <p className="mt-2 text-slate-600">
          {result.total} {result.total === 1 ? "college" : "colleges"} found
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside>
          <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-slate-200" />}>
            <CollegeFilters states={states} types={types} />
          </Suspense>
        </aside>

        <div>
          {result.colleges.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-lg font-medium text-slate-900">
                No colleges found
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Try adjusting your filters or search terms.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {result.colleges.map((college) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    initialSaved={savedIds.has(college.id)}
                  />
                ))}
              </div>

              <Suspense>
                <Pagination
                  currentPage={result.page}
                  totalPages={result.totalPages}
                />
              </Suspense>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
