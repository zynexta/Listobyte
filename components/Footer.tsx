"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin, Layers, Send, Calendar } from "lucide-react";

function XLogo({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className} fill-current`}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ListobyteAnimatedEmblem({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative rounded-2xl bg-gradient-to-br from-[#160B04]/90 via-[#0A0A0D]/95 to-[#08080A] border border-[#FF7900]/25 overflow-hidden flex flex-col items-center justify-center text-center shadow-[0_0_35px_rgba(255,121,0,0.08)] ${
        compact ? "p-5" : "p-6"
      }`}
    >
      {/* Subtle radial glow behind orbital emblem */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,121,0,0.16),transparent_68%)] pointer-events-none" />

      {/* Animated Orbital Emblem */}
      <div className="relative w-24 h-24 flex items-center justify-center mb-3.5 gpu-accelerated">
        {/* Outer rotating dashed orbit */}
        <div
          className="absolute inset-0 rounded-full border border-dashed border-[#FF7900]/35 animate-[spin_20s_linear_infinite]"
          style={{ willChange: "transform" }}
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]" />
        </div>

        {/* Inner counter-rotating arc ring */}
        <div
          className="absolute inset-2.5 rounded-full border border-transparent border-t-[#FF7900]/80 border-r-[#FFA834]/40 animate-[spin_10s_linear_infinite_reverse]"
          style={{ willChange: "transform" }}
        />

        {/* Pulsing core glow */}
        <div className="absolute inset-5 rounded-full bg-[#FF7900]/15 blur-md animate-pulse pointer-events-none" />

        {/* Center Listobyte Brand Icon */}
        <div className="relative w-12 h-12 rounded-2xl bg-[#0B0B0F] border border-[#FF7900]/50 shadow-[0_0_24px_rgba(255,121,0,0.35)] flex items-center justify-center p-2.5 z-10">
          <div className="relative w-full h-full">
            <Image
              src="/brand/icon.PNG"
              alt="Listobyte Core Emblem"
              fill
              sizes="48px"
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* Brand Wordmark & Tagline */}
      <div className="relative z-10 space-y-1 mb-4">
        <div className="text-xs font-extrabold tracking-[0.22em] uppercase text-white">
          LISTOBYTE
        </div>
        <div className="text-[11px] text-gray-400 font-medium">
          AI-Powered Web3 Growth Engine
        </div>
      </div>

      {/* Quick Connect Pills */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 w-full">
        <a
          href="https://x.com/listobyte"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E0E13] hover:bg-[#16161D] border border-white/10 hover:border-[#FF7900]/50 text-[11px] font-semibold text-gray-300 hover:text-white transition-all group"
        >
          <XLogo className="w-3 h-3 text-white group-hover:text-[#FF8A00] transition-colors" />
          <span>Twitter</span>
        </a>

        <a
          href="https://t.me/Rafikc"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E0E13] hover:bg-[#16161D] border border-white/10 hover:border-[#FF7900]/50 text-[11px] font-semibold text-gray-300 hover:text-white transition-all group"
        >
          <Send className="w-3 h-3 text-[#FF8A00] -rotate-12" />
          <span>Telegram</span>
        </a>

        <a
          href="https://calendly.com/rafi-listobyte"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E0E13] hover:bg-[#16161D] border border-white/10 hover:border-[#FF7900]/50 text-[11px] font-semibold text-gray-300 hover:text-white transition-all group"
        >
          <Calendar className="w-3 h-3 text-[#FF8A00]" />
          <span>Book Call</span>
        </a>
      </div>
    </div>
  );
}

