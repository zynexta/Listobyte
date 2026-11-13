import Image from "next/image";
import { Cpu, Users2, Landmark, TrendingUp } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: Cpu,
      title: "Right Technology",
      description: "Robust architecture, audited smart contracts, and high-performance Web3 infrastructure designed to handle scale.",
    },
    {
      icon: TrendingUp,
      title: "Strategic Positioning",
      description: "Data-driven go-to-market roadmaps, tokenomics modeling, and competitive differentiation in digital assets.",
    },
    {
      icon: Users2,
      title: "Community Engagement",
      description: "Targeted KOL campaigns, active community management across Telegram & Discord, and viral growth loops.",
    },
    {
      icon: Landmark,
      title: "Exchange Relationships",
      description: "Direct advisory, institutional introductions, and tier-1/tier-2 exchange listing coordination.",
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading and Core Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-4">
              About Listobyte
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-8">
              Your Strategic Partner in the{" "}
              <span className="orange-gradient-text">Web3 Ecosystem</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
              <p>
                Web3 is evolving rapidly, and building a successful blockchain project requires more than just an innovative idea.
              </p>
              <p>
                It takes the right technology, strategic positioning, community engagement, exchange relationships and a growth-driven approach.
              </p>
              <p>
                We bring these elements together under one ecosystem. We work with founders, blockchain startups and established businesses to turn their Web3 vision into scalable opportunities.
              </p>
              <p className="text-white font-medium">
                From early-stage project development to global market expansion, our team supports your journey at every stage.
              </p>
            </div>
          </div>

          {/* Right Column: Visual Brand Card & Ecosystem Pillars */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl p-4 xs:p-5 sm:p-8 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#FF7900]/10 blur-3xl rounded-full" />
              
              <div className="flex items-center gap-3.5 sm:gap-4 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-white/10">
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-[#181818] border border-white/10 flex items-center justify-center p-2 shrink-0">
                  <Image
                    src="/brand/icon.PNG"
                    alt="Listobyte Emblem"
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-tight">Full-Stack Web3 Growth</h3>
                  <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">Integrated Business & Tech Acceleration</p>
                </div>
              </div>

              {/* 2x2 Grid of 4 Cards on both Mobile & Desktop */}
              <div className="grid grid-cols-2 gap-2.5 xs:gap-3 sm:gap-4">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-3 xs:p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#FF7900]/40 transition-all flex flex-col justify-start"
                    >
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#FF7900]/15 border border-[#FF7900]/30 flex items-center justify-center text-[#FF7900] mb-2 sm:mb-2.5 shrink-0 shadow-[0_0_10px_rgba(255,121,0,0.15)]">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-white mb-1 leading-snug">
                        {pillar.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-gray-300 leading-normal sm:leading-snug font-normal">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

