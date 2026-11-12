import Image from "next/image";
import { 
  ArrowUpRight, 
  Send, 
  Layers 
} from "lucide-react";
import PerspectiveGrid from "@/components/PerspectiveGrid";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-0 bg-[#000000] flex items-center overflow-hidden">
      
      {/* Localized Animated Perspective Grid (Behind right-side 3D visual) */}
      <PerspectiveGrid />

      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10 pt-24 pb-12 lg:pt-14 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* ================= LEFT COLUMN: HERO CONTENT ================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left z-20">
            
            {/* Main Headline (Exact 3-line hierarchy from reference) */}
            <h1 className="text-[28px] xs:text-[34px] sm:text-[44px] md:text-[50px] lg:text-[42px] xl:text-[48px] 2xl:text-[54px] font-extrabold tracking-tight leading-[1.08] mb-5 xl:mb-6">
              <span className="text-white block sm:whitespace-nowrap">
                Building the Future
              </span>
              <span className="text-white block sm:whitespace-nowrap">
                of Web3.
              </span>
              <span className="text-[#FF7900] block sm:whitespace-nowrap drop-shadow-[0_0_35px_rgba(255,121,0,0.35)]">
                Accelerating Your Growth.
              </span>
            </h1>

            {/* Auto-scrolling Description Ticker (approx 3 lines visible, smoothly scrolls second half) */}
            <div className="relative h-[72px] sm:h-[78px] w-full max-w-[580px] overflow-hidden mb-8 xl:mb-10 group cursor-default">
              {/* Subtle top & bottom fade gradient masks */}
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-[#000000] to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-[#000000] to-transparent z-10 pointer-events-none" />

              <div className="animate-hero-scroll group-hover:[animation-play-state:paused] flex flex-col">
                {/* Part 1: First 3 lines */}
                <div className="min-h-[72px] sm:min-h-[78px] flex items-center">
                  <p className="text-[#BDBDBD] text-xs sm:text-sm lg:text-[14px] xl:text-[15px] leading-relaxed font-normal">
                    Listobyte is an AI-powered Web3 growth agency helping blockchain startups, cryptocurrency projects and Web3 businesses build, launch and scale globally.
                  </p>
                </div>

                {/* Part 2: Second 3 lines (smoothly auto-scrolls into view) */}
                <div className="min-h-[72px] sm:min-h-[78px] flex items-center">
                  <p className="text-[#BDBDBD] text-xs sm:text-sm lg:text-[14px] xl:text-[15px] leading-relaxed font-normal">
                    From crypto marketing and exchange listing support to blockchain development and strategic growth, we bring the expertise and connections needed to move your project forward.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons: Two Rectangular Glassmorphism Buttons with sideways hover animation */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              {/* Button 1: Contact Us */}
              <a
                href="#contact"
                className="relative inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] overflow-hidden group"
              >
                {/* Sideways sliding light streak on mouse hover */}
                <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

                <Send className="w-4 h-4 text-white -rotate-12 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 relative z-10" />
                <span className="relative z-10">Contact Us</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10" />
              </a>

              {/* Button 2: Our Services */}
              <a
                href="#services"
                className="relative inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-white/20 hover:border-[#FF7900]/70 text-white text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,121,0,0.3)] overflow-hidden group"
              >
                {/* Sideways sliding light streak on mouse hover */}
                <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

                <Layers className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1 relative z-10" />
                <span className="relative z-10">Our Services</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10" />
              </a>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: 3D WEB3 VISUAL (Enlarged & Shifted Right) ================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center lg:justify-end mt-8 lg:mt-0 lg:translate-x-10 xl:translate-x-16 2xl:translate-x-24">
            <div className="relative w-full max-w-[700px] xl:max-w-[800px] 2xl:max-w-[900px] aspect-[1024/682] lg:scale-105 xl:scale-110 lg:origin-right">
              <Image
                src="/images/listobyte-3d-visual.png"
                alt="Futuristic orange Web3 globe with Bitcoin, Ethereum and Listobyte emblem, floating technology panels and illuminated glass platform."
                fill
                priority
                quality={100}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain object-center lg:object-right pointer-events-none select-none"
              />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
