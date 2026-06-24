"use client";

import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import type { College } from "@prisma/client";
import { useCompare } from "@/context/CompareContext";
import { formatFees } from "@/lib/utils";

interface CollegeCardProps {
  college: College;
  showActions?: boolean;
  initialSaved?: boolean;
  onUnsaved?: (collegeId: string) => void;
}

export default function CollegeCard({
  college,
  showActions = true,
  initialSaved = false,
  onUnsaved,
}: CollegeCardProps) {
  const { data: session } = useSession();
  const { addCollege, removeCollege, isInCompare, isFull } = useCompare();
  const [saved, setSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);
  const inCompare = isInCompare(college.id);

  useEffect(() => {
    setSaved(initialSaved);
  }, [initialSaved]);

  async function toggleFavorite(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (!session) {
      window.location.href = "/login";
      return;
    }

    setLoading(true);
    try {
      if (saved) {
        const res = await fetch(`/api/favorites/${college.id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to remove");
        setSaved(false);
        onUnsaved?.(college.id);
      } else {
        const res = await fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ collegeId: college.id }),
        });
        if (!res.ok) {
          if (res.status === 401) {
            window.location.href = "/login";
            return;
          }
          throw new Error("Failed to save");
        }
        setSaved(true);
      }
    } catch {
      // keep current state on failure
    } finally {
      setLoading(false);
    }
  }

  function toggleCompare(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (inCompare) {
      removeCollege(college.id);
    } else if (!isFull) {
      addCollege(college);
    }
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/colleges/${college.id}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <Image
            src={college.image}
            alt={college.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-sm">
            {college.type}
          </div>
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold shadow-sm">
            <span className="text-amber-500">★</span>
            {college.rating.toFixed(1)}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-1 text-lg font-semibold text-slate-900">
            {college.name}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {college.city}, {college.state}
          </p>
          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-sm font-semibold text-indigo-600">
              {formatFees(college.fees)}
            </span>
            <span className="text-xs text-slate-400">
              Est. {college.established}
            </span>
          </div>
        </div>
      </Link>

      {showActions && (
        <div className="flex border-t border-slate-100">
          <button
            onClick={toggleCompare}
            disabled={!inCompare && isFull}
            className={`flex-1 px-3 py-2.5 text-xs font-medium transition-colors ${
              inCompare
                ? "bg-indigo-50 text-indigo-700"
                : isFull
                  ? "cursor-not-allowed text-slate-300"
                  : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            {inCompare ? "In Compare" : "Compare"}
          </button>
          <button
            onClick={toggleFavorite}
            disabled={loading || !session}
            title={!session ? "Sign in to save colleges" : undefined}
            className={`flex-1 border-l border-slate-100 px-3 py-2.5 text-xs font-medium transition-colors disabled:opacity-60 ${
              saved
                ? "bg-rose-50 text-rose-600"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            {loading ? "..." : saved ? "Saved ♥" : session ? "Save" : "Sign in to save"}
          </button>
        </div>
      )}
    </article>
  );
}
