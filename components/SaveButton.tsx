"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

interface SaveButtonProps {
  collegeId: string;
  initialSaved?: boolean;
}

export default function SaveButton({
  collegeId,
  initialSaved = false,
}: SaveButtonProps) {
  const { data: session } = useSession();
  const [saved, setSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setSaved(initialSaved);
  }, [initialSaved]);

  async function toggleSave() {
    if (!session) {
      window.location.href = "/login";
      return;
    }

    setError("");
    setLoading(true);

    try {
      if (saved) {
        const res = await fetch(`/api/favorites/${collegeId}`, {
          method: "DELETE",
        });
        if (!res.ok) {
          throw new Error("Failed to remove favorite");
        }
        setSaved(false);
      } else {
        const res = await fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ collegeId }),
        });
        if (!res.ok) {
          if (res.status === 401) {
            window.location.href = "/login";
            return;
          }
          throw new Error("Failed to save favorite");
        }
        setSaved(true);
      }
    } catch {
      setError("Could not update favorite. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        onClick={toggleSave}
        disabled={loading}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-60 ${
          saved
            ? "bg-rose-50 text-rose-600 hover:bg-rose-100"
            : "border border-slate-200 text-slate-700 hover:bg-slate-50"
        }`}
      >
        {loading ? "Saving..." : saved ? "Saved ♥" : "Save college"}
      </button>
      {error && <p className="text-xs text-rose-600">{error}</p>}
    </div>
  );
}
