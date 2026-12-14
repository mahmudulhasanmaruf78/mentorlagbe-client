"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Bookmark, Calendar, MapPin, Monitor, User } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { TuitionItem } from "@/components/TuitionCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function TuitionDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { data: session } = authClient.useSession();
  const [tuition, setTuition] = useState<TuitionItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [phone, setPhone] = useState("");
  const [schedule, setSchedule] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const user = session?.user as { role?: string } | undefined;
  const role = (user?.role || "").toLowerCase();

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_URL}/api/tuitions/${id}`);
        const data = await res.json();
        setTuition(data.tuition || null);
      } catch {
        setTuition(null);
      } finally {
        setLoading(false);
      }
    }
    if (id) load();
  }, [id]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !schedule.trim()) {
      toast.error("Phone number and preferred schedule are required.");
      return;
    }

    setSubmitting(true);
    try {
      await apiFetch("/api/applications", {
        method: "POST",
        body: JSON.stringify({
          tuitionId: id,
          studentPhone: phone,
          preferredSchedule: schedule,
          studentNote: note,
        }),
      });
      toast.success("Application submitted successfully!");
      setPhone("");
      setSchedule("");
      setNote("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to apply");
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookmark = async () => {
    try {
      const res = await apiFetch<{ message: string }>(`/api/users/bookmarks/${id}`, {
        method: "POST",
      });
      toast.success(res.message);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Bookmark failed");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="h-96 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-900" />
      </div>
    );
  }

  if (!tuition) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Tuition not found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <img
            src={
              tuition.bannerImage ||
              "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=80"
            }
            alt={tuition.title}
            className="h-72 w-full rounded-xl object-cover"
          />

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{tuition.subject}</Badge>
              <Badge variant="outline">{tuition.classLevel}</Badge>
              <Badge variant={tuition.mode === "Online" ? "default" : "success"}>
                {tuition.mode}
              </Badge>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h1 className="text-3xl font-bold">{tuition.title}</h1>
              {role === "student" && (
                <Button variant="outline" size="sm" onClick={handleBookmark}>
                  <Bookmark className="h-4 w-4" />
                  Save
                </Button>
              )}
            </div>

            <p className="text-slate-600 dark:text-slate-300">
              {tuition.description}
            </p>
          </div>

          <Card className="p-5">
            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-indigo-600" />
                <span>
                  Tutor: <strong>{tuition.tutorName}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-indigo-600" />
                <span>
                  Schedule: <strong>{tuition.daysPerWeek} days / week</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                {tuition.mode === "Online" ? (
                  <Monitor className="h-4 w-4 text-indigo-600" />
                ) : (
                  <MapPin className="h-4 w-4 text-indigo-600" />
                )}
                <span>
                  Location: <strong>{tuition.location}</strong>
                </span>
              </div>
              <div>
                Monthly Fee:{" "}
                <strong className="text-lg text-indigo-600">
                  ৳{tuition.monthlyFee}/mo
                </strong>
              </div>
            </div>
          </Card>
        </div>

        {/* Role-Restricted Application Form */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Apply for This Tuition</CardTitle>
            </CardHeader>
            <CardContent>
              {!session?.user ? (
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Please sign in as a <strong>Student</strong> to apply for this tuition.
                </p>
              ) : role !== "student" ? (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                  Only users with the <strong>Student</strong> role can apply for tuitions.
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium">Phone Number</label>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium">Preferred Schedule</label>
                    <Input
                      value={schedule}
                      onChange={(e) => setSchedule(e.target.value)}
                      placeholder="e.g., Sun-Tue-Thu 7:00 PM"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium">Learning Note</label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      rows={3}
                      placeholder="Share your goals or topics to focus on..."
                      className="w-full rounded-lg border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? "Submitting..." : "Apply Now"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
