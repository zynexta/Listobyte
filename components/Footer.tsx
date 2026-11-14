"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin, Layers } from "lucide-react";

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

  const servicesLinks = [
    "Crypto & Web3 Marketing",
    "CEX & DEX Listing Support",
    "Blockchain & Smart Contracts",
    "Market Making & Liquidity",
    "Token Development & Advisory",
    "Web3 Branding & PR",
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] text-white border-t border-white/10 pt-12 sm:pt-16 pb-10 sm:pb-12 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-[#FF7900]/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[180px] bg-[#FF8A00]/5 blur-[130px] pointer-events-none rounded-full" />

      {/* Main Section Container: 1440px max width matching site layout */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        
        {/* 3 Premium Structured Modular Containers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          
          {/* ==================================================== */}
          {/* CONTAINER 1: Brand & Verified International Presence */}
          {/* ==================================================== */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-[#0A0A0D]/90 border border-white/10 p-5 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.4)] flex flex-col justify-between">
            <div>
              {/* Brand Logo */}
              <Link href="/" className="inline-block mb-4">
                <div className="relative h-10 sm:h-11 w-44 sm:w-48">
                  <Image
                    src="/brand/Logo white.PNG"
                    alt="LISTOBYTE – AI Powered Web3 Growth Agency"
                    fill
                    className="object-contain object-left"
                    priority
                  />
                </div>
              </Link>

              {/* Tagline / Mission */}
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6 max-w-md">
                Helping blockchain startups and Web3 businesses build, launch and scale through technology, marketing and strategic growth.
              </p>
            </div>

            {/* Verified Locations Badges */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#FF7900]/25 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#FF7900]/10 border border-[#FF7900]/25 flex items-center justify-center text-[#FF7900] shrink-0">
                  <MapPin className="w-4 h-4 text-[#FF7900]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">Dubai, UAE</span>
                  <span className="text-[11px] text-gray-400 block">Business Presence & Strategic Hub</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#FF7900]/25 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#FF7900]/10 border border-[#FF7900]/25 flex items-center justify-center text-[#FF7900] shrink-0">
                  <Layers className="w-4 h-4 text-[#FF7900]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block">India Presence</span>
                  <span className="text-[11px] text-gray-400 block">Blockchain & Smart Contract Hub</span>
                </div>
              </div>
            </div>
          </div>

          {/* ==================================================== */}
          {/* CONTAINER 2: Quick Navigation Links                  */}
          {/* ==================================================== */}
          <div className="lg:col-span-3 rounded-2xl sm:rounded-3xl bg-[#0A0A0D]/90 border border-white/10 p-5 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.4)] flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#FF7900] shadow-[0_0_8px_#FF7900]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  Navigation
                </h4>
              </div>

              {/* Links List: 2-col on small mobile, clean stacked list otherwise */}
              <ul className="grid grid-cols-2 sm:grid-cols-1 gap-1.5 sm:gap-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group flex items-center justify-between p-2 rounded-xl hover:bg-white/[0.04] text-xs sm:text-sm text-gray-300 hover:text-white transition-all"
                    >
                      <span className="font-medium">{link.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#FF7900] transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Consultation Direct Prompt */}
            <div className="pt-4 mt-2 border-t border-white/5">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7900] hover:text-[#FFA033] transition-colors"
              >
                <span>Book Advisory Call</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* ==================================================== */}
          {/* CONTAINER 3: Core Web3 Solutions                     */}
          {/* ==================================================== */}
          <div className="lg:col-span-4 rounded-2xl sm:rounded-3xl bg-[#0A0A0D]/90 border border-white/10 p-5 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.4)] flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#FF7900] shadow-[0_0_8px_#FF7900]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  Core Web3 Solutions
                </h4>
              </div>

              {/* Services Grid (2 Columns) */}
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 mb-5">
                {servicesLinks.map((srv) => (
                  <a
                    key={srv}
                    href="#services"
                    className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-[#FF7900]/30 text-xs text-gray-300 hover:text-white transition-all block font-medium"
                  >
                    {srv}
                  </a>
                ))}
              </div>
            </div>

            {/* Live Operating Status Pill */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-[11px] font-medium text-gray-200 w-full justify-center sm:justify-start">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7900] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF7900]"></span>
                </span>
                <span className="truncate">Operating Globally Across Web3 Ecosystems</span>
              </div>
            </div>
          </div>

        </div>

        {/* ==================================================== */}
        {/* BOTTOM BAR: Copyright & Legal                        */}
        {/* ==================================================== */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-5 rounded-2xl bg-[#0A0A0D]/70 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} LISTOBYTE. All rights reserved. AI Powered Web3 Growth Agency.
          </div>

          <div className="flex items-center gap-5 sm:gap-6">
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
              className="p-2 rounded-xl bg-white/5 hover:bg-[#FF7900]/20 border border-white/10 hover:border-[#FF7900]/40 text-gray-300 hover:text-[#FF7900] transition-colors cursor-pointer"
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
