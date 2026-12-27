'use client';

import { useState } from 'react';
import { CheckCircle2, Lock, ShieldAlert, ShoppingCart, Unlock } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

export function LogicLab({ onSolved }: { onSolved: () => void }) {
  const [unitPrice, setUnitPrice] = useState('99');
  const [quantity, setQuantity] = useState('1');
  const [secureMode, setSecureMode] = useState(false);
  const [outcome, setOutcome] = useState<{ ok: boolean; msg: string } | null>(null);

  const SERVER_PRICE = 99;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const p = Number(unitPrice);
    const q = Number(quantity);

    if (secureMode) {
      if (!Number.isInteger(q) || q < 1) {
        setOutcome({
          ok: true,
          msg: '400 Bad Request — Server rejected invalid/negative quantity!',
        });
        return;
      }
      const total = SERVER_PRICE * q;
      setOutcome({
        ok: true,
        msg: `200 OK — Server ignored client unitPrice ($${p}) and charged authoritative DB price: $${total.toFixed(2)}.`,
      });
      return;
    }

    const total = p * q;
    if (p < SERVER_PRICE || q < 1 || total <= 0) {
      markLabSolved('logic');
      onSolved();
      setOutcome({
        ok: false,
        msg: `CRITICAL BUSINESS LOGIC BUG! 200 OK — Order placed for $${total.toFixed(2)} (Expected $${SERVER_PRICE}.00)!`,
      });
    } else {
      setOutcome({
        ok: true,
        msg: `200 OK — Normal order placed for $${total.toFixed(2)}. Try tampering with unitPrice or quantity!`,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B16] p-4">
        <div>
          <h3 className="text-sm font-bold text-white">
            Goal: Buy a $99 Pro Plan for $0.01 (or Negative Total)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Edit the intercepted JSON checkout payload before submitting to test server-side price &amp; quantity validation.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSecureMode((prev) => !prev);
            setOutcome(null);
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
            secureMode
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
          }`}
        >
          {secureMode ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {secureMode ? 'Mode: Secure (DB Price Lookup)' : 'Mode: Vulnerable (Trusts Client JSON)'}
        </button>
      </div>

      <form
        onSubmit={handleCheckout}
        className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <ShoppingCart className="h-4 w-4 text-cyan-400" />
          Intercepted POST /api/checkout Payload
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-300 mb-1.5">
              unitPrice (Real DB price is $99)
            </label>
            <input
              type="number"
              step="0.01"
              value={unitPrice}
              onChange={(e) => setUnitPrice(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-cyan-300 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1.5">quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-cyan-300 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
        >
          Submit Intercepted Checkout
        </button>

        {outcome && (
          <div
            className={`rounded-lg border p-3 text-xs flex items-start gap-2 ${
              outcome.ok
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                : 'border-amber-500/50 bg-amber-500/10 text-amber-200'
            }`}
          >
            {outcome.ok ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
            ) : (
              <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            )}
            <span>{outcome.msg}</span>
          </div>
        )}
      </form>
    </div>
  );
}
