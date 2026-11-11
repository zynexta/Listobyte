import Image from "next/image";
import { ArrowUpRight, FolderGit2, Sparkles } from "lucide-react";

export default function Portfolio() {
  const caseStudies = [
    {
      id: "case-1",
      name: "DeFi Lending & Liquidity Protocol",
      category: "Decentralized Finance",
      description:
        "Comprehensive go-to-market strategy, liquidity pool coordination, and community acquisition campaign across Tier-1 crypto hubs.",
      services: ["Crypto Marketing", "Liquidity Architecture", "KOL Outreach"],
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1000&q=80",
      status: "Verified Web3 Blueprint",
    },
    {
      id: "case-2",
      name: "Cross-Chain Gaming & NFT Ecosystem",
      category: "Gaming / Metaverse",
      description:
        "Full-funnel Web3 marketing, smart contract deployment support, and international exchange listing documentation advisory.",
      services: ["CEX/DEX Listing", "Smart Contracts", "Community Growth"],
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
      status: "Strategic Execution",
    },
    {
      id: "case-3",
      name: "Enterprise Layer-1 Token Architecture",
      category: "Infrastructure",
      description:
        "Tokenomics engineering, vesting contract development, and institutional PR rollout across major digital asset publications.",
      services: ["Token Development", "Web3 PR & Branding", "Tokenomics"],
      image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&w=1000&q=80",
      status: "Protocol Architecture",
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-[#0A0A0A] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-4">
              Proven Execution
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
              Real Projects. Strategic Execution.{" "}
              <span className="orange-gradient-text">Measurable Growth.</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-400">
              Demonstrating technical precision, strategic positioning, and scalable growth delivery across Web3 initiatives.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-gray-300">
            <Sparkles className="w-4 h-4 text-[#FF7900]" />
            <span>Structured Client & Protocol Cases</span>
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="glass-card rounded-2xl overflow-hidden group flex flex-col justify-between hover:border-[#FF7900]/40 transition-all duration-300"
            >
              <div>
                {/* Visual Thumbnail */}
                <div className="relative h-56 w-full overflow-hidden bg-[#181818]">
                  <Image
                    src={study.image}
                    alt={`${study.name} - ${study.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/70 backdrop-blur-md border border-white/10 text-white">
                      {study.category}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FF7900]/20 border border-[#FF7900]/30 text-[#FF7900]">
                      {study.status}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FF7900] transition-colors">
                    {study.name}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {study.description}
                  </p>

                  {/* Services Provided Chips */}
                  <div className="space-y-1.5 mb-6">
                    <span className="text-xs text-gray-500 uppercase tracking-wider block">
                      Services Provided:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {study.services.map((srv) => (
                        <span
                          key={srv}
                          className="text-xs px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/5 text-gray-300"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="p-6 pt-0">
                <a
                  href="#contact"
                  className="w-full py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-[#FF7900]/10 border border-white/10 hover:border-[#FF7900]/30 flex items-center justify-between text-sm font-semibold text-gray-200 group-hover:text-white transition-all"
                >
                  <span>Discuss Similar Project</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF7900]" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

