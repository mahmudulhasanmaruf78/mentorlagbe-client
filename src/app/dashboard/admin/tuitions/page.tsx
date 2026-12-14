"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { TuitionItem } from "@/components/TuitionCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AdminTuitionsPage() {
  const [tuitions, setTuitions] = useState<TuitionItem[]>([]);

  const load = () => {
    apiFetch<{ tuitions: TuitionItem[] }>("/api/tuitions/admin/all")
      .then((res) => setTuitions(res.tuitions || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const moderate = async (id: string, approvalStatus: "approved" | "rejected") => {
    try {
      await apiFetch(`/api/tuitions/${id}/approval`, {
        method: "PATCH",
        body: JSON.stringify({ approvalStatus }),
      });
      toast.success(`Tuition ${approvalStatus}`);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update status");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tuition Approval Flow</h1>
      <div className="grid gap-4">
        {tuitions.map((t) => (
          <Card key={t._id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="space-y-1">
              <h3 className="font-semibold">{t.title}</h3>
              <p className="text-sm text-slate-500">
                {t.subject} • {t.classLevel} • Tutor: {t.tutorName} ({t.tutorEmail})
              </p>
            </div>
            <div className="flex items-center gap-2">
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
              <Button size="sm" onClick={() => moderate(t._id, "approved")}>
                Approve
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => moderate(t._id, "rejected")}
              >
                Reject
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
