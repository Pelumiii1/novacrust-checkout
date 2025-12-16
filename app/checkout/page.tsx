"use client";

import { WidgetCard } from "@/component/lsyout/WidgetCard";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const [payAmount, setPayAmount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [amountError, setAmountError] = useState<string | null>(null);

  const hanleSubmit = () => {
    if (!payAmount || payAmount <= 0) {
      setAmountError("Enter an amount greater than 0.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      router.push(`/success`);
    }, 800);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-lg px-4 py-10">
        <WidgetCard>
          <h1 className="sr-only">Crypto checkout</h1>
          <form
            className="flex flex-col gap-6"
            onSubmit={(e) => {
              e.preventDefault();
              hanleSubmit();
            }}
          >
            {/* Top tabs */}
            <div className="flex items-center justify-between rounded-full bg-[#F2F2F2] p-1 text-xs font-medium">
              <button
                className="flex-1 rounded-full bg-[#013941] px-3 py-2 text-center text-white"
                type="button"
              >
                Crypto to cash
              </button>
              <button
                className="flex-1 rounded-full px-3 py-2 text-center text-[#828282]"
                type="button"
              >
                Cash to crypto
              </button>
              <button
                className="flex-1 rounded-full px-3 py-2 text-center text-[#828282]"
                type="button"
              >
                Crypto to fiat loan
              </button>
            </div>

            {/* Amount section shell */}
            <section aria-label="Payment amounts" className="space-y-4">
              <div className="border border-[#E0E0E0] px-4 py-3 rounded-2xl">
                <label
                  className="mb-1 block text-[16px] text-[#828282]"
                  htmlFor="pay-amount"
                >
                  You pay
                </label>
                <div className="flex items-center justify-between">
                  <input
                    type="number"
                    value={payAmount}
                    onChange={(e) => setPayAmount(Number(e.target.value))}
                    min={0}
                    className="w-full bg-transparent text-base font-semibold text-slate-900 outline-none"
                    aria-label="Amount you pay"
                    aria-invalid={!!amountError}
                    aria-describedby={
                      amountError ? "pay-amount-error" : undefined
                    }
                    required
                  />
                  <button
                    type="button"
                    className="ml-3 inline-flex items-center gap-1 rounded-full bg-[#F7F7F7] border border-[#E0E0E0] px-3 py-1 text-xs font-medium text-[#013941] shadow-sm"
                  >
                    <span>ETH</span>
                  </button>
                </div>
                {amountError && (
                  <p
                    id="pay-amount-error"
                    className="mt-1 text-xs text-red-500"
                    aria-live="polite"
                  >
                    {amountError}
                  </p>
                )}
              </div>

              <div className="border border-[#E0E0E0] px-4 py-3 rounded-2xl">
                <label className="mb-1 block text-[16px] text-[#828282]">
                  You receive
                </label>
                <div className="flex items-center justify-between">
                  <span
                    className="text-base font-semibold text-slate-900"
                    aria-label="Amount you receive"
                  >
                    1.00
                  </span>
                  <button
                    type="button"
                    className="ml-3 inline-flex items-center gap-1 rounded-full bg-[#F7F7F7] border border-[#E0E0E0] px-3 py-1 text-xs font-medium text-[#013941] shadow-sm"
                  >
                    <span>NGN</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Pay from / Pay to */}
            <section aria-label="Payment route" className="space-y-4">
              <div>
                <label className="mb-1 block text-xs text-[#013941]">
                  Pay from
                </label>
                <div className="rounded-[30px] border border-[#E0E0E0] bg-white px-4 py-3">
                  <select
                    className="w-full bg-transparent text-sm text-slate-900 outline-none"
                    defaultValue=""
                    aria-label="Select where you are paying from"
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option>Crypto wallet</option>
                    <option>Exchange account</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#013941]">
                  Pay to
                </label>
                <div className="rounded-[30px] border border-[#E0E0E0] bg-white px-4 py-3">
                  <select
                    className="w-full bg-transparent text-sm text-slate-900 outline-none"
                    defaultValue=""
                    aria-label="Select where you are paying to"
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option>Nigerian bank account</option>
                    <option>Mobile money</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Bottom CTA placeholder */}
            <button
              type="submit"
              disabled={isSubmitting || !payAmount || payAmount <= 0}
              className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-[30px] bg-[#013941] text-sm text-white hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white font-bold disabled:cursor-not-allowed disabled:bg-emerald-300"
            >
              {isSubmitting ? "Processing..." : "Convert now"}
            </button>
          </form>
        </WidgetCard>
      </div>
    </main>
  );
}
