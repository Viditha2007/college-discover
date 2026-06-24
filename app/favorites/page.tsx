"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { College } from "@prisma/client";
import CollegeCard from "@/components/CollegeCard";

export default function FavoritesPage() {
  const { data: session, status } = useSession();
  const [favorites, setFavorites] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      setLoading(false);
      return;
    }

    fetch("/api/favorites")
      .then(async (res) => {
        if (!res.ok) {
          if (res.status === 401) {
            throw new Error("Please sign in to view favorites.");
          }
          throw new Error("Failed to load favorites.");
        }
        return res.json();
      })
      .then((data) => {
        setFavorites(data.favorites || []);
      })
      .catch((err: Error) => {
        setError(err.message);
        setFavorites([]);
      })
      .finally(() => setLoading(false));
  }, [session, status]);

  function handleUnsaved(collegeId: string) {
    setFavorites((prev) => prev.filter((c) => c.id !== collegeId));
  }

  if (status === "loading" || loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-slate-500">Loading favorites...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-lg font-medium text-slate-900">
            Sign in to view favorites
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Sign in with Google or email to save and manage your favorite
            colleges.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/login"
              className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-lg border border-slate-200 px-6 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Saved Colleges</h1>
        <p className="mt-2 text-slate-600">
          {favorites.length}{" "}
          {favorites.length === 1 ? "college" : "colleges"} saved
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      )}

      {favorites.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-lg font-medium text-slate-900">
            No saved colleges yet
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Browse colleges and tap Save to add them here.
          </p>
          <Link
            href="/colleges"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Browse colleges
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((college) => (
            <CollegeCard
              key={college.id}
              college={college}
              initialSaved
              onUnsaved={handleUnsaved}
            />
          ))}
        </div>
      )}
    </div>
  );
}
