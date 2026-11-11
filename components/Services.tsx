"use client";

import { 
  Megaphone, 
  ArrowLeftRight, 
  Code2, 
  Coins, 
  Layers, 
  Sparkles, 
  ArrowUpRight 
} from "lucide-react";

export default function Services() {
  const services = [
    {
      number: "01",
      title: "Crypto & Web3 Marketing",
      description:
        "Build visibility, attract the right audience and grow your blockchain project through strategic marketing, social media, KOL campaigns, community management and growth strategies.",
      icon: Megaphone,
      tags: ["KOL Outreach", "Community Scaling", "Social Strategy", "Growth Loops"],
    },
    {
      number: "02",
      title: "CEX & DEX Listing Support",
      description:
        "Navigate the exchange listing process with strategic guidance, exchange introductions, documentation preparation and listing coordination.",
      icon: ArrowLeftRight,
      tags: ["Tier 1/2 Introductions", "Listing Docs", "DEX Launchpools", "Advisory"],
    },
    {
      number: "03",
      title: "Blockchain & Smart Contract Development",
      description:
        "Build blockchain-powered solutions, token contracts, decentralised applications and Web3 platforms with suitable development architecture.",
      icon: Code2,
      tags: ["Solidity / EVM", "Smart Contract Audits", "Custom dApps", "Security Architecture"],
    },
    {
      number: "04",
      title: "Market Making & Liquidity Solutions",
      description:
        "Explore liquidity strategies, market structure planning and market-making support for eligible digital asset projects.",
      icon: Coins,
      tags: ["Orderbook Depth", "Liquidity Architecture", "Spread Optimization", "Partner Matching"],
    },
    {
      number: "05",
      title: "Token Development & Consulting",
      description:
        "From token architecture and tokenomics planning to deployment strategy, support your project's technical and business foundations.",
      icon: Layers,
      tags: ["Tokenomics Modeling", "Vesting Contracts", "Utility Design", "Deployment Plans"],
    },
    {
      number: "06",
      title: "Web3 Branding & PR",
      description:
        "Establish a strong project identity through brand strategy, pitch decks, public relations, press releases and communications.",
      icon: Sparkles,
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
    <section id="services" className="py-24 bg-[#0A0A0A] border-t border-white/5 relative radial-glow-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-4">
            Core Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            End-to-End Web3 Services to{" "}
            <span className="orange-gradient-text">Build, Launch and Scale</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400">
            Tailored growth strategies and technical infrastructure designed specifically for blockchain protocols, token initiatives, and digital asset founders.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.number}
                className="group relative rounded-2xl glass-card p-8 flex flex-col justify-between hover:border-[#FF7900]/40 transition-all duration-300"
              >
                {/* Background Card Glow on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FF7900]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div>
                  {/* Top Bar: Icon and Index Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-[#181818] border border-white/10 group-hover:border-[#FF7900]/40 flex items-center justify-center text-[#FF7900] transition-colors">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-3xl font-extrabold text-white/10 group-hover:text-[#FF7900]/30 transition-colors">
                      {service.number}
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FF7900] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-400 leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>

                  {/* Deliverable Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Explore Service Action */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleSelectService(service.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 group-hover:text-[#FF7900] transition-colors cursor-pointer"
                  >
                    <span>Enquire for Service</span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
