"use client";

import { useState } from "react";
import type { College } from "@prisma/client";
import { cn, formatCurrency, formatFees } from "@/lib/utils";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "courses", label: "Courses" },
  { id: "placements", label: "Placements" },
  { id: "facilities", label: "Facilities" },
] as const;

type TabId = (typeof TABS)[number]["id"];

interface CollegeDetailTabsProps {
  college: College;
}

export default function CollegeDetailTabs({ college }: CollegeDetailTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div>
      <div className="border-b border-slate-200 bg-slate-50/80 px-4 sm:px-8">
        <nav className="-mb-px flex gap-1 overflow-x-auto" aria-label="College details">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "shrink-0 border-b-2 px-4 py-4 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6 sm:p-8">
        {activeTab === "overview" && (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-slate-900">About this college</h2>
                <p className="mt-4 leading-relaxed text-slate-600">{college.description}</p>
              </section>

              <section className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Established", value: college.established.toString(), icon: "🏛️" },
                  { label: "Type", value: college.type, icon: "🎓" },
                  { label: "Location", value: `${college.city}, ${college.state}`, icon: "📍" },
                  { label: "Annual fees", value: formatFees(college.fees), icon: "💰" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-0.5 font-semibold text-slate-900">{item.value}</p>
                    </div>
                  </div>
                ))}
              </section>
            </div>

            <aside className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-indigo-50 to-white p-5">
                <h3 className="text-sm font-semibold text-slate-900">Rating</h3>
                <div className="mt-3 flex items-end gap-2">
                  <span className="text-4xl font-bold text-amber-500">
                    {college.rating.toFixed(1)}
                  </span>
                  <span className="mb-1 text-sm text-slate-500">/ 5.0</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-amber-400"
                    style={{ width: `${(college.rating / 5) * 100}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="text-sm font-semibold text-slate-900">Quick stats</h3>
                <dl className="mt-3 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Placement rate</dt>
                    <dd className="font-semibold text-emerald-600">
                      {college.placementPercent}%
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Avg package</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatCurrency(college.placementAvg)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Courses offered</dt>
                    <dd className="font-semibold text-slate-900">{college.courses.length}</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        )}

        {activeTab === "courses" && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-slate-900">Programs & courses</h2>
              <p className="mt-1 text-slate-600">
                {college.courses.length} programs available at {college.name}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {college.courses.map((course, index) => (
                <div
                  key={course}
                  className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-indigo-200 hover:shadow-md"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-700">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-semibold text-slate-900">{course}</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Full-time · {college.type} institution
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "placements" && (
          <div>
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-slate-900">Placement statistics</h2>
              <p className="mt-1 text-slate-600">
                Career outcomes and package details for graduating students
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  label: "Average package",
                  value: formatCurrency(college.placementAvg),
                  sub: "Median offer for placed students",
                  color: "from-indigo-500 to-indigo-600",
                },
                {
                  label: "Highest package",
                  value: formatCurrency(college.placementHighest),
                  sub: "Top offer this season",
                  color: "from-emerald-500 to-emerald-600",
                },
                {
                  label: "Placement rate",
                  value: `${college.placementPercent}%`,
                  sub: "Students placed on campus",
                  color: "from-amber-500 to-amber-600",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-xl bg-gradient-to-br ${stat.color} p-6 text-white shadow-lg`}
                >
                  <p className="text-sm font-medium text-white/80">{stat.label}</p>
                  <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                  <p className="mt-2 text-sm text-white/70">{stat.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-900">Placement rate breakdown</h3>
              <div className="mt-4">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-600">Students placed</span>
                  <span className="font-semibold text-slate-900">
                    {college.placementPercent}%
                  </span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-700"
                    style={{ width: `${college.placementPercent}%` }}
                  />
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  {college.placementPercent >= 90
                    ? "Excellent placement record — among the top performers."
                    : college.placementPercent >= 75
                      ? "Strong placement support with consistent recruiter visits."
                      : "Growing placement cell with improving industry partnerships."}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "facilities" && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-slate-900">Campus facilities</h2>
              <p className="mt-1 text-slate-600">
                Infrastructure and amenities available on campus
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {college.facilities.map((facility) => (
                <div
                  key={facility}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-indigo-200 hover:bg-indigo-50/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    ✓
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900">{facility}</h3>
                    <p className="text-sm text-slate-500">Available on campus</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
