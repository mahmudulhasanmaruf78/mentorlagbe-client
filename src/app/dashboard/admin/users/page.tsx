"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: "student" | "tutor" | "admin";
  plan: "free" | "pro";
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);

  const load = () => {
    apiFetch<{ users: AdminUser[] }>("/api/users")
      .then((res) => setUsers(res.users || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id: string, role: string) => {
    try {
      await apiFetch(`/api/users/${id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      });
      toast.success("User role updated");
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update role");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">User Management</h1>
      <div className="grid gap-4">
        {users.map((u) => (
          <Card key={u._id} className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div>
              <p className="font-semibold">{u.name}</p>
              <p className="text-sm text-slate-500">{u.email}</p>
              <div className="mt-1 flex gap-2">
                <Badge>{u.role}</Badge>
                <Badge variant={u.plan === "pro" ? "success" : "outline"}>
                  {u.plan}
                </Badge>
              </div>
            </div>
            <select
              value={u.role}
              onChange={(e) => changeRole(u._id, e.target.value)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="student">student</option>
              <option value="tutor">tutor</option>
              <option value="admin">admin</option>
            </select>
          </Card>
        ))}
      </div>
    </div>
  );
}
