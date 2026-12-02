import React, { useState, useEffect } from 'react';
import { KeyRound, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function MembershipModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'gumroad' | 'magic'>('gumroad');
  const [email, setEmail] = useState('');
  const [licenseKey, setLicenseKey] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    const handler = () => setIsOpen(true);
    window.addEventListener('open-biby-signin', handler);
    return () => window.removeEventListener('open-biby-signin', handler);
  }, []);

  const handleVerifyGumroad = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setStatus(null);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_gumroad', licenseKey }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus('bibyColoring Pass verified! Full studio unlocked.');
        setIsMember(true);
      } else {
        setError(data.error || 'Invalid Gumroad license key.');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setStatus(null);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'magic_link', email }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus(`Instant access granted for ${email}! Code: ${data.code}`);
        setIsMember(true);
      } else {
        setError(data.error || 'Failed to sign in.');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 rounded-full border border-sky-300 text-slate-900 bg-sky-50 hover:bg-sky-100 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
      >
        <KeyRound className="w-3.5 h-3.5 text-sky-600" />
        <span>{isMember ? '👑 Pass Active' : 'Sign In / Gumroad Pass'}</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-sky-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-extrabold font-fredoka text-slate-900">
                {isMember ? 'Your bibyColoring Pass' : 'Frictionless Sign In'}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 mb-5">
              No passwords to remember. Paste your Gumroad purchase license key or sign in with an email magic code.
            </p>

            <div className="flex gap-2 p-1 bg-sky-50 rounded-2xl mb-5 border border-sky-100">
              <button
                type="button"
                onClick={() => setMode('gumroad')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === 'gumroad' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Gumroad License
              </button>
              <button
                type="button"
                onClick={() => setMode('magic')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === 'magic' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Magic Email Code
              </button>
            </div>

            {mode === 'gumroad' ? (
              <form onSubmit={handleVerifyGumroad} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Gumroad License Key
                  </label>
                  <input
                    type="text"
                    placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX"
                    value={licenseKey}
                    onChange={(e) => setLicenseKey(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !licenseKey.trim()}
                  className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-md transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Verify License Key</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleMagicLink} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="parent@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !email.trim()}
                  className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-md transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Sign In with Magic Code</span>
                </button>
              </form>
            )}

            {status && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{status}</span>
              </div>
            )}

            {error && (
              <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Direct Purchase Grid (Zero Dead Ends) */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="text-center mb-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800 bg-sky-100/70 px-2.5 py-0.5 rounded-full">
                  Need a Coloring Pass? Get Instant Access:
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                <a
                  href="https://csaonlineshop.gumroad.com/l/axngqv?wanted=true"
                  target="_blank"
                  rel="noreferrer"
                  className="gumroad-button p-2.5 rounded-xl border border-sky-200 bg-sky-50/70 hover:bg-sky-100 text-left transition-all"
                >
                  <div className="text-[11px] font-black text-slate-900">Starter Pack ($5)</div>
                  <div className="text-[10px] text-sky-700">3 Coloring Books + 20 Pages</div>
                </a>

                <a
                  href="https://csaonlineshop.gumroad.com/l/nrnpql?wanted=true"
                  target="_blank"
                  rel="noreferrer"
                  className="gumroad-button p-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-left transition-all"
                >
                  <div className="text-[11px] font-black text-slate-900">Family Bundle ($12)</div>
                  <div className="text-[10px] text-indigo-700">10 Books + 80 Bold Pages</div>
                </a>
              </div>

              <a
                href="#pricing"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-black text-sky-300 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
              >
                <span>✨ Compare All Plans & Printed Coloring Books</span>
              </a>

              <p className="text-[10px] text-slate-500 text-center mt-2.5 leading-tight">
                After checkout, copy your License Key from your receipt and paste it above to unlock immediately.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
