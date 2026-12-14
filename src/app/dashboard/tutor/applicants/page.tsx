"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Applicant {
  _id: string;
  tuitionTitle: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  preferredSchedule: string;
  studentNote: string;
  status: "pending" | "accepted" | "rejected";
}

export default function ManageApplicantsPage() {
  const [applicants, setApplicants] = useState<Applicant[]>([]);

  const load = () => {
    apiFetch<{ applications: Applicant[] }>("/api/applications/tutor")
      .then((res) => setApplicants(res.applications || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: "accepted" | "rejected") => {
    try {
      await apiFetch(`/api/applications/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success(`Application ${status}`);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Manage Applicants</h1>
      {applicants.length === 0 ? (
        <Card className="p-8 text-center text-slate-500">
          No student applications received yet.
        </Card>
      ) : (
        <div className="grid gap-4">
          {applicants.map((a) => (
            <Card key={a._id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="space-y-1">
                <h3 className="font-semibold">{a.studentName}</h3>
                <p className="text-sm text-slate-500">
                  Tuition: <strong>{a.tuitionTitle}</strong>
                </p>
                <p className="text-sm text-slate-500">
                  {a.studentEmail} • {a.studentPhone} • {a.preferredSchedule}
                </p>
                {a.studentNote && (
                  <p className="text-xs text-slate-400">Note: {a.studentNote}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    a.status === "accepted"
                      ? "success"
                      : a.status === "rejected"
                      ? "destructive"
                      : "warning"
                  }
                >
                  {a.status}
                </Badge>
                {a.status === "pending" && (
                  <>
                    <Button size="sm" onClick={() => updateStatus(a._id, "accepted")}>
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => updateStatus(a._id, "rejected")}
                    >
                      Reject
                    </Button>
                  </>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
