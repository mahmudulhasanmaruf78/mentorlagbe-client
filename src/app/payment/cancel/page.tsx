import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg items-center px-4">
      <Card className="w-full p-8 text-center">
        <XCircle className="mx-auto h-14 w-14 text-red-500" />
        <h1 className="mt-4 text-2xl font-bold">Payment Cancelled</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Your Stripe checkout was cancelled. No charges were made.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/pricing">
            <Button>View Plans</Button>
          </Link>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