export default function Footer() {
  const quickLinks = [
    { name: "About Listobyte", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Case Studies", href: "#portfolio" },
    { name: "Insights & Resources", href: "#insights" },
    { name: "Contact Us", href: "#contact" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms & Conditions", href: "#" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] text-white border-t border-white/10 pt-12 sm:pt-16 pb-10 sm:pb-12 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-[#FF7900]/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[180px] bg-[#FF8A00]/5 blur-[130px] pointer-events-none rounded-full" />

      {/* Main Section Container: 1440px max width */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        
        {/* ========================================================================= */}
        {/* DESKTOP LAYOUT (lg:grid): Open Modern Layout + Animated Brand Core        */}
        {/* MOBILE LAYOUT (hidden lg:flex): 3 Distinct Clean Modular Containers       */}
        {/* ========================================================================= */}

        {/* --- 1. DESKTOP VIEW (Visible on lg and above) --- */}
        <div className="hidden lg:grid grid-cols-12 gap-12 pb-16 border-b border-white/10 items-center">
          
          {/* Brand Column (Col 1-5) */}
          <div className="col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <div className="relative h-11 w-48">
                <Image
                  src="/brand/Logo white.PNG"
                  alt="LISTOBYTE – AI Powered Web3 Growth Agency"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              Helping blockchain startups and Web3 businesses build, launch and scale through technology, marketing and strategic growth.
            </p>

            {/* International Office Locations */}
            <div className="pt-2 space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <MapPin className="w-4 h-4 text-[#FF7900] shrink-0" />
                <span>Dubai, UAE Business Presence</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <MapPin className="w-4 h-4 text-[#FF7900] shrink-0" />
                <span>India Business Presence</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column (Col 6-8) */}
          <div className="col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#FF7900] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Animated Brand Core Showcase (Col 9-12) */}
          <div className="col-span-4">
            <ListobyteAnimatedEmblem />
          </div>

        </div>

        {/* --- 2. MOBILE VIEW (Visible on mobile/tablet below lg): 3 Clean Containers --- */}
        <div className="flex lg:hidden flex-col gap-4 sm:gap-5 pb-6">
          
          {/* MOBILE CONTAINER 1: Brand & Presence */}
          <div className="rounded-2xl bg-[#0A0A0D]/95 border border-white/10 p-5 shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
            <Link href="/" className="inline-block mb-3">
              <div className="relative h-9 w-40">
                <Image
                  src="/brand/Logo white.PNG"
                  alt="LISTOBYTE – AI Powered Web3 Growth Agency"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              Helping blockchain startups and Web3 businesses build, launch and scale through technology, marketing and strategic growth.
            </p>

            <div className="space-y-2 pt-1 border-t border-white/5">
              <div className="flex items-center gap-2.5 text-xs text-gray-300 pt-2">
                <div className="w-6 h-6 rounded-md bg-[#FF7900]/10 border border-[#FF7900]/25 flex items-center justify-center text-[#FF7900] shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>Dubai, UAE Business Presence</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-gray-300">
                <div className="w-6 h-6 rounded-md bg-[#FF7900]/10 border border-[#FF7900]/25 flex items-center justify-center text-[#FF7900] shrink-0">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <span>India Business Presence</span>
              </div>
            </div>
          </div>

          {/* MOBILE CONTAINER 2: Navigation Links */}
          <div className="rounded-2xl bg-[#0A0A0D]/95 border border-white/10 p-5 shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#FF7900] shadow-[0_0_8px_#FF7900]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Navigation
              </h4>
            </div>

            <ul className="grid grid-cols-2 gap-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 text-gray-300 hover:text-white transition-colors"
                  >
                    <span className="truncate">{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#FF7900] shrink-0 ml-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* MOBILE CONTAINER 3: Animated Listobyte Brand Core */}
          <ListobyteAnimatedEmblem compact />

        </div>

        {/* ==================================================== */}
        {/* BOTTOM BAR: Copyright & Legal                        */}
        {/* ==================================================== */}
        <div className="pt-6 lg:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} LISTOBYTE. All rights reserved. AI Powered Web3 Growth Agency.
          </div>

          <div className="flex items-center gap-6">
            {legalLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="hover:text-[#FF7900] transition-colors"
              >
                {item.name}
              </a>
            ))}
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
