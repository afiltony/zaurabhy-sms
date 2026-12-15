"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, Loader2, Smartphone } from "lucide-react";

/**
 * Pay the exact order amount to the Zaurabhya UPI ID, then report the UPI
 * reference (UTR). The order is confirmed once the payment is verified.
 */
export default function UpiPaymentPanel({
  orderId,
  orderNumber,
  amount,
  vpa,
  payeeName,
  link,
  qrSvg,
}: {
  orderId: string;
  orderNumber: string;
  amount: number;
  vpa: string;
  payeeName: string;
  link: string;
  qrSvg: string;
}) {
  const router = useRouter();
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function copyVpa() {
    try {
      await navigator.clipboard.writeText(vpa);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the UPI ID is still shown on screen.
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\d{12}$/.test(reference)) {
      setError("Enter the 12-digit UPI reference (UTR) shown in your UPI app after paying.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout/upi-reference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, reference }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error ?? "Could not submit your payment reference. Please try again.");
        setSubmitting(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Network problem. Please check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-8 rounded-2xl border-2 border-coral bg-white p-6 text-left">
      <h2 className="font-heading text-xl font-bold text-ink">Pay ₹{amount.toLocaleString("en-IN")} by UPI</h2>
      <p className="mt-1 text-sm text-ink-muted">
        Use Google Pay, PhonePe, Paytm, BHIM or any UPI app. Order {orderNumber}.
      </p>

      <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        <div
          className="h-48 w-48 shrink-0 rounded-xl border border-border bg-white p-2"
          role="img"
          aria-label={`UPI QR code to pay ₹${amount} to ${payeeName}`}
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />
        <div className="w-full space-y-3 text-sm">
          <a
            href={link}
            className="flex items-center justify-center gap-2 rounded-full bg-coral px-5 py-3 font-bold text-white transition hover:bg-teal sm:hidden"
          >
            <Smartphone className="h-4 w-4" /> Pay with UPI app
          </a>
          <p className="hidden text-ink-soft sm:block">Scan the QR code with your phone&apos;s UPI app.</p>
          <div className="rounded-xl bg-cream/60 p-3">
            <p className="text-xs text-ink-muted">Or pay to this UPI ID</p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="break-all font-mono font-bold text-ink">{vpa}</span>
              <button
                type="button"
                onClick={copyVpa}
                className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-white px-3 py-1 text-xs font-bold text-ink-soft hover:border-teal"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Name: {payeeName} &middot; Amount: exactly ₹{amount.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={submit} className="mt-6 border-t border-border pt-5">
        <label htmlFor="utr" className="block text-sm font-bold text-ink">
          After paying, enter the 12-digit UPI reference (UTR)
        </label>
        <p className="mt-0.5 text-xs text-ink-muted">
          You&apos;ll find it in your UPI app&apos;s payment details, as &quot;UTR&quot; or &quot;UPI Ref No&quot;.
        </p>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="utr"
            inputMode="numeric"
            autoComplete="off"
            maxLength={12}
            value={reference}
            onChange={(e) => setReference(e.target.value.replace(/\D/g, ""))}
            placeholder="123456789012"
            className="flex-1 rounded-lg border border-border bg-white px-4 py-3 font-mono text-base outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
          />
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-bold text-teal-foreground transition hover:bg-coral disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            I have paid
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-2 text-sm text-coral">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
