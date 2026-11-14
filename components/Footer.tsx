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

      {/* Main Section Container: 1440px max width */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        
        {/* ========================================================================= */}
        {/* DESKTOP LAYOUT (lg:grid): Original Open, Expansive, Unboxed Modern Layout */}
        {/* MOBILE LAYOUT (hidden lg:flex): 3 Distinct Clean Modular Containers       */}
        {/* ========================================================================= */}

        {/* --- 1. DESKTOP VIEW (Visible on lg and above) --- */}
        <div className="hidden lg:grid grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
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

          {/* Core Web3 Solutions Column (Col 9-12) */}
          <div className="col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Core Web3 Solutions
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-gray-400">
              {servicesLinks.map((srv) => (
                <li key={srv}>
                  <a
                    href="#services"
                    className="hover:text-[#FF7900] transition-colors block py-0.5"
                  >
                    {srv}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-gray-300">
                <span className="w-2 h-2 rounded-full bg-[#FF7900]" />
                <span>Operating Globally Across Web3 Ecosystems</span>
              </div>
            </div>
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

          {/* MOBILE CONTAINER 3: Core Web3 Solutions */}
          <div className="rounded-2xl bg-[#0A0A0D]/95 border border-white/10 p-5 shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#FF7900] shadow-[0_0_8px_#FF7900]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Core Web3 Solutions
              </h4>
            </div>

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 mb-4 text-xs">
              {servicesLinks.map((srv) => (
                <a
                  key={srv}
                  href="#services"
                  className="p-2 rounded-lg bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 text-gray-300 hover:text-white transition-colors block"
                >
                  {srv}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-white/5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-[11px] text-gray-300 w-full justify-center">
                <span className="w-2 h-2 rounded-full bg-[#FF7900] shrink-0" />
                <span className="truncate">Operating Globally Across Web3 Ecosystems</span>
              </div>
            </div>
          </div>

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
