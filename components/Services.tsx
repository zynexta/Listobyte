"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  Megaphone, 
  ArrowLeftRight, 
  Code2, 
  Coins, 
  Layers3, 
  Rocket, 
  ChevronDown,
  X,
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";

export default function Services() {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null);

  // Lock body scroll when modal is open and handle ESC key
  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setSelectedService(null);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [selectedService]);

  const services = [
    {
      number: "01",
      title: "Crypto & Web3 Marketing",
      description:
        "Build visibility, attract the right audience and grow your blockchain project through strategic marketing, social media, KOL campaigns, community management and growth strategies.",
      icon: Megaphone,
      bgImage: "/images/services/bg-marketing.webp",
      tags: ["KOL Outreach", "Community Scaling", "Social Strategy", "Growth Loops"],
      deliverables: [
        "Tier-1 Key Opinion Leader (KOL) campaigns across X, TG & YouTube",
        "Viral social media, thread & narrative positioning engineering",
        "24/7 Discord & Telegram community scalability and moderation",
        "Crypto-native paid performance user acquisition & PR campaigns"
      ]
    },
    {
      number: "02",
      title: "CEX & DEX Listing Support",
      description:
        "Navigate the exchange listing process with strategic guidance, exchange introductions, documentation preparation and listing coordination.",
      icon: ArrowLeftRight,
      bgImage: "/images/services/bg-listing.webp",
      tags: ["Tier-1 Introductions", "Listing Docs", "DEX Launchpads", "Advisory"],
      deliverables: [
        "Direct introductions to Binance, Bybit, OKX, KuCoin & Gate.io",
        "Institutional legal opinion & compliance documentation prep",
        "Uniswap, Raydium & PancakeSwap liquidity bootstrapping pools",
        "Listing day execution, co-marketing & launchpad promotion"
      ]
    },
    {
      number: "03",
      title: "Blockchain & Smart Contract Development",
      description:
        "Build blockchain-powered solutions, token contracts, decentralised applications and Web3 platforms with suitable development architecture.",
      icon: Code2,
      bgImage: "/images/services/bg-development.webp",
      tags: ["Solidity / EVM", "Contract Audits", "Custom dApps", "Rust / Solana"],
      deliverables: [
        "Custom ERC-20, ERC-721A, ERC-4337 & Solana SPL development",
        "High-performance Next.js dApp frontends with wallet integration",
        "Institutional staking, yield vaults & cliff vesting contracts",
        "Formal verification, security auditing & gas optimization"
      ]
    },
    {
      number: "04",
      title: "Market Making & Liquidity Solutions",
      description:
        "Explore liquidity strategies, market structure planning and market-making support for eligible digital asset projects.",
      icon: Coins,
      bgImage: "/images/services/bg-liquidity.webp",
      tags: ["Orderbook Depth", "Liquidity Arch", "Spread Opt", "CEX/DEX Support"],
      deliverables: [
        "Algorithmic CEX & DEX market-making integration",
        "Tight bid-ask spread optimization to protect retail traders",
        "Real-time institutional on-chain inflow & outflow analytics",
        "Access to verified Tier-1 crypto liquidity providers"
      ]
    },
    {
      number: "05",
      title: "Token Development & Consulting",
      description:
        "From token architecture and tokenomics planning to deployment strategy, support your project's technical and business foundations.",
      icon: Layers3,
      bgImage: "/images/services/bg-token.webp",
      tags: ["Tokenomics", "Vesting Contracts", "Utility Design", "Incentive Loops"],
      deliverables: [
        "Mathematical tokenomics modeling & inflation/deflation balance",
        "Institutional cliff & vesting timelines structured against selloffs",
        "Utility architecture, staking sinks & value accrual mechanisms",
        "Investor-grade tokenomics whitepapers & pitch decks"
      ]
    },
    {
      number: "06",
      title: "Web3 Branding & PR",
      description:
        "Establish a strong project identity through brand strategy, pitch decks, public relations, press releases and communications.",
      icon: Rocket,
      bgImage: "/images/services/bg-branding.webp",
      tags: ["Crypto Media PR", "Pitch Decks", "Visual Identity", "Executive Comms"],
      deliverables: [
        "Guaranteed CoinTelegraph, CoinDesk, Decrypt & Blockworks PR",
        "Futuristic cyber-aesthetic 3D brand identity & design systems",
        "Investor pitch decks tailored for Tier-1 crypto VCs",
        "Executive ghostwriting, X thought-leadership & keynote assets"
      ]
    },
  ];

  return (
    <section id="services" className="relative py-14 sm:py-18 lg:py-24 bg-[#0A0A0A] border-t border-white/5 overflow-hidden select-none">
      
      {/* Background Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-[#FF8A00]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          
          {/* Badge: CORE CAPABILITIES with subtle dropdown chevron */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[#FF8A00]/60 bg-[#FF8A00]/5 text-[#FF8A00] text-[11px] sm:text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4 shadow-[0_0_15px_rgba(255,138,0,0.2)]">
            <span>CORE CAPABILITIES</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#FF8A00]" />
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold tracking-tight text-white mb-3 sm:mb-3.5 leading-tight">
            End-to-End Web3 Services to{" "}
            <span className="text-[#FF8A00] block sm:inline drop-shadow-[0_0_35px_rgba(255,138,0,0.45)]">
              Build, Launch and Scale
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm lg:text-[15px] text-[#9E9E9E] leading-relaxed max-w-2xl mx-auto font-normal px-2">
            Tailored growth strategies and technical infrastructure designed specifically for blockchain protocols, token initiatives, and digital asset founders.
          </p>
        </div>

        {/* ================= 2. DESKTOP & TABLET: COMPACT 3-COLUMN GRID WITH CLEAR BACKGROUND IMAGES ================= */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                onClick={() => setSelectedService(service)}
                className="group relative rounded-2xl overflow-hidden bg-[#07070A] hover:bg-[#0D0D12] border border-[#FF8A00]/25 hover:border-[#FF8A00] shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(255,138,0,0.3)] transition-all duration-300 hover:-translate-y-1.5 p-5 sm:p-6 min-h-[210px] sm:min-h-[220px] flex flex-col justify-between cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedService(service);
                  }
                }}
              >
                {/* Layer 1: Cinematic Full Background Image - Clear and Visible */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
                  <Image
                    src={service.bgImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center opacity-70 group-hover:opacity-85 group-hover:scale-108 transition-all duration-500 ease-out"
                  />
                  {/* Layer 2: Balanced gradient overlays for both artwork clarity & crystal-clear text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07070A] via-[#07070A]/55 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#07070A]/90 via-[#07070A]/45 to-transparent" />
                </div>

                {/* Top Row: Icon on Left & Service Number on Right */}
                <div className="flex items-center justify-between z-10 relative">
                  <div className="w-10 h-10 rounded-xl border border-[#FF8A00]/50 bg-[#FF8A00]/20 flex items-center justify-center text-[#FF8A00] shadow-[0_0_15px_rgba(255,138,0,0.25)] group-hover:scale-105 transition-transform duration-300 backdrop-blur-md">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <span className="text-sm font-bold font-mono text-gray-300 group-hover:text-[#FF8A00] transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {service.number}
                  </span>
                </div>

                {/* Content Block: Exact requested description with drop shadow for clarity */}
                <div className="z-10 relative mt-4">
                  <h3 className="text-base sm:text-[17px] font-bold text-white mb-2 leading-snug group-hover:text-[#FF8A00] transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-200 leading-relaxed font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= 3. MOBILE: DEDICATED COMPACT HORIZONTAL CARDS WITH CLEAR BACKGROUND IMAGES ================= */}
        <div className="flex md:hidden flex-col gap-2.5 xs:gap-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                onClick={() => setSelectedService(service)}
                className="group relative min-h-[92px] rounded-2xl bg-[#07070A] active:bg-[#121218] border border-[#FF8A00]/30 hover:border-[#FF8A00] active:border-[#FF8A00] p-3.5 flex items-center gap-3 transition-all duration-200 active:scale-[0.98] shadow-[0_4px_16px_rgba(0,0,0,0.5)] overflow-hidden cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedService(service);
                  }
                }}
              >
                {/* Background Image Layer for Mobile Card - Clear & Vibrant */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
                  <Image
                    src={service.bgImage}
                    alt={service.title}
                    fill
                    sizes="100vw"
                    className="object-cover object-center opacity-65 group-hover:opacity-80 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#07070A] via-[#07070A]/70 to-[#07070A]/30" />
                </div>

                {/* Left: Small Orange Outlined Icon */}
                <div className="relative z-10 w-9 h-9 xs:w-10 xs:h-10 rounded-xl bg-[#FF8A00]/20 border border-[#FF8A00]/50 flex items-center justify-center text-[#FF8A00] shrink-0 backdrop-blur-md shadow-[0_0_12px_rgba(255,138,0,0.2)]">
                  <Icon className="w-4 h-4 xs:w-5 xs:h-5 stroke-[2]" />
                </div>

                {/* Center: Service Title, Number & Description */}
                <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-center text-left">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-xs xs:text-[13px] font-bold text-white leading-tight truncate group-hover:text-[#FF8A00] transition-colors drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                      {service.title}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-[#FF8A00]/80 shrink-0">
                      {service.number}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-200 leading-snug line-clamp-2 font-normal drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* ================= 4. PREMIUM COMPACT SERVICE DETAILS MODAL (MOBILE & TABLET FOCUSED) ================= */}
      {selectedService && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-sm sm:max-w-md max-h-[88vh] rounded-3xl bg-[#0D0D12] border border-[#FF8A00]/40 shadow-[0_0_50px_rgba(255,138,0,0.25)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 1. Modal Top Banner with 3D Background Image */}
            <div className="relative h-32 sm:h-36 w-full overflow-hidden shrink-0">
              <Image
                src={selectedService.bgImage}
                alt={selectedService.title}
                fill
                sizes="(max-width: 640px) 100vw, 450px"
                className="object-cover object-center opacity-85"
              />
              {/* Dark subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-[#0D0D12]/60 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D12]/80 via-transparent to-[#0D0D12]/80" />

              {/* Top Controls: Service Badge & Close Button */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                <span className="px-2.5 py-1 rounded-full bg-black/70 border border-[#FF8A00]/60 text-[#FF8A00] font-mono text-[11px] font-bold tracking-wider backdrop-blur-md">
                  SERVICE {selectedService.number}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="w-8 h-8 rounded-full bg-black/70 border border-white/20 text-gray-300 hover:text-white hover:border-[#FF8A00] flex items-center justify-center transition-colors backdrop-blur-md"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Overlapping Icon Badge */}
              <div className="absolute -bottom-2 left-4 sm:left-5 w-11 h-11 rounded-2xl bg-[#FF8A00]/25 border border-[#FF8A00]/60 flex items-center justify-center text-[#FF8A00] shadow-[0_0_20px_rgba(255,138,0,0.4)] backdrop-blur-md z-10">
                <selectedService.icon className="w-5 h-5 stroke-[2]" />
              </div>
            </div>

            {/* 2. Scrollable Modal Content */}
            <div className="p-4 sm:p-5 pt-3.5 overflow-y-auto space-y-3.5">
              {/* Title */}
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-tight drop-shadow-sm">
                  {selectedService.title}
                </h3>
              </div>

              {/* Full Unclipped Description */}
              <p className="text-xs sm:text-[13px] text-gray-300 leading-relaxed font-normal">
                {selectedService.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {selectedService.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] xs:text-[11px] font-semibold text-[#FF8A00] bg-[#FF8A00]/10 border border-[#FF8A00]/30 px-2 py-0.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Key Scope & Deliverables */}
              <div className="pt-2.5 border-t border-white/10">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Key Scope & Deliverables
                </div>
                <ul className="space-y-1.5">
                  {selectedService.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[11px] sm:text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF8A00] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3. Modal Footer Actions */}
            <div className="p-3 sm:p-4 border-t border-white/10 bg-[#09090C] flex items-center gap-2.5 shrink-0">
              <a
                href="https://t.me/Rafikc"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSelectedService(null)}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FFA333] text-black font-bold text-xs sm:text-sm text-center shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
              >
                <span>Enquire for Service</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-3.5 py-2.5 rounded-xl border border-white/15 bg-white/5 text-gray-300 hover:text-white font-medium text-xs sm:text-sm active:scale-[0.98] transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
