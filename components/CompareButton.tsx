"use client";

import type { College } from "@prisma/client";
import { useCompare } from "@/context/CompareContext";

interface CompareButtonProps {
  college: College;
}

export default function CompareButton({ college }: CompareButtonProps) {
  const { addCollege, removeCollege, isInCompare, isFull } = useCompare();
  const inCompare = isInCompare(college.id);

  function handleClick() {
    if (inCompare) {
      removeCollege(college.id);
    } else if (!isFull) {
      addCollege(college);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={!inCompare && isFull}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        inCompare
          ? "bg-indigo-600 text-white hover:bg-indigo-700"
          : isFull
            ? "cursor-not-allowed border border-slate-200 text-slate-300"
            : "border border-slate-200 text-slate-700 hover:bg-slate-50"
      }`}
    >
      {inCompare ? "Added ✓" : isFull ? "Compare (3/3)" : "Compare"}
    </button>
  );
}
