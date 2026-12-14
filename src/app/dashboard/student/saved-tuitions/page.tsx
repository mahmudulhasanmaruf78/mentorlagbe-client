"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { TuitionCard, TuitionItem } from "@/components/TuitionCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function SavedTuitionsPage() {
  const [saved, setSaved] = useState<TuitionItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSaved = async () => {
    setLoading(true);
    try {
      const me = await apiFetch<{ user: { bookmarks?: string[] } }>("/api/users/me");
      const ids = me.user?.bookmarks || [];
      if (ids.length === 0) {
        setSaved([]);
        return;
      }

      const res = await fetch(`${API_URL}/api/tuitions?limit=50`);
      const data = await res.json();
      const all: TuitionItem[] = data.tuitions || [];
      setSaved(all.filter((t) => ids.includes(t._id)));
    } catch {
      setSaved([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleRemove = async (tuitionId: string) => {
    try {
      const res = await apiFetch<{ message: string }>(
        `/api/users/bookmarks/${tuitionId}`,
        { method: "POST" }
      );
      toast.success(res.message);
      loadSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to remove bookmark");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Saved Tuitions</h1>
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-900"
            />
          ))}
        </div>
      ) : saved.length === 0 ? (
        <Card className="p-8 text-center text-slate-500">
          No saved tuitions yet. Browse tuitions and click &quot;Save&quot; to bookmark them.
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((t) => (
            <div key={t._id} className="flex flex-col gap-2">
              <TuitionCard tuition={t} />
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleRemove(t._id)}
              >
                Remove Bookmark
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
