"use client";

import { useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  Calendar,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  Globe,
  Sparkles,
} from "lucide-react";

const FOCUS_TRACKS = [
  "Crypto & Web3 Marketing",
  "CEX & DEX Listing Support",
  "Blockchain & Smart Contracts",
  "Market Making & Liquidity",
  "Tokenomics & Advisory",
  "Web3 Branding & PR",
];

function XLogo({ className = "w-4 h-4" }: { className?: string }) {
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

export default function ContactSection() {
  const [selectedTrack, setSelectedTrack] = useState<string>(FOCUS_TRACKS[0]);

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-16 lg:py-20 bg-[#080808] border-t border-white/5 text-white overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[350px] bg-[#FF8A00]/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[300px] bg-[#FF7900]/5 blur-[130px] pointer-events-none rounded-full" />

      {/* Main Section Container: Exactly 1440px max width matching site layout */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
          
          {/* ==================================================== */}
          {/* LEFT COLUMN: Get in touch & Verified Presence Info   */}
          {/* ==================================================== */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Badge: GET IN TOUCH */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FF7900]/5 border border-[#FF7900]/40 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-5 shadow-[0_0_15px_rgba(255,121,0,0.15)]">
                GET IN TOUCH
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-bold tracking-tight text-white leading-[1.12] mb-4">
                Start Accelerating <br />
                Your <span className="text-[#FF8A00] drop-shadow-[0_0_25px_rgba(255,138,0,0.4)]">Project</span>
              </h2>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed mb-8 sm:mb-10 max-w-md">
                Contact the Listobyte team to discuss your project requirements, receive custom strategy recommendations, and explore strategic Web3 growth opportunities.
              </p>

              {/* Contact Info Items Stack */}
              <div className="space-y-6 sm:space-y-7">
                
                {/* 1. Dubai Presence */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0E0E12] border border-white/10 flex items-center justify-center text-[#FF8A00] shrink-0 mt-0.5 shadow-sm">
                    <MapPin className="w-5 h-5 text-[#FF8A00]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      Business Bay, Dubai, UAE
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed max-w-sm">
                      Strategic client coordination, exchange introductions, and Middle East Web3 market expansion.
                    </p>
                  </div>
                </div>

                {/* 2. Contact Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0E0E12] border border-white/10 flex items-center justify-center text-[#FF8A00] shrink-0 mt-0.5 shadow-sm">
                    <Mail className="w-5 h-5 text-[#FF8A00]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      Contact
                    </h3>
                    <a
                      href="mailto:contact@listobyte.com"
                      className="text-xs sm:text-[13px] text-gray-300 hover:text-[#FF8A00] transition-colors font-medium inline-block"
                    >
                      contact@listobyte.com
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ==================================================== */}
          {/* RIGHT COLUMN: Modern Direct Access & Advisory Hub    */}
          {/* ==================================================== */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] sm:rounded-[28px] bg-gradient-to-br from-[#231105]/95 via-[#130A05]/95 to-[#0A0705]/98 border border-[#FF7900]/30 p-5 sm:p-6 lg:p-6 shadow-[0_12px_50px_rgba(255,121,0,0.14)] relative overflow-hidden">
              {/* Warm orange ambient glows */}
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#FF8A00]/20 rounded-full blur-[95px] pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#FF7900]/12 rounded-full blur-[90px] pointer-events-none" />

              {/* Header + Live Online Status */}
              <div className="relative z-10 pb-3.5 sm:pb-4 border-b border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/30 text-[#FF8A00] text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7900] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF7900]" />
                    </span>
                    <span>Advisory Desk Online</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-gray-300 bg-[#0E0E12]/90 border border-white/10 px-2.5 py-1 rounded-xl">
                    <Clock className="w-3.5 h-3.5 text-[#FF8A00] shrink-0" />
                    <span className="whitespace-nowrap">Avg. Response: &lt; 2h</span>
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Direct Partner Access
                </h3>
              </div>

              {/* Interactive Focus Track Selector */}
              <div className="relative z-10 py-3.5 sm:py-4 border-b border-white/10">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF8A00]" />
                  <span>Select Your Focus Area</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {FOCUS_TRACKS.map((track) => {
                    const isActive = selectedTrack === track;
                    return (
                      <button
                        key={track}
                        type="button"
                        onClick={() => setSelectedTrack(track)}
                        className={`px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer border text-center flex items-center justify-center leading-snug ${
                          isActive
                            ? "bg-[#FF7900]/15 text-[#FF8A00] border-[#FF7900]/60 shadow-[0_0_15px_rgba(255,121,0,0.2)]"
                            : "bg-[#0E0E12]/90 text-gray-400 border-white/10 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {track}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2-Column Primary Action Cards (Calendly & Telegram) */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 py-4">
                
                {/* Card 1: Book Strategy Call (Calendly) */}
                <div className="rounded-2xl bg-gradient-to-b from-[#1A0D05]/90 to-[#0C0806]/95 border border-[#FF7900]/25 hover:border-[#FF7900]/60 p-4 flex flex-col justify-between transition-all duration-300 group/card hover:shadow-[0_0_25px_rgba(255,121,0,0.18)]">
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-[#FF7900]/10 border border-[#FF7900]/30 flex items-center justify-center text-[#FF8A00] mb-2.5 group-hover/card:scale-105 transition-transform">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <h4 className="text-[15px] font-bold text-white mb-1">
                      Schedule Strategy Call
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed mb-3.5">
                      Book a 1-on-1 discovery session for <span className="text-gray-200 font-medium">{selectedTrack}</span> roadmaps &amp; execution.
                    </p>
                  </div>

                  <a
                    href="https://calendly.com/rafi-listobyte"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-full py-2.5 px-4 rounded-xl bg-[#0E0E0E]/90 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_15px_rgba(255,121,0,0.25)] hover:shadow-[0_0_25px_rgba(255,121,0,0.45)] text-white text-xs sm:text-[13px] font-semibold transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] overflow-hidden group flex items-center justify-between"
                  >
                    <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />
                    <span className="relative z-10">Book on Calendly</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 relative z-10" />
                  </a>
                </div>

                {/* Card 2: Direct Telegram Desk */}
                <div className="rounded-2xl bg-gradient-to-b from-[#1A0D05]/90 to-[#0C0806]/95 border border-[#FF7900]/25 hover:border-[#FF7900]/60 p-4 flex flex-col justify-between transition-all duration-300 group/card hover:shadow-[0_0_25px_rgba(255,121,0,0.18)]">
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-[#FF7900]/10 border border-[#FF7900]/30 flex items-center justify-center text-[#FF8A00] mb-2.5 group-hover/card:scale-105 transition-transform">
                      <Send className="w-4 h-4 -rotate-12" />
                    </div>
                    <h4 className="text-[15px] font-bold text-white mb-1">
                      Instant Founder Telegram
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed mb-3.5">
                      Fast-track evaluation &amp; direct partner chat for <span className="text-gray-200 font-medium">{selectedTrack}</span> inquiries.
                    </p>
                  </div>

                  <a
                    href="https://t.me/Rafikc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-full py-2.5 px-4 rounded-xl bg-[#0E0E0E]/90 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_15px_rgba(255,121,0,0.25)] hover:shadow-[0_0_25px_rgba(255,121,0,0.45)] text-white text-xs sm:text-[13px] font-semibold transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] overflow-hidden group flex items-center justify-between"
                  >
                    <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />
                    <span className="relative z-10">Message @Rafikc</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 relative z-10" />
                  </a>
                </div>

              </div>

              {/* Bottom Bar: Official X / Twitter + Trust Highlights */}
              <div className="relative z-10 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href="https://x.com/listobyte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#0E0E12] hover:bg-[#141418] border border-white/10 hover:border-[#FF7900]/50 transition-all group self-start sm:self-auto"
                >
                  <XLogo className="w-4 h-4 text-white group-hover:text-[#FF8A00] transition-colors" />
                  <div className="text-left">
                    <div className="text-xs font-bold text-white">@listobyte</div>
                    <div className="text-[10px] text-gray-400">Official X / Twitter</div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7900] ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-gray-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF8A00]" />
                    NDA Protected
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#FF8A00]" />
                    Global Web3 Coverage
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
