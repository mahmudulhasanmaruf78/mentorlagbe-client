"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Card } from "@/components/ui/card";

interface PaymentRecord {
  _id: string;
  userName: string;
  userEmail: string;
  userRole: string;
  planName: string;
  amount: number;
  currency: string;
  transactionId: string;
  paidAt: string;
}

export default function AdminTransactionsPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);

  useEffect(() => {
    apiFetch<{ payments: PaymentRecord[] }>("/api/payments")
      .then((res) => setPayments(res.payments || []))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Stripe Transactions</h1>
      {payments.length === 0 ? (
        <Card className="p-8 text-center text-slate-500">
          No Stripe transactions recorded yet.
        </Card>
      ) : (
        <div className="grid gap-4">
          {payments.map((p) => (
            <Card key={p._id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="font-semibold">
                  {p.userName} ({p.userRole})
                </p>
                <p className="text-sm text-slate-500">
                  {p.userEmail} • {p.planName}
                </p>
                <p className="text-xs text-slate-400">
                  Tx: {p.transactionId} • {new Date(p.paidAt).toLocaleString()}
                </p>
              </div>
              <p className="text-lg font-bold text-emerald-600">
                ${p.amount} {p.currency}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
