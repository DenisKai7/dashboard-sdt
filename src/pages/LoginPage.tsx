import React, { useState } from "react";
import { Lock, Mail, LogIn, ShieldCheck } from "lucide-react";

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password || submitting) return;
    setErrorMsg("");
    setSubmitting(true);
    try {
      await onLogin(email.trim().toLowerCase(), password);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Email atau password tidak valid.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0A1931] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#0D2B6B] text-white px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-sky-400 shrink-0" />
            <div>
              <h1 className="text-lg font-extrabold tracking-wide">
                MONITORING SDT & STC — 2026
              </h1>
              <p className="text-xs text-sky-200">
                Masuk menggunakan akun personil terdaftar
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
          {errorMsg && (
            <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Email Kantor
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@shelter.co.id"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0D2B6B] text-white font-bold hover:bg-[#0A1931] disabled:opacity-50 transition cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>{submitting ? "Memverifikasi..." : "Masuk"}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
