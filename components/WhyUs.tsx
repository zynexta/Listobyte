"use client";

import Image from "next/image";
import { 
  Layers, 
  Network, 
  Rocket, 
  TrendingUp, 
  ArrowRight,
  PhoneCall,
  ArrowUpRight 
} from "lucide-react";

// Custom AI Chip Icon matching reference image
function AiChipIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8.5 9h7v6h-7z" strokeWidth="1.2" strokeOpacity="0.8" />
      <text 
        x="12" 
        y="13.8" 
        fill="currentColor" 
        stroke="none" 
        fontSize="6.2" 
        fontWeight="bold" 
        textAnchor="middle" 
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        AI
      </text>
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" strokeWidth="1.5" />
    </svg>
  );
}

// Custom Bar Chart Growth Icon matching reference
function BarGrowthIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      stroke="none"
    >
      <rect x="3" y="14" width="4" height="8" rx="1" />
      <rect x="10" y="9" width="4" height="13" rx="1" />
      <rect x="17" y="4" width="4" height="18" rx="1" />
    </svg>
  );
}

export default function WhyUs() {
  const leftFeatures = [
    {
      id: "01",
      title: "Integrated Web3 Expertise",
      description:
        "Marketing, development, exchange listing support and strategic consulting under one roof.",
      icon: Layers,
    },
    {
      id: "02",
      title: "AI-Powered Growth Approach",
      description:
        "Use AI-assisted research, content workflows and campaign optimisation to support smarter growth.",
      icon: AiChipIcon,
    },
    {
      id: "03",
      title: "End-to-End Project Support",
      description:
        "From concept and launch to community expansion and international positioning.",
      icon: Rocket,
    },
  ];

  const rightFeatures = [
    {
      id: "04",
      title: "Global Industry Connections",
      description:
        "Access to a growing network of blockchain projects, exchanges and ecosystem partners.",
      icon: Network,
    },
    {
      id: "05",
      title: "Business-Driven Strategies",
      description:
        "Every engagement starts with clear objectives, target markets and measurable outcomes.",
      icon: Layers,
    },
    {
      id: "06",
      title: "Accelerate Your Web3 Vision",
      description:
        "Consult with our Web3 growth and technical advisory team to structure your market expansion.",
      icon: BarGrowthIcon,
    },
  ];

  const allFeatures = [...leftFeatures, ...rightFeatures];

  return (
    <section id="why-us" className="relative py-20 sm:py-24 lg:py-28 bg-[#050505] overflow-hidden select-none">
      
      {/* Subtle Central Glow Behind Logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF8A00]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 lg:mb-20">
          
          {/* Badge: THE LISTOBYTE ADVANTAGE */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#FF8A00]/70 bg-[#FF8A00]/5 text-[#FF8A00] text-xs font-semibold tracking-wider uppercase mb-4 shadow-[0_0_12px_rgba(255,138,0,0.2)]">
            THE LISTOBYTE ADVANTAGE
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white mb-4 leading-tight">
            Why Web3 Projects Choose{" "}
            <span className="text-[#FF8A00] drop-shadow-[0_0_30px_rgba(255,138,0,0.45)]">
              Listobyte
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#9E9E9E] leading-relaxed max-w-2xl mx-auto font-normal">
            The Web3 ecosystem needs a partner who understands both technology and business growth.
          </p>
        </div>

        {/* ================= 2. DESKTOP 2-COLUMN HUB & SPOKE LAYOUT (lg: and above) ================= */}
        <div className="hidden lg:flex items-center justify-center relative min-h-[500px]">
          <div className="relative w-[1200px] h-[480px] scale-95 xl:scale-100 transition-transform duration-500">
            
            {/* --- SVG CONNECTOR LINES --- */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
              viewBox="0 0 1200 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Subtle Glow Filter for Connector Lines */}
                <filter id="wire-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* ===== LEFT CONNECTORS ===== */}
              {/* Line 1: Top Left Card (420, 70) -> Logo Top-Left (535, 195) */}
              <g filter="url(#wire-glow)">
                <path
                  d="M 420 70 C 485 70, 490 195, 535 195"
                  stroke="#FF8A00"
                  strokeWidth="1.5"
                  strokeOpacity="0.75"
                />
                <circle cx="420" cy="70" r="3.5" fill="#FF8A00" />
              </g>

              {/* Line 2: Mid Left Card (420, 240) -> Logo Mid-Left (530, 240) */}
              <g filter="url(#wire-glow)">
                <path
                  d="M 420 240 L 530 240"
                  stroke="#FF8A00"
                  strokeWidth="1.5"
                  strokeOpacity="0.75"
                />
                <circle cx="420" cy="240" r="3.5" fill="#FF8A00" />
              </g>

              {/* Line 3: Bottom Left Card (420, 410) -> Logo Bottom-Left (535, 285) */}
              <g filter="url(#wire-glow)">
                <path
                  d="M 420 410 C 485 410, 490 285, 535 285"
                  stroke="#FF8A00"
                  strokeWidth="1.5"
                  strokeOpacity="0.75"
                />
                <circle cx="420" cy="410" r="3.5" fill="#FF8A00" />
              </g>

              {/* ===== RIGHT CONNECTORS ===== */}
              {/* Line 4: Top Right Card (780, 70) -> Logo Top-Right (665, 195) */}
              <g filter="url(#wire-glow)">
                <path
                  d="M 780 70 C 715 70, 710 195, 665 195"
                  stroke="#FF8A00"
                  strokeWidth="1.5"
                  strokeOpacity="0.75"
                />
                <circle cx="780" cy="70" r="3.5" fill="#FF8A00" />
              </g>

              {/* Line 5: Mid Right Card (780, 240) -> Logo Mid-Right (670, 240) */}
              <g filter="url(#wire-glow)">
                <path
                  d="M 780 240 L 670 240"
                  stroke="#FF8A00"
                  strokeWidth="1.5"
                  strokeOpacity="0.75"
                />
                <circle cx="780" cy="240" r="3.5" fill="#FF8A00" />
              </g>

              {/* Line 6: Bottom Right Card (780, 410) -> Logo Bottom-Right (665, 285) */}
              <g filter="url(#wire-glow)">
                <path
                  d="M 780 410 C 715 410, 710 285, 665 285"
                  stroke="#FF8A00"
                  strokeWidth="1.5"
                  strokeOpacity="0.75"
                />
                <circle cx="780" cy="410" r="3.5" fill="#FF8A00" />
              </g>
            </svg>

            {/* --- LEFT COLUMN: 3 CARDS --- */}
            <div className="absolute left-0 top-0 w-[420px] h-full flex flex-col justify-between z-20">
              {leftFeatures.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.id}
                    className="w-[420px] h-[120px] rounded-[20px] bg-[#111111] border border-white/10 hover:border-[#FF8A00] p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_25px_rgba(255,138,0,0.3)] group cursor-default"
                  >
                    <div className="w-14 h-14 rounded-xl bg-black/60 border border-white/10 group-hover:border-[#FF8A00]/60 flex items-center justify-center shrink-0 text-[#FF8A00] transition-colors">
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-white mb-1 group-hover:text-white transition-colors">
                        {f.title}
                      </h3>
                      <p className="text-xs text-[#9E9E9E] leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* --- CENTRAL LISTOBYTE EMBLEM --- */}
            <div 
              style={{ left: "530px", top: "170px" }}
              className="absolute w-[140px] h-[140px] rounded-[28px] bg-[#0E0E0E] border-2 border-[#FF8A00] shadow-[0_0_35px_rgba(255,138,0,0.65),0_0_70px_rgba(255,138,0,0.25)] flex items-center justify-center z-30 transition-transform duration-300 hover:scale-105"
            >
              <div className="relative w-20 h-20">
                <Image
                  src="/brand/icon.PNG"
                  alt="Listobyte Emblem"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>

            {/* --- RIGHT COLUMN: 3 CARDS --- */}
            <div className="absolute right-0 top-0 w-[420px] h-full flex flex-col justify-between z-20">
              {rightFeatures.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.id}
                    className="w-[420px] h-[120px] rounded-[20px] bg-[#111111] border border-white/10 hover:border-[#FF8A00] p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_25px_rgba(255,138,0,0.3)] group cursor-default"
                  >
                    <div className="w-14 h-14 rounded-xl bg-black/60 border border-white/10 group-hover:border-[#FF8A00]/60 flex items-center justify-center shrink-0 text-[#FF8A00] transition-colors">
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-white mb-1 group-hover:text-white transition-colors">
                        {f.title}
                      </h3>
                      <p className="text-xs text-[#9E9E9E] leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* ================= 3. MOBILE & TABLET LAYOUT (< lg) ================= */}
        <div className="lg:hidden flex flex-col items-center">
          
          {/* Central Logo */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#0E0E0E] border-2 border-[#FF8A00] shadow-[0_0_25px_rgba(255,138,0,0.5)] flex items-center justify-center mb-8">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16">
              <Image
                src="/brand/icon.PNG"
                alt="Listobyte Emblem"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {allFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.id}
                  className="rounded-2xl bg-[#111111] border border-white/10 hover:border-[#FF8A00] p-4.5 sm:p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,138,0,0.25)] group"
                >
                  <div className="w-12 h-12 rounded-xl bg-black/60 border border-white/10 group-hover:border-[#FF8A00]/60 flex items-center justify-center shrink-0 text-[#FF8A00]">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-1">
                      {f.title}
                    </h3>
                    <p className="text-xs text-[#9E9E9E] leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= 4. BOTTOM CTA BUTTON (Exact Hero CTA Style) ================= */}
        <div className="text-center mt-12 sm:mt-14 lg:mt-16 flex justify-center">
          <a
            href="https://calendly.com/rafi-listobyte"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-sm sm:text-[15px] font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] overflow-hidden group cursor-pointer"
          >
            {/* Sideways sliding light streak on mouse hover */}
            <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

            <PhoneCall className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 relative z-10" />
            <span className="relative z-10 font-semibold tracking-wide">Schedule Strategy Call</span>
            <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10" />
          </a>
        </div>

      </div>
    </section>
  );
}
