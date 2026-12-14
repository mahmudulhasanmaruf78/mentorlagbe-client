"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AppItem {
  _id: string;
  status: "pending" | "accepted" | "rejected";
}

export default function StudentOverviewPage() {
  const [apps, setApps] = useState<AppItem[]>([]);
  const [plan, setPlan] = useState("free");

  useEffect(() => {
    apiFetch<{ applications: AppItem[] }>("/api/applications/my")
      .then((res) => setApps(res.applications || []))
      .catch(() => {});
    apiFetch<{ user: { plan: string } }>("/api/users/me")
      .then((res) => setPlan(res.user?.plan || "free"))
      .catch(() => {});
  }, []);

  const accepted = apps.filter((a) => a.status === "accepted").length;
  const pending = apps.filter((a) => a.status === "pending").length;

  const stats = [
    { label: "Total Applied Tuitions", value: apps.length },
    { label: "Accepted Applications", value: accepted },
    { label: "Pending Applications", value: pending },
    { label: "Current Plan", value: plan.toUpperCase() },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Student Dashboard</h1>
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
