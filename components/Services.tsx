"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  Megaphone, 
  ArrowLeftRight, 
  Code2, 
  Coins, 
  Layers3, 
  Rocket, 
  ArrowUpRight,
  ChevronDown,
  Zap,
  Layers,
  ShieldCheck,
  Globe
} from "lucide-react";

export default function Services() {
  const services = [
    {
      number: "01",
      slug: "crypto-web3-marketing",
      href: "/services/crypto-web3-marketing",
      title: "Crypto & Web3 Marketing",
      description:
        "Build visibility, attract the right audience and grow your blockchain project through strategic marketing, social media, KOL campaigns, community management and growth strategies.",
      icon: Megaphone,
      image: "/images/services/service-crypto-marketing.webp",
    },
    {
      number: "02",
      slug: "cex-dex-listing-support",
      href: "/services/cex-dex-listing-support",
      title: "CEX & DEX Listing Support",
      description:
        "Navigate the exchange listing process with strategic guidance, exchange introductions, documentation preparation and listing coordination.",
      icon: ArrowLeftRight,
      image: "/images/services/service-cex-dex-listing.webp",
    },
    {
      number: "03",
      slug: "blockchain-smart-contract-development",
      href: "/services/blockchain-smart-contract-development",
      title: "Blockchain & Smart Contract Development",
      description:
        "Build blockchain-powered solutions, token contracts, decentralised applications and Web3 platforms with suitable development architecture.",
      icon: Code2,
      image: "/images/services/service-blockchain-dev.webp",
    },
    {
      number: "04",
      slug: "market-making-liquidity-solutions",
      href: "/services/market-making-liquidity-solutions",
      title: "Market Making & Liquidity Solutions",
      description:
        "Explore liquidity strategies, market structure planning and market-making support for eligible digital asset projects.",
      icon: Coins,
      image: "/images/services/service-market-making.webp",
    },
    {
      number: "05",
      slug: "token-development-consulting",
      href: "/services/token-development-consulting",
      title: "Token Development & Consulting",
      description:
        "From token architecture and tokenomics planning to deployment strategy, support your project's technical and business foundations.",
      icon: Layers3,
      image: "/images/services/service-token-dev.webp",
    },
    {
      number: "06",
      slug: "web3-branding-pr",
      href: "/services/web3-branding-pr",
      title: "Web3 Branding & PR",
      description:
        "Establish a strong project identity through brand strategy, pitch decks, public relations, press releases and communications.",
      icon: Rocket,
      image: "/images/services/service-web3-branding.webp",
    },
  ];

  const capabilities = [
    {
      icon: Zap,
      title: "End-to-End Execution",
      subtitle: "Strategy to launch & scale",
    },
    {
      icon: Layers,
      title: "Web3 Native Expertise",
      subtitle: "DeFi, RWA, ZK, Layer-2",
    },
    {
      icon: ShieldCheck,
      title: "Growth Focused",
      subtitle: "Users, liquidity & adoption",
    },
    {
      icon: Globe,
      title: "Global Network",
      subtitle: "Exchanges, investors & partners",
    },
  ];

  return (
    <section id="services" className="relative py-14 sm:py-18 lg:py-24 bg-[#000000] overflow-hidden select-none">
      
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

        {/* ================= 2. DESKTOP & TABLET: COMPACT 3-COLUMN GRID ================= */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.number}
                href={service.href}
                className="group relative rounded-2xl overflow-hidden bg-[#0A0A0E]/90 hover:bg-[#111116] border border-[#FF8A00]/25 hover:border-[#FF8A00] shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(255,138,0,0.25)] transition-all duration-300 hover:-translate-y-1 backdrop-blur-md p-5 sm:p-5.5 min-h-[220px] sm:min-h-[235px] flex flex-col justify-between"
              >
                {/* Top Row: Icon on Left & Service Number on Right */}
                <div className="flex items-center justify-between z-10">
                  <div className="w-9 h-9 rounded-xl border border-[#FF8A00]/50 bg-[#FF8A00]/10 flex items-center justify-center text-[#FF8A00] shadow-[0_0_12px_rgba(255,138,0,0.2)] group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2]" />
                  </div>
                  <span className="text-sm font-bold font-mono text-gray-500 group-hover:text-[#FF8A00]/70 transition-colors">
                    {service.number}
                  </span>
                </div>

                {/* Content Block (Displays the exact requested text clearly) */}
                <div className="z-10 max-w-[65%] sm:max-w-[67%] my-auto pr-1">
                  <h3 className="text-sm sm:text-[15px] lg:text-[16px] font-bold text-white mb-2 leading-snug group-hover:text-[#FF8A00] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed line-clamp-3 sm:line-clamp-4">
                    {service.description}
                  </p>
                </div>

                {/* Bottom CTA: Link to Dedicated SEO Page */}
                <div className="z-10 pt-2.5 border-t border-white/5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A00] group-hover:text-[#FFA333] transition-colors">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#FF8A00] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* 3D Illustration on Right Side */}
                <div className="absolute right-0 bottom-0 w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 pointer-events-none select-none z-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1200px) 33vw, 25vw"
                    className="object-contain object-right-bottom mix-blend-screen opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 drop-shadow-[0_8px_20px_rgba(255,138,0,0.25)]"
                  />
                </div>

                {/* Ambient Orange Glow behind 3D art on hover */}
                <div className="absolute right-2 bottom-2 w-24 h-24 bg-[#FF8A00]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#FF8A00]/25 transition-all duration-300" />
              </Link>
            );
          })}
        </div>

        {/* ================= 3. MOBILE: DEDICATED COMPACT HORIZONTAL CARDS ================= */}
        <div className="flex md:hidden flex-col gap-2.5 xs:gap-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.number}
                href={service.href}
                className="group relative min-h-[96px] rounded-2xl bg-[#0A0A0E]/90 active:bg-[#13131A] border border-[#FF8A00]/30 hover:border-[#FF8A00] p-3 xs:p-3.5 flex items-center justify-between transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.5)] overflow-hidden"
              >
                {/* Left: Small Orange Outlined Icon */}
                <div className="w-9 h-9 xs:w-10 xs:h-10 rounded-xl bg-[#FF8A00]/10 border border-[#FF8A00]/40 flex items-center justify-center text-[#FF8A00] shrink-0">
                  <Icon className="w-4 h-4 xs:w-5 xs:h-5 stroke-[2]" />
                </div>

                {/* Center: Service Title & Description */}
                <div className="flex-1 min-w-0 px-3 xs:px-3.5 flex flex-col justify-center text-left">
                  <h3 className="text-xs xs:text-[13px] font-bold text-white leading-tight mb-1 truncate group-hover:text-[#FF8A00] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[11px] text-[#8E8E93] leading-snug line-clamp-2 font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Right: Small Relevant 3D Illustration & Arrow */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="relative w-11 h-11 xs:w-12 xs:h-12 pointer-events-none">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="50px"
                      className="object-contain object-center mix-blend-screen drop-shadow-[0_4px_12px_rgba(255,138,0,0.3)]"
                    />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#FF8A00] stroke-[2.5] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* ================= 4. BOTTOM CAPABILITIES STRIP ================= */}
        <div className="mt-10 sm:mt-14 lg:mt-16 pt-8 sm:pt-10 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {capabilities.map((cap, idx) => {
            const CapIcon = cap.icon;
            return (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#FF8A00]/10 border border-[#FF8A00]/30 flex items-center justify-center text-[#FF8A00] shrink-0">
                  <CapIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                    {cap.title}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#8E8E93] leading-tight truncate">
                    {cap.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
