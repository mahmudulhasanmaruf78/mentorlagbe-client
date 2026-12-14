"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TutorOverviewPage() {
  const [tuitionCount, setTuitionCount] = useState(0);
  const [approvedCount, setApprovedCount] = useState(0);
  const [applicantCount, setApplicantCount] = useState(0);
  const [plan, setPlan] = useState("free");

  useEffect(() => {
    apiFetch<{ tuitions: { approvalStatus: string }[] }>("/api/tuitions/my")
      .then((res) => {
        const list = res.tuitions || [];
        setTuitionCount(list.length);
        setApprovedCount(list.filter((t) => t.approvalStatus === "approved").length);
      })
      .catch(() => {});

    apiFetch<{ applications: unknown[] }>("/api/applications/tutor")
      .then((res) => setApplicantCount((res.applications || []).length))
      .catch(() => {});

    apiFetch<{ user: { plan: string } }>("/api/users/me")
      .then((res) => setPlan(res.user?.plan || "free"))
      .catch(() => {});
  }, []);

  const stats = [
    { label: "Total Tuitions Posted", value: tuitionCount },
    { label: "Active / Approved Tuitions", value: approvedCount },
    { label: "Total Applicants Received", value: applicantCount },
    { label: "Current Plan", value: plan.toUpperCase() },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tutor Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">
                {s.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
