"use client";

import * as React from "react";
import {
  ShieldCheck,
  FileCheck2,
  Lock,
  Sparkles,
  Clock,
  CheckCircle2,
  Users,
} from "lucide-react";

export function AuthBrandingPanel() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between w-1/2 p-10 xl:p-14 bg-linear-to-br from-blue-950 via-slate-900 to-indigo-950 text-white overflow-hidden select-none border-r border-border/10">
      {/* Decorative background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Header / Brand */}
      <div className="relative z-10 space-y-3">
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-medium text-blue-200">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          <span>Enterprise Electronic Signatures</span>
        </div>
        <h1 className="text-3xl xl:text-4xl font-bold tracking-tight text-white leading-tight">
          Secure, legally binding contracts executed in minutes.
        </h1>
        <p className="text-sm xl:text-base text-slate-300 max-w-md leading-relaxed">
          Manage corporate agreements, KYC verification, and automated audit logs with bank-grade encryption.
        </p>
      </div>

      {/* Live Interactive Mock Contract Card */}
      <div className="relative z-10 my-8 max-w-md w-full">
        <div className="relative rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Master Service Agreement</h4>
                <p className="text-xs text-slate-300">MSA-2026-0894 • v2.4</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <CheckCircle2 className="w-3 h-3" /> Signed
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                <Users className="w-3 h-3" /> Signers
              </span>
              <p className="font-semibold text-white">2 of 2 Verified</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                <Clock className="w-3 h-3" /> Turnaround
              </span>
              <p className="font-semibold text-emerald-400">14 min average</p>
            </div>
          </div>

          <div className="pt-1 flex items-center justify-between text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5 text-blue-300">
              <Lock className="w-3.5 h-3.5" />
              <span>SHA-256 Tamper Evident Hash</span>
            </div>
            <span className="text-slate-400 font-mono">0x4f92...e7b1</span>
          </div>
        </div>
      </div>

      {/* Trust Badges & Metrics Footer */}
      <div className="relative z-10 space-y-4 pt-4 border-t border-white/10">
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-0.5">
            <p className="text-lg xl:text-xl font-bold text-white">99.98%</p>
            <p className="text-[11px] text-slate-400 font-medium">Uptime SLA</p>
          </div>
          <div className="space-y-0.5">
            <p className="text-lg xl:text-xl font-bold text-white">100K+</p>
            <p className="text-[11px] text-slate-400 font-medium">Signed Monthly</p>
          </div>
          <div className="space-y-0.5">
            <p className="text-lg xl:text-xl font-bold text-white">256-bit</p>
            <p className="text-[11px] text-slate-400 font-medium">AES Encryption</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Fully compliant with eIDAS, ESIGN Act & GDPR specifications.</span>
        </div>
      </div>
    </div>
  );
}
