import React, { useState } from "react";
import { ShieldCheck, Lock, Mail, Eye, EyeOff, UserCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const DEMO_ACCOUNTS = [
  {
    label: "Manager (Agus Mulyono)",
    email: "agus.mulyono@shelter.co.id",
    password: "shelter123",
  },
  {
    label: "Karyawan SDT (Rina Kartika)",
    email: "rina.kartika@shelter.co.id",
    password: "shelter123",
  },
  {
    label: "Karyawan STC (Nadia Putri)",
    email: "nadia.putri@shelter.co.id",
    password: "shelter123",
  },
];

export const LoginPage: React.FC = () => {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    const res = await login(email.trim(), password);
    if (!res.ok) {
      setErrorMsg(res.message || "Email atau password tidak valid.");
    }
  };

  const applyDemoAccount = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrorMsg("");
  };

  return (
    <div className="min-h-dvh w-full bg-gradient-to-br from-[#0A1931] via-[#0D2B6B] to-[#0284C7] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200/80 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[#0284C7] text-xs font-bold uppercase tracking-widest mb-1.5">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Shelter Development Training & Training Center</span>
        </div>
        <h1 className="text-2xl font-extrabold text-[#0D2B6B] tracking-tight">
          Jobdesc & Performance Tracker
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-6">
          Where Human Capital & Technology Converged
        </p>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Email Kantor
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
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
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-slate-400 hover:text-slate-700 absolute right-3 top-2.5"
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#0D2B6B] text-white font-bold hover:bg-[#0A1931] transition disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Memverifikasi..." : "Masuk ke Sistem"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 mb-2.5">
            <UserCheck className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Isi Cepat Akun Dummy (Password: shelter123)</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => applyDemoAccount(acc.email, acc.password)}
                className="text-xs px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-sky-50 hover:text-[#0D2B6B] hover:border-sky-200 border border-slate-200 text-slate-700 font-semibold transition cursor-pointer"
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
