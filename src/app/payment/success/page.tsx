"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { syncJwtToken } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [status, setStatus] = useState("Verifying your Stripe payment...");

  useEffect(() => {
    async function verify() {
      if (!sessionId) {
        setStatus("Payment completed! Your account is being updated.");
        return;
      }
      try {
        await apiFetch(`/api/payments/verify-session?session_id=${sessionId}`);
        await syncJwtToken();
        setStatus("Your Pro Plan is now active! Thank you for subscribing.");
      } catch {
        setStatus("Payment received. Please refresh your dashboard shortly.");
      }
    }
    verify();
  }, [sessionId]);

  return (
    <Card className="w-full p-8 text-center">
      <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
      <h1 className="mt-4 text-2xl font-bold">Payment Successful</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{status}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/dashboard/profile">
          <Button>Go to Profile</Button>
        </Link>
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
      </div>
    </Card>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg items-center px-4">
      <Suspense fallback={<Card className="w-full p-8 text-center">Loading...</Card>}>
        <PaymentSuccessContent />
      </Suspense>
    </div>
  );
}
