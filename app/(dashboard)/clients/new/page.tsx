"use client";

import { GlowCard } from "@/components/ui/spotlight-card";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase/client";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { validateClientAmount, validateDueDate, todayDateInput } from "@/lib/client-validation";
import { useCredits } from "@/components/providers/app-providers";
import { parseJsonResponse } from "@/lib/parse-json-response";
import { useToast } from "@/components/ui/toast";

export default function NewClientPage() {
  const router = useRouter();
  const { credits, setCredits } = useCredits();
  const { addToast } = useToast();
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    client_name: "",
    client_email: "",
    work: "",
    amount: "",
    currency: "INR",
    due_date: "",
    notes: "",
    client_phone: "",
  });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/auth");
        return;
      }
      setUserId(user.uid);
    });
    return () => unsub();
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!userId) {
      setError("Please log in first.");
      return;
    }
    if (!form.client_name || !form.client_email || !form.work || !form.amount || !form.due_date) {
      setError("Name, email, work, amount, and due date are required.");
      return;
    }

    const numericAmount = Number(form.amount);
    const amountError = validateClientAmount(numericAmount);
    if (amountError) {
      setError(amountError);
      return;
    }

    const dueDateError = validateDueDate(form.due_date);
    if (dueDateError) {
      setError(dueDateError);
      return;
    }

    if (credits <= 0) {
      setError("You have no credits. Please buy more from the billing page.");
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_name: form.client_name,
          client_email: form.client_email,
          work: form.work,
          amount: numericAmount,
          currency: form.currency,
          due_date: form.due_date,
          notes: form.notes,
          client_phone: form.client_phone,
        }),
      });

      const { data, error: apiError } = await parseJsonResponse<{ credits?: number }>(res);
      if (apiError) {
        setError(apiError);
        setLoading(false);
        return;
      }

      if (typeof data?.credits === "number") {
        setCredits(data.credits);
      }

      addToast("Client created successfully!", "success", 3000);
      router.push("/clients");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An unknown error occurred");
      setLoading(false);
    }
  };

  const fi =
    "w-full bg-slate-50 dark:bg-black/40 border border-gray-200 dark:border-gray-800/60 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:border-emerald-500/60 transition-all";

  return (
    <>
      <div className="max-w-xl mx-auto pb-12 relative z-10">
        <div className="mb-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-2xl font-light text-slate-900 dark:text-white">Add Client</h1>
            <p className="text-gray-500 text-sm">1 credit is used when creating a client.</p>
          </div>
        </div>

        <div className="mb-4 flex items-center gap-2 text-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-gray-500 dark:text-gray-400">
            Available credits:{" "}
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{credits}</span>
          </span>
          {credits === 0 && (
            <button
              type="button"
              onClick={() => router.push("/billing")}
              className="ml-2 text-xs text-emerald-600 dark:text-emerald-400 underline"
            >
              Buy credits
            </button>
          )}
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-400/30 bg-red-50 dark:bg-red-400/10 p-3 text-sm text-red-600 dark:text-red-300">
            {error}
          </div>
        )}

        <GlowCard customSize>
          <div className="space-y-4">
            {[
              { name: "client_name", placeholder: "Client Name", type: "text" },
              { name: "client_email", placeholder: "Client Email", type: "email" },
              { name: "work", placeholder: "Work Done (e.g. Logo design for landing page)", type: "text" },
            ].map((field) => (
              <input
                key={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                onChange={handleChange}
                className={fi}
              />
            ))}

            <div className="flex gap-3">
              <select
                name="currency"
                onChange={handleChange}
                className="bg-slate-50 dark:bg-black/40 border border-gray-200 dark:border-gray-800/60 rounded-xl px-3 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/50"
              >
                <option value="INR">INR ₹</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
                <option value="GBP">GBP £</option>
                <option value="CAD">CAD $</option>
                <option value="AUD">AUD $</option>
                <option value="SGD">SGD $</option>
              </select>
              <input
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Invoice Amount"
                onChange={handleChange}
                className={`flex-1 ${fi}`}
              />
            </div>

            <input
              name="client_phone"
              type="tel"
              placeholder="Phone (optional, for WhatsApp reminders — include country code)"
              onChange={handleChange}
              className={fi}
            />
            <textarea
              name="notes"
              placeholder="Private notes (optional)"
              rows={2}
              onChange={handleChange}
              className={`${fi} resize-none`}
            />
            <div>
              <label htmlFor="due_date" className="text-xs text-gray-500 mb-1.5 block">
                Payment Due Date
              </label>
              <input
                id="due_date"
                name="due_date"
                type="date"
                min={todayDateInput()}
                onChange={handleChange}
                className={fi}
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="w-full mt-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold py-3 text-sm disabled:opacity-60 hover:bg-emerald-400 transition-colors"
            >
              {loading ? "Saving..." : "Save Client"}
            </button>
          </div>
        </GlowCard>
      </div>
    </>
  );
}
