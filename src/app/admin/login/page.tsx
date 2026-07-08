"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { LogoMark } from "@/components/logo";

export default function AdminLoginPage() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("Login successful. Redirecting…");
        window.location.href = "/admin";
      } else {
        setStatus("Invalid credentials. Please try again.");
      }
    } catch {
      setStatus("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="grid min-h-screen place-items-center bg-gradient-to-br from-[#081e16] to-[#0f3d2e] px-4 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 shadow-xl backdrop-blur">
            <LogoMark peakColor="white" size={44} />
          </span>
          <div>
            <p className="font-display text-2xl font-bold text-white">Admin Panel</p>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">Make Your Tour Pvt Ltd</p>
          </div>
        </div>

        <form
          onSubmit={login}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/8 backdrop-blur-2xl"
        >
          <div className="border-b border-white/10 p-6">
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">Secure Login</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white">Sign in to continue</h1>
          </div>

          <div className="space-y-4 p-6">
            <label className="grid gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Admin Email</span>
              <div className="relative">
                <Icon name="ticket" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="username"
                  placeholder="admin@makeyourtour.pk"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#c9a45c] focus:ring-2 focus:ring-[#c9a45c]/20"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Password</span>
              <div className="relative">
                <Icon name="shield" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#c9a45c] focus:ring-2 focus:ring-[#c9a45c]/20"
                />
              </div>
            </label>

            {status && (
              <p className={`rounded-xl px-4 py-3 text-sm font-semibold ${status.includes("success") ? "bg-green-500/15 text-green-300" : "bg-red-500/15 text-red-300"}`} role="alert">
                {status}
              </p>
            )}

            <button
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c9a45c] py-3.5 text-sm font-extrabold text-[#17211d] transition hover:bg-[#d8b86a] disabled:opacity-60"
            >
              {loading
                ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-[#17211d]/30 border-t-[#17211d]" /> Verifying…</>
                : <><Icon name="shield" className="h-4 w-4" /> Sign In Securely</>
              }
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-xs text-white/35">
          Protected by HMAC-signed session tokens. Session expires after 8 hours.
        </p>
      </div>
    </section>
  );
}
