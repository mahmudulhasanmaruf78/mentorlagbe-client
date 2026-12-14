"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { TuitionItem } from "@/components/TuitionCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MyTuitionsPage() {
  const [tuitions, setTuitions] = useState<TuitionItem[]>([]);
  const [editing, setEditing] = useState<TuitionItem | null>(null);
  const [saving, setSaving] = useState(false);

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

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await apiFetch(`/api/tuitions/${editing._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: editing.title,
          subject: editing.subject,
          classLevel: editing.classLevel,
          mode: editing.mode,
          location: editing.location,
          monthlyFee: Number(editing.monthlyFee),
          daysPerWeek: Number(editing.daysPerWeek),
          description: editing.description || "",
        }),
      });
      toast.success("Tuition updated successfully");
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update tuition");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Created Tuitions</h1>

      {editing && (
        <Card className="p-6">
          <h2 className="mb-4 text-lg font-semibold">Edit Tuition</h2>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium">Title</label>
                <Input
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({ ...editing, title: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Subject</label>
                <Input
                  value={editing.subject}
                  onChange={(e) =>
                    setEditing({ ...editing, subject: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Class Level</label>
                <Input
                  value={editing.classLevel}
                  onChange={(e) =>
                    setEditing({ ...editing, classLevel: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Mode</label>
                <select
                  value={editing.mode}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      mode: e.target.value as "Online" | "Offline",
                    })
                  }
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Location</label>
                <Input
                  value={editing.location}
                  onChange={(e) =>
                    setEditing({ ...editing, location: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Monthly Fee (৳)</label>
                <Input
                  type="number"
                  value={editing.monthlyFee}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      monthlyFee: Number(e.target.value),
                    })
                  }
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Days / Week</label>
                <Input
                  type="number"
                  min={1}
                  max={7}
                  value={editing.daysPerWeek}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      daysPerWeek: Number(e.target.value),
                    })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Description</label>
              <textarea
                rows={3}
                value={editing.description || ""}
                onChange={(e) =>
                  setEditing({ ...editing, description: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditing(null)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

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
                <Button variant="outline" size="sm" onClick={() => setEditing(t)}>
                  Edit
                </Button>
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
