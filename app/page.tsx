import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getColleges } from "@/lib/colleges";
import { getSavedCollegeIds } from "@/lib/favorites";
import CollegeCard from "@/components/CollegeCard";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const { colleges } = await getColleges({ limit: 3 });
  const savedIds = session?.user?.id
    ? await getSavedCollegeIds(session.user.id)
    : new Set<string>();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggIGQ9Ik0zNiAzNGg2djZIMzZ6TTAgMzRoNnY2SDB6TTAgMGg2djZIMHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-indigo-200">
              College Discovery Platform
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Find your perfect college with CollegeVista
            </h1>
            <p className="mt-6 text-lg text-indigo-100">
              Search thousands of colleges, compare up to three side-by-side,
              and save your favorites — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/colleges"
                className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-lg transition-transform hover:scale-105"
              >
                Browse colleges
              </Link>
              <Link
                href="/compare"
                className="rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Compare colleges
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Why CollegeVista?
          </h2>
          <p className="mt-2 text-slate-600">
            Everything you need to make an informed college decision
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Smart search & filters",
              desc: "Filter by state, fees, rating, and type to narrow down your options quickly.",
              icon: "🔍",
            },
            {
              title: "Side-by-side compare",
              desc: "Add up to 3 colleges and compare fees, placements, and facilities at a glance.",
              icon: "⚖️",
            },
            {
              title: "Save favorites",
              desc: "Create an account to bookmark colleges and revisit your shortlist anytime.",
              icon: "♥",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Top rated colleges
              </h2>
              <p className="mt-1 text-slate-600">
                Highest-rated institutions in our database
              </p>
            </div>
            <Link
              href="/colleges"
              className="hidden text-sm font-medium text-indigo-600 hover:text-indigo-700 sm:block"
            >
              View all →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {colleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                initialSaved={savedIds.has(college.id)}
              />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/colleges"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              View all colleges →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
