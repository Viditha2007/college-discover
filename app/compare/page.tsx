"use client";

import Image from "next/image";
import Link from "next/link";
import type { College } from "@prisma/client";
import { useCompare } from "@/context/CompareContext";
import { formatCurrency, formatFees } from "@/lib/utils";

const MAX_COMPARE = 3;

export default function ComparePage() {
  const { colleges, removeCollege, clearAll } = useCompare();

  if (colleges.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-2xl">
            ⚖️
          </div>
          <p className="text-lg font-semibold text-slate-900">No colleges to compare</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Add up to 3 colleges using the Compare button on any college card, then
            view them side-by-side here.
          </p>
          <Link
            href="/colleges"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Browse colleges
          </Link>
        </div>
      </div>
    );
  }

  const slots: (College | null)[] = [...colleges];
  while (slots.length < MAX_COMPARE) {
    slots.push(null);
  }

  const rows: {
    label: string;
    getValue: (c: College) => string;
    highlight?: boolean;
  }[] = [
    { label: "Location", getValue: (c) => `${c.city}, ${c.state}` },
    { label: "Type", getValue: (c) => c.type },
    { label: "Rating", getValue: (c) => `${c.rating.toFixed(1)} / 5.0`, highlight: true },
    { label: "Annual fees", getValue: (c) => formatFees(c.fees) },
    { label: "Established", getValue: (c) => c.established.toString() },
    { label: "Avg placement", getValue: (c) => formatCurrency(c.placementAvg) },
    { label: "Highest package", getValue: (c) => formatCurrency(c.placementHighest) },
    { label: "Placement %", getValue: (c) => `${c.placementPercent}%`, highlight: true },
    { label: "Courses", getValue: (c) => c.courses.join(", ") },
    { label: "Facilities", getValue: (c) => c.facilities.join(", ") },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Compare Colleges</h1>
          <p className="mt-1 text-slate-600">
            Side-by-side comparison · {colleges.length} of {MAX_COMPARE} selected
          </p>
        </div>
        <div className="flex gap-2">
          {colleges.length < MAX_COMPARE && (
            <Link
              href="/colleges"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
            >
              Add more
            </Link>
          )}
          <button
            onClick={clearAll}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            Clear all
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/50">
              <th className="w-44 p-5 font-semibold text-slate-900">Feature</th>
              {slots.map((college, index) => (
                <th key={college?.id ?? `empty-${index}`} className="min-w-[220px] p-5">
                  {college ? (
                    <>
                      <div className="relative mb-3 aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                        <Image
                          src={college.image}
                          alt={college.name}
                          fill
                          className="object-cover"
                          sizes="220px"
                        />
                      </div>
                      <Link
                        href={`/colleges/${college.id}`}
                        className="font-semibold text-slate-900 transition-colors hover:text-indigo-600"
                      >
                        {college.name}
                      </Link>
                      <button
                        onClick={() => removeCollege(college.id)}
                        className="mt-2 block text-xs font-medium text-rose-500 transition-colors hover:text-rose-600"
                      >
                        Remove
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/colleges"
                      className="flex aspect-[16/10] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-slate-400 transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-600"
                    >
                      <span className="text-2xl">+</span>
                      <span className="mt-1 text-xs font-medium">Add college</span>
                    </Link>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-slate-100">
                <td className="p-5 font-medium text-slate-600">{row.label}</td>
                {slots.map((college, index) => (
                  <td
                    key={college?.id ?? `empty-row-${index}`}
                    className={`p-5 ${
                      college
                        ? row.highlight
                          ? "font-semibold text-indigo-700"
                          : "text-slate-900"
                        : "text-slate-300"
                    }`}
                  >
                    {college ? row.getValue(college) : "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
