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
    <section className="relative min-h-[95vh] lg:min-h-screen bg-[#080808] flex items-center pt-28 pb-16 lg:pt-28 lg:pb-14 overflow-hidden">
      
      {/* Background Volumetric Lighting & Atmospheric Glow */}
      <div className="absolute top-1/2 right-[12%] -translate-y-1/2 w-[600px] h-[600px] bg-[#FF7900]/15 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-1/4 right-[25%] w-[400px] h-[400px] bg-[#C94A0A]/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#FF7900]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ================= LEFT COLUMN: HERO CONTENT (50% on desktop) ================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left z-20">
            
            {/* Top Label: Rounded pill with thin orange border & sparkle icon */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D0D0D] border border-[#FF7900]/40 shadow-[0_0_15px_rgba(255,121,0,0.15)] mb-7 transition-transform hover:scale-105 cursor-default">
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
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-[540px] font-normal mb-8">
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
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-black/40 hover:bg-white/5 border border-white/20 hover:border-white/50 text-white text-sm font-semibold transition-all duration-300 backdrop-blur-md"
              >
                <span>Our Services</span>
                <LayoutGrid className="w-4 h-4 text-gray-300" />
              </a>
            </div>

            {/* Bottom Feature Highlights: 3 items with orange icons & vertical separators */}
            <div className="flex items-center gap-6 sm:gap-8 pt-4">
              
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
              <div className="h-8 w-[1px] bg-white/10" />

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
              <div className="h-8 w-[1px] bg-white/10" />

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

          {/* ================= RIGHT COLUMN: 3D WEB3 COMPOSITION ================= */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center lg:justify-end">
            
            {/* 3D Composition Container */}
            <div className="relative w-full max-w-[620px] aspect-[584/576] flex items-center justify-center">
              
              {/* Ambient Circular Glow Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] rounded-full border border-[#FF7900]/25 pointer-events-none animate-pulse-glow" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105%] h-[105%] rounded-full border border-[#FF7900]/10 pointer-events-none" />

              {/* Main 3D Artwork Image: Globe + Floating Glass Cube + Platform + Cards */}
              <div className="relative w-full h-full animate-subtle-float">
                <Image
                  src="/images/hero-3d-globe.png"
                  alt="Listobyte 3D Web3 Globe with Floating Glass Cube and Official Emblem"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />

                {/* Subtle bottom vignette to ground the rocks */}
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
