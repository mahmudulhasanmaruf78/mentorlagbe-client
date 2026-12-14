"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface StudentApp {
  _id: string;
  tuitionTitle: string;
  subject: string;
  monthlyFee: number;
  tutorEmail: string;
  status: "pending" | "accepted" | "rejected";
  appliedAt: string;
}

export default function MyApplicationsPage() {
  const [apps, setApps] = useState<StudentApp[]>([]);

  const load = () => {
    apiFetch<{ applications: StudentApp[] }>("/api/applications/my")
      .then((res) => setApps(res.applications || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (id: string) => {
    try {
      await apiFetch(`/api/applications/${id}`, { method: "DELETE" });
      toast.success("Application cancelled");
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to cancel");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Applications</h1>
      {apps.length === 0 ? (
        <Card className="p-8 text-center text-slate-500">
          You haven&apos;t applied to any tuitions yet.
        </Card>
      ) : (
        <div className="grid gap-4">
          {apps.map((app) => (
            <Card key={app._id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="space-y-1">
                <h3 className="font-semibold">{app.tuitionTitle}</h3>
                <p className="text-sm text-slate-500">
                  {app.subject} • Tutor: {app.tutorEmail} • ৳{app.monthlyFee}/mo
                </p>
                <p className="text-xs text-slate-400">
                  Applied: {new Date(app.appliedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  variant={
                    app.status === "accepted"
                      ? "success"
                      : app.status === "rejected"
                      ? "destructive"
                      : "warning"
                  }
                >
                  {app.status}
                </Badge>
                {app.status === "pending" && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleCancel(app._id)}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
