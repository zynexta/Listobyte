import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck, Zap, Globe2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden radial-glow-hero web3-grid-pattern">
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#FF7900]/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-[#C94A0A]/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Top Label Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181818] border border-[#FF7900]/30 shadow-inner mb-6 transition-transform hover:scale-105">
            <span className="w-2 h-2 rounded-full bg-[#FF7900] animate-pulse" />
            <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-gray-200">
              AI POWERED WEB3 GROWTH AGENCY
            </span>
          </div>

          {/* Exactly One H1 Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Building the Future of Web3.{" "}
            <span className="orange-gradient-text block sm:inline">
              Accelerating Your Growth.
            </span>
          </h1>

          {/* Hero Paragraph (Real HTML text) */}
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed font-normal max-w-3xl mb-10">
            Listobyte is an AI-powered Web3 growth agency helping blockchain startups, cryptocurrency projects and Web3 businesses build, launch and scale globally. From crypto marketing and exchange listing support to blockchain development and strategic growth, we bring the expertise and connections needed to move your project forward.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
            <a
              href="#contact"
              className="orange-gradient-btn flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold text-white w-full sm:w-auto shadow-lg shadow-[#FF7900]/25"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#services"
              className="glass-card flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-gray-200 hover:text-white hover:border-[#FF7900]/40 w-full sm:w-auto transition-all"
            >
              <span>Our Services</span>
            </a>
          </div>

          {/* Trust Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full max-w-3xl pt-8 border-t border-white/10">
            <div className="flex items-center justify-center sm:justify-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-[#FF7900]/10 border border-[#FF7900]/20 flex items-center justify-center text-[#FF7900]">
                <Globe2 className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400">Global Presence</div>
                <div className="text-sm font-semibold text-white">Dubai, UAE & India</div>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-[#FF7900]/10 border border-[#FF7900]/20 flex items-center justify-center text-[#FF7900]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400">Growth Engine</div>
                <div className="text-sm font-semibold text-white">AI-Powered Execution</div>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-[#FF7900]/10 border border-[#FF7900]/20 flex items-center justify-center text-[#FF7900]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400">Full Lifecycle</div>
                <div className="text-sm font-semibold text-white">Build, Launch & Scale</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
