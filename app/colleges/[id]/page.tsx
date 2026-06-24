import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getCollegeById } from "@/lib/colleges";
import { getSavedCollegeIds } from "@/lib/favorites";
import SaveButton from "@/components/SaveButton";
import CompareButton from "@/components/CompareButton";
import CollegeDetailTabs from "@/components/CollegeDetailTabs";

interface CollegeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CollegeDetailPage({
  params,
}: CollegeDetailPageProps) {
  const { id } = await params;
  const college = await getCollegeById(id);

  if (!college) {
    notFound();
  }

  const session = await getServerSession(authOptions);
  let isSaved = false;

  if (session?.user?.id) {
    const savedIds = await getSavedCollegeIds(session.user.id);
    isSaved = savedIds.has(id);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/colleges"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700"
      >
        ← Back to colleges
      </Link>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="relative aspect-[21/9] bg-slate-100">
          <Image
            src={college.image}
            alt={college.name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm">
                {college.type}
              </span>
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-amber-700 shadow-sm">
                ★ {college.rating.toFixed(1)}
              </span>
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                Est. {college.established}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {college.name}
            </h1>
            <p className="mt-2 text-lg text-indigo-100">
              {college.city}, {college.state}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-6 py-4 sm:px-8">
          <SaveButton collegeId={college.id} initialSaved={isSaved} />
          <CompareButton college={college} />
          {college.website && (
            <a
              href={college.website}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Visit website ↗
            </a>
          )}
        </div>

        <CollegeDetailTabs college={college} />
      </div>
    </div>
  );
}
