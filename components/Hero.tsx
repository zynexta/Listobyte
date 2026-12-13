import Image from "next/image";
import { 
  ArrowUpRight, 
  Send, 
  Layers 
} from "lucide-react";
import PerspectiveGrid from "@/components/PerspectiveGrid";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-0 bg-[#000000] flex items-start lg:items-center overflow-hidden">
      
      {/* Localized Animated Perspective Grid (Behind right-side 3D visual) */}
      <PerspectiveGrid />

      <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 relative z-10 pt-[112px] xs:pt-[120px] sm:pt-32 lg:pt-14 pb-12 sm:pb-16 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xs:gap-12 sm:gap-12 lg:gap-4 items-center">
          
          {/* ================= LEFT COLUMN: HERO CONTENT ================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left z-20">
            
            {/* Main Headline (Primary: Building the Future of Web3. | Secondary: Accelerating Your Growth.) */}
            <h1 className="font-extrabold tracking-tight mb-5 xs:mb-6 sm:mb-7 xl:mb-6">
              <span className="text-white block text-[34px] xs:text-[38px] sm:text-[50px] md:text-[56px] lg:text-[50px] xl:text-[58px] 2xl:text-[66px] leading-[1.08] sm:leading-[1.08] lg:leading-[1.05] sm:whitespace-nowrap">
                Building the Future
              </span>
              <span className="text-white block text-[34px] xs:text-[38px] sm:text-[50px] md:text-[56px] lg:text-[50px] xl:text-[58px] 2xl:text-[66px] leading-[1.08] sm:leading-[1.08] lg:leading-[1.05] sm:whitespace-nowrap">
                of Web3.
              </span>
              <span className="text-[#FF7900] block text-[21px] xs:text-[24px] sm:text-[30px] md:text-[34px] lg:text-[30px] xl:text-[36px] 2xl:text-[40px] font-bold leading-[1.2] mt-2 sm:mt-2.5 lg:mt-2.5 sm:whitespace-nowrap drop-shadow-[0_0_35px_rgba(255,121,0,0.35)]">
                Accelerating Your Growth.
              </span>
            </h1>

            {/* Mobile Static Description (Clean, readable, matching reference image) */}
            <p className="block lg:hidden text-[#BDBDBD] text-xs xs:text-[13.5px] sm:text-sm leading-[1.65] font-normal mb-7 xs:mb-8 sm:mb-8 max-w-lg">
              From crypto marketing and exchange listing support to blockchain development and strategic growth, we bring the expertise and connections needed to move your project forward.
            </p>

            {/* Desktop Auto-scrolling Description Ticker (Preserved for desktop) */}
            <div className="hidden lg:block relative h-[72px] sm:h-[78px] w-full max-w-[580px] overflow-hidden mb-8 xl:mb-10 group cursor-default">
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

            {/* CTA Buttons: Side-by-side on mobile, preserved on desktop */}
            <div className="w-full max-w-[480px] grid grid-cols-2 gap-2.5 sm:gap-4 mb-4 sm:mb-6 lg:mb-0 lg:flex lg:flex-wrap lg:items-center lg:gap-4 sm:lg:gap-5">
              {/* Button 1: Contact Us */}
              <a
                href="https://t.me/Rafikc"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-between px-3 xs:px-4 sm:px-6 lg:px-7 py-3 sm:py-3.5 lg:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-xs xs:text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-95 overflow-hidden group w-full lg:w-auto"
              >
                {/* Sideways sliding light streak on mouse hover */}
                <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

                <Send className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-white -rotate-12 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 relative z-10 shrink-0" />
                <span className="relative z-10 whitespace-nowrap">Contact Us</span>
                <ArrowUpRight className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10 shrink-0" />
              </a>

              {/* Button 2: Our Services */}
              <a
                href="https://listobyte.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-between px-3 xs:px-4 sm:px-6 lg:px-7 py-3 sm:py-3.5 lg:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-white/20 hover:border-[#FF7900]/70 text-white text-xs xs:text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,121,0,0.3)] overflow-hidden group w-full lg:w-auto"
              >
                {/* Sideways sliding light streak on mouse hover */}
                <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

                <Layers className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-white transition-transform duration-300 group-hover:translate-x-1 relative z-10 shrink-0" />
                <span className="relative z-10 whitespace-nowrap">Our Services</span>
                <ArrowUpRight className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10 shrink-0" />
              </a>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: 3D WEB3 VISUAL ================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex items-center justify-center lg:justify-end mt-12 xs:mt-14 sm:mt-12 lg:mt-0 lg:translate-x-10 xl:translate-x-16 2xl:translate-x-24">
            <div className="relative w-[calc(100%+2rem)] -mx-4 xs:w-[calc(100%+2.5rem)] xs:-mx-5 sm:w-full sm:mx-auto max-w-[520px] xs:max-w-[560px] sm:max-w-[620px] lg:max-w-[700px] xl:max-w-[800px] 2xl:max-w-[900px] aspect-[1024/682] scale-[1.24] xs:scale-[1.28] sm:scale-100 lg:scale-105 xl:scale-110 translate-y-4 xs:translate-y-5 sm:translate-y-0 lg:translate-y-0 origin-center lg:origin-right mx-auto lg:mx-0">
              <Image
                src="/images/listobyte-3d-visual.webp"
                alt="Futuristic orange Web3 globe with Bitcoin, Ethereum and Listobyte emblem, floating technology panels and illuminated glass platform."
                fill
                priority
                quality={90}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 55vw"
                className="object-contain object-center lg:object-right pointer-events-none select-none drop-shadow-[0_20px_40px_rgba(255,121,0,0.15)] will-change-transform"
              />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
