"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { TuitionItem } from "@/components/TuitionCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function MyTuitionsPage() {
  const [tuitions, setTuitions] = useState<TuitionItem[]>([]);

  const load = () => {
    apiFetch<{ tuitions: TuitionItem[] }>("/api/tuitions/my")
      .then((res) => setTuitions(res.tuitions || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const toggleActive = async (t: TuitionItem) => {
    try {
      await apiFetch(`/api/tuitions/${t._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !t.isActive }),
      });
      toast.success("Status updated");
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update status");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/api/tuitions/${id}`, { method: "DELETE" });
      toast.success("Tuition deleted");
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Created Tuitions</h1>
      {tuitions.length === 0 ? (
        <Card className="p-8 text-center text-slate-500">
          You haven&apos;t posted any tuitions yet.
        </Card>
      ) : (
        <div className="grid gap-4">
          {tuitions.map((t) => (
            <Card key={t._id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="space-y-1">
                <h3 className="font-semibold">{t.title}</h3>
                <p className="text-sm text-slate-500">
                  {t.subject} • {t.classLevel} • {t.mode} • ৳{t.monthlyFee}/mo
                </p>
                <div className="flex gap-2 pt-1">
                  <Badge
                    variant={
                      t.approvalStatus === "approved"
                        ? "success"
                        : t.approvalStatus === "rejected"
                        ? "destructive"
                        : "warning"
                    }
                  >
                    {t.approvalStatus}
                  </Badge>
                  <Badge variant={t.isActive ? "default" : "outline"}>
                    {t.isActive ? "Active" : "Closed"}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => toggleActive(t)}>
                  {t.isActive ? "Close" : "Activate"}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(t._id)}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
