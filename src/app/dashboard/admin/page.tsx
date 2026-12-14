"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminOverviewPage() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalTutors, setTotalTutors] = useState(0);
  const [pendingTuitions, setPendingTuitions] = useState(0);
  const [approvedTuitions, setApprovedTuitions] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    apiFetch<{ users: { role: string }[] }>("/api/users")
      .then((res) => {
        const list = res.users || [];
        setTotalUsers(list.length);
        setTotalTutors(list.filter((u) => u.role === "tutor").length);
      })
      .catch(() => {});

    apiFetch<{ tuitions: { approvalStatus: string }[] }>("/api/tuitions/admin/all")
      .then((res) => {
        const list = res.tuitions || [];
        setPendingTuitions(list.filter((t) => t.approvalStatus === "pending").length);
        setApprovedTuitions(list.filter((t) => t.approvalStatus === "approved").length);
      })
      .catch(() => {});

    apiFetch<{ totalRevenue: number }>("/api/payments")
      .then((res) => setTotalRevenue(res.totalRevenue || 0))
      .catch(() => {});
  }, []);

  const stats = [
    { label: "Total Users", value: totalUsers },
    { label: "Total Tutors", value: totalTutors },
    {
      label: "Pending / Approved Tuitions",
      value: `${pendingTuitions} / ${approvedTuitions}`,
    },
    { label: "Total Stripe Revenue", value: `$${totalRevenue}` },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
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
