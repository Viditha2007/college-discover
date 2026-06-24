"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

interface CollegeFiltersProps {
  states: string[];
  types: string[];
}

export default function CollegeFilters({ states, types }: CollegeFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const current = {
    search: searchParams.get("search") || "",
    state: searchParams.get("state") || "",
    type: searchParams.get("type") || "",
    minFees: searchParams.get("minFees") || "",
    maxFees: searchParams.get("maxFees") || "",
    minRating: searchParams.get("minRating") || "",
  };

  const updateFilters = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });

      params.delete("page");

      startTransition(() => {
        router.push(`/colleges?${params.toString()}`);
      });
    },
    [router, searchParams]
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    updateFilters({
      search: formData.get("search") as string,
      state: formData.get("state") as string,
      type: formData.get("type") as string,
      minFees: formData.get("minFees") as string,
      maxFees: formData.get("maxFees") as string,
      minRating: formData.get("minRating") as string,
    });
  }

  function clearFilters() {
    startTransition(() => {
      router.push("/colleges");
    });
  }

  const hasFilters = Object.values(current).some(Boolean);

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${isPending ? "opacity-70" : ""}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Filters</h2>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="search" className="mb-1.5 block text-xs font-medium text-slate-600">
            Search
          </label>
          <input
            id="search"
            name="search"
            type="text"
            defaultValue={current.search}
            placeholder="Name, city, or state..."
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label htmlFor="state" className="mb-1.5 block text-xs font-medium text-slate-600">
            State
          </label>
          <select
            id="state"
            name="state"
            defaultValue={current.state}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">All states</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="type" className="mb-1.5 block text-xs font-medium text-slate-600">
            Type
          </label>
          <select
            id="type"
            name="type"
            defaultValue={current.type}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">All types</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="minFees" className="mb-1.5 block text-xs font-medium text-slate-600">
              Min fees
            </label>
            <input
              id="minFees"
              name="minFees"
              type="number"
              defaultValue={current.minFees}
              placeholder="0"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label htmlFor="maxFees" className="mb-1.5 block text-xs font-medium text-slate-600">
              Max fees
            </label>
            <input
              id="maxFees"
              name="maxFees"
              type="number"
              defaultValue={current.maxFees}
              placeholder="1000000"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        <div>
          <label htmlFor="minRating" className="mb-1.5 block text-xs font-medium text-slate-600">
            Min rating
          </label>
          <select
            id="minRating"
            name="minRating"
            defaultValue={current.minRating}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">Any rating</option>
            <option value="4.5">4.5+</option>
            <option value="4.0">4.0+</option>
            <option value="3.5">3.5+</option>
            <option value="3.0">3.0+</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          Apply filters
        </button>
      </div>
    </form>
  );
}
