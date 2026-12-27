'use client';

import { useState } from 'react';
import { CheckCircle2, Lock, Send, ShieldAlert, Unlock } from 'lucide-react';
import { markLabSolved } from '@/lib/progress';

const MOCK_INVOICES: Record<string, { id: number; ownerId: number; customer: string; amount: string; cardLast4: string }> = {
  '1042': { id: 1042, ownerId: 1042, customer: 'Alex Rivera (YOU)', amount: '$149.00', cardLast4: '4242' },
  '1041': { id: 1041, ownerId: 1041, customer: 'Priya Sharma (Other User)', amount: '$2,450.00', cardLast4: '8819' },
  '1001': { id: 1001, ownerId: 1001, customer: 'Enterprise Admin Corp', amount: '$18,900.00', cardLast4: '1004' },
};

export function IdorLab({ onSolved }: { onSolved: () => void }) {
  const [invoiceId, setInvoiceId] = useState('1042');
  const [secureMode, setSecureMode] = useState(false);
  const [response, setResponse] = useState<{ code: number; body: string; isIdor: boolean } | null>(null);

  const sendRequest = () => {
    const record = MOCK_INVOICES[invoiceId.trim()];
    if (!record) {
      setResponse({
        code: 404,
        body: JSON.stringify({ error: 'Invoice not found' }, null, 2),
        isIdor: false,
      });
      return;
    }

    if (secureMode && record.ownerId !== 1042) {
      setResponse({
        code: 403,
        body: JSON.stringify(
          { error: 'Forbidden: You do not have permission to view this invoice.' },
          null,
          2
        ),
        isIdor: false,
      });
      return;
    }

    const isIdor = record.ownerId !== 1042;
    if (isIdor) {
      markLabSolved('idor');
      onSolved();
    }

    setResponse({
      code: 200,
      body: JSON.stringify(record, null, 2),
      isIdor,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#070B16] p-4">
        <div>
          <h3 className="text-sm font-bold text-white">
            Goal: Access Another User&apos;s Invoice (Logged in as User #1042)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Change the invoice ID in the API request (try <code className="text-cyan-300">1041</code> or <code className="text-cyan-300">1001</code>) to test horizontal &amp; vertical IDOR.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSecureMode((prev) => !prev);
            setResponse(null);
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
            secureMode
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
          }`}
        >
          {secureMode ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          {secureMode ? 'Mode: Secure (Ownership Check)' : 'Mode: Vulnerable (No Authz Check)'}
        </button>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-1 items-center rounded-lg border border-slate-700 bg-slate-950 overflow-hidden">
            <span className="bg-slate-900 px-3 py-2.5 font-mono text-xs font-bold text-emerald-400 border-r border-slate-800">
              GET
            </span>
            <span className="pl-3 font-mono text-xs text-slate-400">/api/v1/invoices/</span>
            <input
              type="text"
              value={invoiceId}
              onChange={(e) => setInvoiceId(e.target.value)}
              className="flex-1 bg-transparent px-1 py-2.5 font-mono text-xs text-cyan-300 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={sendRequest}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            Send Request
          </button>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="text-slate-500">Quick IDs:</span>
          {['1042', '1041', '1001'].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setInvoiceId(id)}
              className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-cyan-300 hover:border-cyan-500/50 cursor-pointer"
            >
              {id}
            </button>
          ))}
        </div>

        {response && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">HTTP Status:</span>
              <span
                className={`rounded px-2 py-0.5 font-mono font-bold ${
                  response.code === 200
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-rose-500/15 text-rose-300'
                }`}
              >
                {response.code}
              </span>
            </div>

            <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200">
              {response.body}
            </pre>

            {response.isIdor ? (
              <div className="rounded-lg border border-amber-500/50 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-start gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                <span>
                  <strong>IDOR Vulnerability Confirmed!</strong> You are logged in as User #1042, yet the API returned another user&apos;s private invoice and card digits.
                </span>
              </div>
            ) : response.code === 403 ? (
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                <span>
                  <strong>Access Control Enforced!</strong> Server verified <code className="text-white">invoice.ownerId === req.user.id</code> and blocked the unauthorized request.
                </span>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
