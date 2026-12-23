
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { loginUser } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Email dan password wajib diisi.");
      return;
    }

    setLoading(true);

    const result = loginUser(email, password);

    if (!result.success) {
      setError(result.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <main className="aurora-page min-h-screen relative flex items-center justify-center px-5 py-12 overflow-hidden">

      {/* Aurora Background */}
      <div className="aurora-background">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="aurora aurora-three" />
        <div className="aurora aurora-four" />
      </div>

      {/* Background Grid */}
      <div className="aurora-grid" />

      {/* Floating Particles */}
      <div className="particles">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="particle"
            style={{
              left: `${(index * 37 + 8) % 100}%`,
              top: `${(index * 23 + 5) % 100}%`,
              animationDelay: `${index * -0.8}s`,
              animationDuration: `${8 + (index % 6) * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl aurora-entrance">

        <div className="grid lg:grid-cols-2 overflow-hidden rounded-[30px] border border-white/60 bg-white/85 shadow-[0_30px_100px_rgba(20,50,120,0.18)] backdrop-blur-2xl">

          {/* Left Side */}
          <section className="relative hidden lg:flex flex-col justify-between overflow-hidden p-12 bg-gradient-to-br from-[#eaf4ff] via-white to-[#f1edff]">

            <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-blue-300/30 blur-[90px]" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-violet-300/25 blur-[100px]" />

            {/* Brand */}
            <div className="relative z-10">
              <Link href="/" className="flex items-center gap-3 w-fit group">
                <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-300/40 transition-transform group-hover:rotate-6">
                  <BookOpenCheck className="text-white" size={24} />
                </div>

                <span className="text-2xl font-bold tracking-tight text-slate-800">
                  TA<span className="text-blue-600">Notes</span>
                </span>
              </Link>

              {/* Hero */}
              <div className="mt-24 max-w-md relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-xs font-semibold text-blue-600 shadow-sm">
                  <Sparkles size={14} />
                  YOUR PERSONAL PROJECT WORKSPACE
                </div>

                <h1 className="mt-7 text-[42px] font-bold leading-[1.2] tracking-tight text-slate-800">
                  Turn your ideas into
                  <span className="block bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
                    something meaningful.
                  </span>
                </h1>

                <p className="mt-6 text-[15px] leading-8 text-slate-500">
                  A dedicated workspace to plan projects, document
                  development, organize technical knowledge, and
                  track every step of your progress.
                </p>
              </div>

              {/* Feature Cards */}
              <div className="relative mt-12 space-y-3">
                <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/65 p-4 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                    <BookOpenCheck className="text-blue-600" size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">
                      Organized Documentation
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Keep every project detail in one place.
                    </p>
                  </div>
                  <CheckCircle2 className="ml-auto text-blue-500" size={19} />
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/65 p-4 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50">
                    <ShieldCheck className="text-violet-600" size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">
                      Complete Project Tracking
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      From planning to testing and deployment.
                    </p>
                  </div>
                  <CheckCircle2 className="ml-auto text-violet-500" size={19} />
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 flex items-center justify-between">
              <p className="text-xs text-slate-400">
                © 2026 TA Notes. All rights reserved.
              </p>
              <span className="text-xs font-medium text-slate-400">
                Build. Document. Grow.
              </span>
            </div>
          </section>

          {/* Right Side - Login */}
          <section className="relative flex items-center justify-center px-6 py-12 sm:px-12 lg:py-16">

            <div className="w-full max-w-md">

              {/* Mobile Brand */}
              <Link
                href="/"
                className="mb-12 flex w-fit items-center gap-3 lg:hidden"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600">
                  <BookOpenCheck className="text-white" size={22} />
                </div>
                <span className="text-xl font-bold text-slate-800">
                  TA<span className="text-blue-600">Notes</span>
                </span>
              </Link>

              {/* Heading */}
              <div className="mb-9">
                <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-blue-600">
                  <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                  WELCOME BACK
                </div>

                <h2 className="text-3xl font-bold tracking-tight text-slate-800">
                  Sign in to your
                  <span className="block text-blue-600">workspace.</span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  Pick up where you left off. Your projects and
                  documentation are waiting for you.
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 animate-shake">
                  <AlertCircle
                    size={19}
                    className="mt-0.5 shrink-0 text-red-500"
                  />
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-5">

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                  </label>

                  <div className="login-input-wrapper">
                    <Mail
                      size={19}
                      className="login-input-icon"
                    />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="login-input"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  <div className="login-input-wrapper">
                    <LockKeyhole
                      size={19}
                      className="login-input-icon"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="login-input pr-12"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="password-toggle"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 accent-blue-600"
                    />
                    <span className="text-sm text-slate-500">
                      Remember me
                    </span>
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="login-submit group"
                >
                  <span>
                    {loading ? "Signing in..." : "Sign In"}
                  </span>

                  {!loading && (
                    <ArrowRight
                      size={19}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>
              </form>

              {/* Register */}
              <div className="mt-8 text-center">
                <p className="text-sm text-slate-500">
                  Don't have an account?{" "}
                  <Link
                    href="/register"
                    className="font-bold text-blue-600 transition hover:text-indigo-600"
                  >
                    Create an account
                  </Link>
                </p>
              </div>

              {/* Footer */}
              <div className="mt-12 flex items-center justify-center gap-2">
                <ShieldCheck size={15} className="text-slate-400" />
                <p className="text-xs text-slate-400">
                  Your personal project workspace
                </p>
              </div>
            </div>
          </section>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Designed for ideas, projects, and progress.
        </p>
      </div>

      {/* Custom Aurora CSS */}
      <style jsx global>{`
        .aurora-page {
          background: #edf4ff;
          isolation: isolate;
        }

        .aurora-background {
          position: absolute;
          inset: -20%;
          z-index: -2;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 15% 20%, #dbeafe 0%, transparent 45%),
            radial-gradient(ellipse at 85% 80%, #ede9fe 0%, transparent 45%),
            #f8fbff;
        }

        .aurora {
          position: absolute;
          width: 75%;
          height: 55%;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.65;
          mix-blend-mode: multiply;
          transform: translate3d(0, 0, 0);
          will-change: transform;
        }

        .aurora-one {
          top: -10%;
          left: -15%;
          background: linear-gradient(
            120deg,
            #60a5fa,
            #818cf8,
            #c4b5fd
          );
          animation: auroraOne 18s ease-in-out infinite alternate;
        }

        .aurora-two {
          top: 15%;
          right: -20%;
          background: linear-gradient(
            130deg,
            #67e8f9,
            #38bdf8,
            #818cf8
          );
          animation: auroraTwo 22s ease-in-out infinite alternate;
        }

        .aurora-three {
          bottom: -20%;
          left: 5%;
          background: linear-gradient(
            120deg,
            #a5b4fc,
            #f0abfc,
            #93c5fd
          );
          animation: auroraThree 20s ease-in-out infinite alternate;
        }

        .aurora-four {
          bottom: 0;
          right: -10%;
          background: linear-gradient(
            120deg,
            #bae6fd,
            #c4b5fd,
            #fbcfe8
          );
          animation: auroraFour 24s ease-in-out infinite alternate;
        }

        .aurora-grid {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(100, 116, 139, 0.13) 1px, transparent 1px),
            linear-gradient(90deg, rgba(100, 116, 139, 0.13) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 85%);
        }

        .particles {
          position: absolute;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: white;
          box-shadow: 0 0 12px 3px rgba(59, 130, 246, 0.4);
          animation: particleFloat linear infinite;
        }

        .aurora-entrance {
          animation: entrance 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .login-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .login-input-icon {
          position: absolute;
          left: 16px;
          color: #94a3b8;
          pointer-events: none;
          transition: color 0.2s;
        }

        .login-input {
          width: 100%;
          height: 52px;
          padding: 0 16px 0 47px;
          border: 1px solid #e2e8f0;
          border-radius: 13px;
          background: rgba(255, 255, 255, 0.8);
          color: #334155;
          font-size: 14px;
          outline: none;
          transition: all 0.25s ease;
        }

        .login-input::placeholder {
          color: #a1aab8;
        }

        .login-input:focus {
          border-color: #60a5fa;
          background: white;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.09);
        }

        .login-input-wrapper:focus-within .login-input-icon {
          color: #2563eb;
        }

        .password-toggle {
          position: absolute;
          right: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          transition: color 0.2s;
        }

        .password-toggle:hover {
          color: #2563eb;
        }

        .login-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          height: 53px;
          margin-top: 10px;
          border-radius: 13px;
          color: white;
          font-size: 14px;
          font-weight: 700;
          background: linear-gradient(
            110deg,
            #2563eb,
            #4f46e5,
            #7c3aed
          );
          background-size: 200% 200%;
          box-shadow: 0 10px 25px rgba(79, 70, 229, 0.22);
          transition: all 0.3s ease;
          animation: buttonGradient 6s ease infinite;
        }

        .login-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(79, 70, 229, 0.3);
        }

        .login-submit:active:not(:disabled) {
          transform: translateY(0);
        }

        .login-submit:disabled {
          cursor: not-allowed;
          opacity: 0.65;
        }

        @keyframes auroraOne {
          0% {
            transform: translate(-5%, -5%) rotate(0deg) scale(1);
          }
          50% {
            transform: translate(20%, 15%) rotate(20deg) scale(1.2);
          }
          100% {
            transform: translate(5%, 25%) rotate(-15deg) scale(1.05);
          }
        }

        @keyframes auroraTwo {
          0% {
            transform: translate(5%, 5%) rotate(0deg) scale(1.1);
          }
          50% {
            transform: translate(-20%, 15%) rotate(-20deg) scale(1.25);
          }
          100% {
            transform: translate(-10%, -10%) rotate(15deg) scale(1);
          }
        }

        @keyframes auroraThree {
          0% {
            transform: translate(0, 10%) scale(1);
          }
          50% {
            transform: translate(20%, -15%) scale(1.2);
          }
          100% {
            transform: translate(-10%, -5%) scale(1.05);
          }
        }

        @keyframes auroraFour {
          0% {
            transform: translate(10%, 0) scale(1);
          }
          50% {
            transform: translate(-15%, -15%) scale(1.25);
          }
          100% {
            transform: translate(5%, 10%) scale(1.1);
          }
        }

        @keyframes particleFloat {
          0% {
            transform: translate3d(0, 0, 0);
            opacity: 0;
          }
          20% {
            opacity: 0.8;
          }
          80% {
            opacity: 0.6;
          }
          100% {
            transform: translate3d(35px, -100px, 0);
            opacity: 0;
          }
        }

        @keyframes entrance {
          from {
            opacity: 0;
            transform: translateY(25px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes buttonGradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }

        .animate-shake {
          animation: shake 0.3s ease;
        }

        @media (max-width: 640px) {
          .aurora {
            width: 110%;
            height: 40%;
            filter: blur(65px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aurora,
          .particle,
          .aurora-entrance,
          .login-submit {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}
