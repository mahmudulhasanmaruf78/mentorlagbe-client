"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PricingPage() {
  const { data: session } = authClient.useSession();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!session?.user) {
      toast.error("Please sign in first to upgrade your plan.");
      return;
    }

    setLoading(true);
    try {
      const data = await apiFetch<{ url: string }>(
        "/api/payments/create-checkout-session",
        { method: "POST" }
      );
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to start checkout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight">Pro Plans</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Upgrade with Stripe Checkout to unlock unlimited capabilities for
          Students and Tutors.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-2xl">Pro Student — $10</CardTitle>
            <p className="text-sm text-slate-500">One-time upgrade</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Unlimited saved tuition bookmarks
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Priority booking indicator
              </li>
            </ul>
            <Button className="w-full" onClick={handleCheckout} disabled={loading}>
              {loading ? "Redirecting to Stripe..." : "Subscribe with Stripe"}
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between border-indigo-500">
          <CardHeader>
            <CardTitle className="text-2xl">Pro Tutor — $15</CardTitle>
            <p className="text-sm text-slate-500">One-time upgrade</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Unlimited tuition batch postings
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Verified Pro badge on listings
              </li>
            </ul>
            <Button className="w-full" onClick={handleCheckout} disabled={loading}>
              {loading ? "Redirecting to Stripe..." : "Subscribe with Stripe"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
