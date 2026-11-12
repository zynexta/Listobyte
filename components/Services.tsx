"use client";

import Image from "next/image";
import { 
  Megaphone, 
  ArrowLeftRight, 
  Code2, 
  Coins, 
  Layers3, 
  Rocket, 
  ArrowUpRight,
  ChevronDown
} from "lucide-react";

export default function Services() {
  const services = [
    {
      number: "01",
      title: "Crypto & Web3 Marketing",
      description:
        "Build visibility, attract the right audience and grow your blockchain project through strategic marketing, social media, KOL campaigns, community management and growth strategies.",
      icon: Megaphone,
      bgImage: "/images/services/service-crypto-marketing.webp",
      tags: ["KOL Outreach", "Community Scaling", "Social Strategy", "Growth Loops"],
    },
    {
      number: "02",
      title: "CEX & DEX Listing Support",
      description:
        "Navigate the exchange listing process with strategic guidance, exchange introductions, documentation preparation and listing coordination.",
      icon: ArrowLeftRight,
      bgImage: "/images/services/service-cex-dex-listing.webp",
      tags: ["Tier 1/2 Introductions", "Listing Docs", "DEX Launchpads", "Advisory"],
    },
    {
      number: "03",
      title: "Blockchain & Smart Contract Development",
      description:
        "Build blockchain-powered solutions, token contracts, decentralized applications and Web3 platforms with suitable development architecture.",
      icon: Code2,
      bgImage: "/images/services/service-blockchain-dev.webp",
      tags: ["Solidity / EVM", "Smart Contract Audits", "Custom dApps", "Security Architecture"],
    },
    {
      number: "04",
      title: "Market Making & Liquidity Solutions",
      description:
        "Explore liquidity strategies, market structure planning and market-making support for eligible digital asset projects.",
      icon: Coins,
      bgImage: "/images/services/service-market-making.webp",
      tags: ["Orderbook Depth", "Liquidity Architecture", "Spread Optimization", "Partner Matching"],
    },
    {
      number: "05",
      title: "Token Development & Consulting",
      description:
        "From token architecture and tokenomics planning to deployment strategy, support your project's technical and business foundations.",
      icon: Layers3,
      bgImage: "/images/services/service-token-dev.webp",
      tags: ["Tokenomics Modeling", "Vesting Contracts", "Utility Design", "Deployment Plans"],
    },
    {
      number: "06",
      title: "Web3 Branding & PR",
      description:
        "Establish a strong project identity through brand strategy, pitch decks, public relations, press releases and communications.",
      icon: Rocket,
      bgImage: "/images/services/service-web3-branding.webp",
      tags: ["Crypto Media PR", "Pitch Decks", "Visual Identity", "Executive Comms"],
    },
  ];

  const handleSelectService = (serviceTitle: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-service", { detail: serviceTitle })
      );
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="services" className="relative py-20 sm:py-24 lg:py-28 bg-[#000000] overflow-hidden select-none">
      
      {/* Background Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-[#FF8A00]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 lg:mb-20">
          
          {/* Badge: CORE CAPABILITIES with subtle dropdown chevron */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#FF8A00]/60 bg-[#FF8A00]/5 text-[#FF8A00] text-xs font-semibold tracking-wider uppercase mb-4 shadow-[0_0_15px_rgba(255,138,0,0.2)]">
            <span>CORE CAPABILITIES</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#FF8A00]" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white mb-4 leading-tight">
            End-to-End Web3 Services to{" "}
            <span className="text-[#FF8A00] block sm:inline drop-shadow-[0_0_35px_rgba(255,138,0,0.45)]">
              Build, Launch and Scale
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#9E9E9E] leading-relaxed max-w-2xl mx-auto font-normal">
            Tailored growth strategies and technical infrastructure designed specifically for blockchain protocols, token initiatives, and digital asset founders.
          </p>
        </div>

        {/* ================= 2. 6 SERVICE CARDS GRID (3x2) ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                className="group relative rounded-[22px] overflow-hidden bg-[#070707] border border-[#FF8A00]/40 hover:border-[#FF8A00] shadow-[0_0_18px_rgba(255,138,0,0.12)] hover:shadow-[0_0_35px_rgba(255,138,0,0.4)] transition-all duration-350 ease-out flex flex-col justify-between hover:-translate-y-2 p-6 sm:p-7 min-h-[380px]"
              >
                {/* Layer 1: Background 3D Artwork Image */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                  <Image
                    src={service.bgImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top opacity-70 group-hover:opacity-90 transition-all duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Layer 2: Black Gradient Overlays (70-85% opacity) for crystal-clear readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/80 to-transparent" />
                  <div className="absolute inset-0 bg-[#000000]/30" />
                </div>

                {/* Layer 3: Foreground Content */}
                <div className="relative z-10 flex flex-col justify-between h-full">
                  
                  {/* Top Bar: Icon in Orange Glass Container & Subtle Index Number */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-black/60 border border-[#FF8A00]/70 group-hover:border-[#FF8A00] flex items-center justify-center text-[#FF8A00] shadow-[0_0_15px_rgba(255,138,0,0.25)] group-hover:scale-105 group-hover:rotate-2 transition-all duration-300 backdrop-blur-md">
                        <Icon className="w-6 h-6 stroke-[2]" />
                      </div>
                      <span className="text-2xl sm:text-3xl font-extrabold text-white/20 group-hover:text-[#FF8A00]/40 transition-colors tracking-tight select-none">
                        {service.number}
                      </span>
                    </div>

                    {/* Service Title */}
                    <h3 className="text-lg sm:text-[19px] lg:text-[20px] font-bold text-white mb-2.5 leading-snug group-hover:text-white transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-[#A6A6A6] leading-relaxed mb-5 font-normal">
                      {service.description}
                    </p>

                    {/* Feature Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#CCCCCC] backdrop-blur-sm group-hover:border-[#FF8A00]/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action: Enquire for Service CTA */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                    <button
                      type="button"
                      onClick={() => handleSelectService(service.title)}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white group-hover:text-[#FF8A00] transition-colors cursor-pointer"
                    >
                      <span>Enquire for Service</span>
                      <ArrowUpRight className="w-4 h-4 text-[#FF8A00] transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </button>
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
