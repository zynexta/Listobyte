import Image from "next/image";
import { 
  ArrowUpRight, 
  LayoutGrid, 
  Rocket, 
  BarChart3, 
  Layers 
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-0 bg-[#080808] flex items-center overflow-hidden">
      
      {/* ================= 1. OFFICIAL 3D BACKGROUND IMAGE (10-15% REDUCED SCALE) ================= */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
        {/* Scaled by 0.87 (13% reduction) and pinned to the right edge */}
        <div className="relative w-full h-full lg:scale-[0.87] lg:origin-right">
          <Image
            src="/images/listobyte-hero-bg.jpg"
            alt="LISTOBYTE – AI Powered Web3 Growth Agency 3D Web3 Globe & Glass Cube"
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-right md:object-[80%_center] lg:object-right"
          />
        </div>

        {/* Directional left gradient overlay to guarantee 100% text contrast without dimming the 3D globe */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-[85%] lg:w-[55%] bg-gradient-to-r from-[#080808] via-[#080808]/90 to-transparent z-[1]" />
        
        {/* Subtle top shadow for transparent navbar */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#080808]/80 to-transparent z-[1]" />

        {/* Subtle bottom blend into next section */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808] to-transparent z-[1]" />
      </div>

      {/* ================= 2. HERO CONTENT OVERLAY (REAL HTML) ================= */}
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10 pt-24 pb-12 lg:pt-14 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 50% Desktop Width */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left">
            
            {/* Main Headline: Oversized, bold, modern white typography with 3rd line in #FF7900 */}
            <h1 className="text-3xl sm:text-5xl lg:text-[44px] xl:text-[54px] 2xl:text-[62px] font-extrabold tracking-tight text-white leading-[1.1] mb-4 xl:mb-5">
              Building the Future<br />
              of Web3.<br />
              <span className="text-[#FF7900] drop-shadow-[0_0_35px_rgba(255,121,0,0.35)]">
                Accelerating Your Growth.
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-gray-300 sm:text-gray-400 text-xs sm:text-sm lg:text-[14px] xl:text-[15px] leading-relaxed max-w-[510px] font-normal mb-6 xl:mb-8">
              Listobyte is an AI-powered Web3 growth agency helping blockchain startups, cryptocurrency projects and Web3 businesses build, launch and scale globally. From crypto marketing and exchange listing support to blockchain development and strategic growth, we bring the expertise and connections needed to move your project forward.
            </p>

            {/* CTA Buttons: Horizontally aligned */}
            <div className="flex flex-wrap items-center gap-4 mb-8 xl:mb-10">
              {/* Primary: Contact Us ↗ */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#FF7900] hover:bg-[#ff891a] text-white text-sm font-bold shadow-[0_0_22px_rgba(255,121,0,0.35)] transition-all duration-300 hover:scale-105"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              {/* Secondary: Our Services ⠿ */}
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-black/50 hover:bg-white/10 border border-white/20 hover:border-white/50 text-white text-sm font-semibold transition-all duration-300 backdrop-blur-md"
              >
                <span>Our Services</span>
                <LayoutGrid className="w-4 h-4 text-gray-300" />
              </a>
            </div>

            {/* Bottom Feature Highlights: 3 items with orange icons & vertical separators */}
            <div className="flex items-center gap-5 sm:gap-7 pt-1">
              
              {/* 1. Launch Projects */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FF7900]/10 flex items-center justify-center shrink-0">
                  <Rocket className="w-4 h-4 text-[#FF7900]" />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs sm:text-sm font-bold text-white">Launch</div>
                  <div className="text-[11px] sm:text-xs text-gray-400">Projects</div>
                </div>
              </div>

              {/* Separator 1 */}
              <div className="h-7 w-[1px] bg-white/15" />

              {/* 2. Grow Communities */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FF7900]/10 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-4 h-4 text-[#FF7900]" />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs sm:text-sm font-bold text-white">Grow</div>
                  <div className="text-[11px] sm:text-xs text-gray-400">Communities</div>
                </div>
              </div>

              {/* Separator 2 */}
              <div className="h-7 w-[1px] bg-white/15" />

              {/* 3. Scale Globally */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FF7900]/10 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 text-[#FF7900]" />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs sm:text-sm font-bold text-white">Scale</div>
                  <div className="text-[11px] sm:text-xs text-gray-400">Globally</div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column (50%): Dedicated visual zone so the 3D globe, cube & platform shine through */}
          <div className="hidden lg:block lg:col-span-6 xl:col-span-6 h-[400px]" aria-hidden="true" />

        </div>
      </div>

    </section>
  );
}
