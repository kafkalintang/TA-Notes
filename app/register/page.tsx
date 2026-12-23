
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenCheck,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { registerUser } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Semua kolom wajib diisi.");
      return;
    }

    if (password.length < 8) {
      setError("Password minimal harus 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    if (!agree) {
      setError("Silakan setujui ketentuan penggunaan terlebih dahulu.");
      return;
    }

    setLoading(true);

    const result = registerUser(name.trim(), email.trim(), password);

    if (!result.success) {
      setError(result.message);
      setLoading(false);
      return;
    }

    setSuccess("Akun berhasil dibuat! Mengarahkan ke halaman login...");

    setTimeout(() => {
      router.push("/login");
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-[#f8fbff] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-[28px] overflow-hidden border border-slate-100 shadow-xl shadow-blue-100/40">

        {/* Left Panel */}
        <section className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#eaf4ff] via-[#f4f9ff] to-white p-12 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative z-10">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
                <BookOpenCheck className="text-white" size={23} />
              </div>
              <span className="text-xl font-bold text-slate-800">
                TA<span className="text-blue-600">Notes</span>
              </span>
            </Link>

            <div className="mt-24 max-w-md">
              <span className="text-blue-600 text-sm font-semibold tracking-wide">
                START YOUR JOURNEY
              </span>

              <h1 className="text-4xl font-bold leading-tight text-slate-800 mt-4">
                Build better projects,
                <span className="text-blue-600"> one note at a time.</span>
              </h1>

              <p className="text-slate-500 leading-7 mt-5">
                Create your personal workspace to organize ideas,
                track development, manage testing, and document
                every important project decision.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Organize multiple projects",
                  "Track tasks and development progress",
                  "Keep technical documentation in one place",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={19} className="text-blue-600 shrink-0" />
                    <span className="text-sm text-slate-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-slate-400">
            © 2026 TA Notes. All rights reserved.
          </p>
        </section>

        {/* Register Form */}
        <section className="flex items-center justify-center px-6 sm:px-12 py-12">
          <div className="w-full max-w-md">

            <Link href="/" className="flex lg:hidden items-center gap-3 mb-10 w-fit">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                <BookOpenCheck className="text-white" size={21} />
              </div>
              <span className="text-xl font-bold text-slate-800">
                TA<span className="text-blue-600">Notes</span>
              </span>
            </Link>

            <div className="mb-7">
              <p className="text-sm font-semibold text-blue-600 mb-3">
                CREATE YOUR ACCOUNT
              </p>

              <h2 className="text-3xl font-bold text-slate-800">
                Get started with TA Notes
              </h2>

              <p className="text-slate-500 mt-3 text-sm leading-6">
                Create an account and start organizing your projects
                in one workspace.
              </p>
            </div>

            {error && (
              <div className="mb-5 flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-4">
                <AlertCircle size={19} className="text-red-500 mt-0.5 shrink-0" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {success && (
              <div className="mb-5 flex items-start gap-3 bg-green-50 border border-green-100 rounded-xl p-4">
                <CheckCircle2 size={19} className="text-green-600 mt-0.5 shrink-0" />
                <p className="text-sm text-green-700">{success}</p>
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full h-12 pl-11 pr-12 rounded-xl border border-slate-200 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <LockKeyhole size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full h-12 pl-11 pr-12 rounded-xl border border-slate-200 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                  >
                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-blue-600 shrink-0"
                />
                <span className="text-xs leading-5 text-slate-500">
                  I agree to the terms of use and understand that my
                  project information will be managed in my workspace.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading || !!success}
                className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-blue-200 disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create Account"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="mt-7 text-center">
              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 font-semibold hover:text-blue-700">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
