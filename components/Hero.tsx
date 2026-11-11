import Image from "next/image";
import { 
  Sparkles, 
  ArrowUpRight, 
  LayoutGrid, 
  Rocket, 
  BarChart3, 
  Layers 
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] lg:min-h-screen bg-[#080808] flex items-center pt-28 pb-16 lg:pt-20 lg:pb-12 overflow-hidden">
      
      {/* ================= 1. OFFICIAL 3D BACKGROUND IMAGE ================= */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/listobyte-hero-bg.jpg"
          alt="LISTOBYTE – AI Powered Web3 Growth Agency 3D Web3 Globe & Glass Cube"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-right sm:object-right md:object-[75%_center] lg:object-right"
        />

        {/* Subtle directional gradient on the left side to ensure 100% text contrast without dimming the 3D globe */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-[85%] lg:w-[60%] bg-gradient-to-r from-[#080808] via-[#080808]/85 to-transparent z-[1]" />
        
        {/* Subtle top shadow under transparent navbar */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080808]/90 via-[#080808]/40 to-transparent z-[1]" />

        {/* Subtle bottom blend into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808] to-transparent z-[1]" />
      </div>

      {/* ================= 2. HERO CONTENT OVERLAY (REAL HTML) ================= */}
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 50% Desktop Width */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
            
            {/* Top Label: Rounded pill with thin orange border & sparkle icon */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D0D0D]/90 border border-[#FF7900]/40 shadow-[0_0_15px_rgba(255,121,0,0.15)] mb-7 transition-transform hover:scale-105 cursor-default backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7900] fill-[#FF7900]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-white/95">
                AI POWERED WEB3 GROWTH AGENCY
              </span>
            </div>

            {/* Main Headline: Oversized, bold, modern white typography with 3rd line in #FF7900 */}
            <h1 className="text-4xl sm:text-6xl xl:text-[72px] font-extrabold tracking-tight text-white leading-[1.08] mb-6">
              Building the Future<br />
              of Web3.<br />
              <span className="text-[#FF7900] drop-shadow-[0_0_35px_rgba(255,121,0,0.4)]">
                Accelerating Your Growth.
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-gray-300 sm:text-gray-400 text-sm sm:text-base leading-relaxed max-w-[530px] font-normal mb-8">
              Listobyte is an AI-powered Web3 growth agency helping blockchain startups, cryptocurrency projects and Web3 businesses build, launch and scale globally. From crypto marketing and exchange listing support to blockchain development and strategic growth, we bring the expertise and connections needed to move your project forward.
            </p>

            {/* CTA Buttons: Horizontally aligned */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              {/* Primary: Contact Us ↗ */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FF7900] hover:bg-[#ff891a] text-white text-sm font-bold shadow-[0_0_25px_rgba(255,121,0,0.4)] transition-all duration-300 hover:scale-105"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              {/* Secondary: Our Services ⠿ */}
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-black/50 hover:bg-white/10 border border-white/20 hover:border-white/50 text-white text-sm font-semibold transition-all duration-300 backdrop-blur-md"
              >
                <span>Our Services</span>
                <LayoutGrid className="w-4 h-4 text-gray-300" />
              </a>
            </div>

            {/* Bottom Feature Highlights: 3 items with orange icons & vertical separators */}
            <div className="flex items-center gap-5 sm:gap-8 pt-3">
              
              {/* 1. Launch Projects */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FF7900]/10 flex items-center justify-center shrink-0">
                  <Rocket className="w-5 h-5 text-[#FF7900]" />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs sm:text-sm font-bold text-white">Launch</div>
                  <div className="text-xs text-gray-400">Projects</div>
                </div>
              </div>

              {/* Separator 1 */}
              <div className="h-8 w-[1px] bg-white/15" />

              {/* 2. Grow Communities */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FF7900]/10 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5 text-[#FF7900]" />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs sm:text-sm font-bold text-white">Grow</div>
                  <div className="text-xs text-gray-400">Communities</div>
                </div>
              </div>

              {/* Separator 2 */}
              <div className="h-8 w-[1px] bg-white/15" />

              {/* 3. Scale Globally */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FF7900]/10 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-[#FF7900]" />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs sm:text-sm font-bold text-white">Scale</div>
                  <div className="text-xs text-gray-400">Globally</div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Kept open on desktop so the 3D globe, cube & platform shine through */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-6 h-[500px]" aria-hidden="true">
            {/* Transparent spacing block allowing full interactive visibility of the 3D background */}
          </div>

        </div>
      </div>

    </section>
  );
}
