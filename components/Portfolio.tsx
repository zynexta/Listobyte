"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers, Users, BarChart3, ChevronUp, ChevronDown } from "lucide-react";

export default function Portfolio() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const CARD_HEIGHT = 182; // px
  const CARD_GAP = 14;     // px
  const CARD_PITCH = CARD_HEIGHT + CARD_GAP; // 196px

  const caseStudies = [
    {
      id: "case-1",
      name: "DeFi Lending & Liquidity Protocol",
      category: "Decentralized Finance",
      status: "Verified Web3 Execution",
      description:
        "Comprehensive go-to-market strategy, liquidity pool coordination, and community acquisition campaigns.",
      services: ["Crypto Marketing", "Liquidity Architecture", "KOL Outreach"],
      image: "/images/portfolio/defi-cubes.webp",
    },
    {
      id: "case-2",
      name: "Cross-Chain Gaming & NFT Ecosystem",
      category: "Gaming / Metaverse",
      status: "Strategic Execution",
      description:
        "Full-funnel Web3 marketing, smart contract deployment support, and international exchange listing advisory.",
      services: ["CEX/DEX Listing", "Smart Contracts", "Community Growth"],
      image: "/images/portfolio/gaming-controller.webp",
    },
    {
      id: "case-3",
      name: "Enterprise Layer-1 Token Architecture",
      category: "Infrastructure",
      status: "Protocol Architecture",
      description:
        "Tokenomics engineering, vesting contract development, and institutional PR rollout across major digital asset publications.",
      services: ["Token Development", "Web3 PR & Branding", "Tokenomics"],
      image: "/images/portfolio/layer1-token.webp",
    },
    {
      id: "case-4",
      name: "AI-Powered Decentralized Oracle Mesh",
      category: "AI & DePIN",
      status: "Network Integration",
      description:
        "High-throughput cross-chain data verification, cryptographic validator incentives, and Tier-1 market maker coordination.",
      services: ["DePIN Marketing", "Oracle Architecture", "Validator Growth"],
      image: "/images/portfolio/ai-oracle.webp",
    },
    {
      id: "case-5",
      name: "Institutional RWA Tokenization Vaults",
      category: "RWA & Tokenization",
      status: "Institutional DeFi",
      description:
        "Regulatory-aligned fractional asset vaults, on-chain secondary liquidity pools, and global family office capital roadshows.",
      services: ["RWA Structuring", "Institutional PR", "Vesting Architecture"],
      image: "/images/portfolio/rwa-vault.webp",
    },
    {
      id: "case-6",
      name: "Zero-Knowledge L2 Scalability Bridge",
      category: "Layer-2 & ZK-Rollups",
      status: "Mainnet Ecosystem",
      description:
        "Ultra-low latency cryptographic proof infrastructure, EVM-compatible liquidity bridge, and developer ecosystem grant rollout.",
      services: ["Developer Relations", "ZK Security", "Exchange Advisory"],
      image: "/images/portfolio/zk-rollup.webp",
    },
  ];

  // Clone first 3 cards at the end for an infinite upward slide loop
  const displayStudies = [...caseStudies, ...caseStudies.slice(0, 3)];
  const totalCards = caseStudies.length; // 6

  // Auto-rotate upwards every 3.8s when not paused
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, 3800);

    return () => clearInterval(timer);
  }, [isPaused, currentIndex]);

  const handleNext = () => {
    if (isJumping) return;
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (isJumping) return;
    if (currentIndex === 0) {
      setIsJumping(true);
      setCurrentIndex(totalCards);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsJumping(false);
          setCurrentIndex(totalCards - 1);
        });
      });
    } else {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Seamless jump when we reach the cloned set
  const handleTransitionEnd = () => {
    if (currentIndex >= totalCards) {
      setIsJumping(true);
      setCurrentIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsJumping(false);
        });
      });
    }
  };

  const activeDotIndex = currentIndex % totalCards;

  return (
    <section
      id="portfolio"
      className="py-10 sm:py-12 lg:py-14 bg-[#050505] text-white relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-[#FF8A00]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-[#C13AFF]/6 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Section Container: Exactly 1440px max width */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-10 lg:gap-12 xl:gap-14">
          
          {/* ==================================================== */}
          {/* LEFT CONTENT COLUMN: CTA moved to top near text      */}
          {/* ==================================================== */}
          <div className="w-full lg:w-[35%] xl:w-[34%] flex flex-col justify-between shrink-0">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF8A00]/10 border border-[#FF8A00]/40 text-[#FF8A00] text-[11px] font-semibold tracking-wider uppercase mb-3 sm:mb-4 shadow-[0_0_15px_rgba(255,138,0,0.15)]">
                <Layers className="w-3.5 h-3.5 text-[#FF8A00]" />
                <span>Proven Execution</span>
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[38px] xl:text-[42px] font-bold text-white tracking-tight leading-[1.12] mb-3">
                Real Projects. <br />
                Strategic Execution. <br />
                <span className="text-[#FF8A00] drop-shadow-[0_0_30px_rgba(255,138,0,0.45)]">
                  Measurable Growth.
                </span>
              </h2>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed mb-6 max-w-sm">
                Demonstrating technical precision, strategic positioning, and scalable growth delivery across Web3 initiatives.
              </p>

              {/* Solid Premium Web3 CTA Button (Moved to top near content) */}
              <div className="mb-8">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF7900] via-[#FF8A00] to-[#FFA033] hover:from-[#ff851a] hover:to-[#ffaa47] text-black font-extrabold text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(255,138,0,0.4)] hover:shadow-[0_0_35px_rgba(255,138,0,0.65)] hover:-translate-y-0.5 group"
                >
                  <span>Structured Client & Protocol Cases</span>
                  <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>

              {/* Three Stat Cards in a row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6 max-w-sm">
                <div className="bg-[#0A0A0E]/90 border border-white/10 rounded-xl p-3 sm:p-3.5 flex flex-col items-start hover:border-[#FF8A00]/40 transition-colors shadow-md">
                  <Layers className="w-4 h-4 text-[#FF8A00] mb-2" />
                  <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">20+</span>
                  <span className="text-[10px] text-gray-400 mt-0.5 font-medium leading-tight">Projects Delivered</span>
                </div>
                <div className="bg-[#0A0A0E]/90 border border-white/10 rounded-xl p-3 sm:p-3.5 flex flex-col items-start hover:border-[#FF8A00]/40 transition-colors shadow-md">
                  <Users className="w-4 h-4 text-[#FF8A00] mb-2" />
                  <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">10+</span>
                  <span className="text-[10px] text-gray-400 mt-0.5 font-medium leading-tight">Web3 Verticals</span>
                </div>
                <div className="bg-[#0A0A0E]/90 border border-white/10 rounded-xl p-3 sm:p-3.5 flex flex-col items-start hover:border-[#FF8A00]/40 transition-colors shadow-md">
                  <BarChart3 className="w-4 h-4 text-[#FF8A00] mb-2" />
                  <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">100%</span>
                  <span className="text-[10px] text-gray-400 mt-0.5 font-medium leading-tight">Execution Focused</span>
                </div>
              </div>
            </div>

            {/* Carousel Navigation Indicators */}
            <div className="hidden lg:flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5">
                {caseStudies.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIsJumping(false);
                      setCurrentIndex(i);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeDotIndex === i
                        ? "w-7 bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
              <span className="text-[11px] text-gray-500 font-mono ml-2">
                0{activeDotIndex + 1} / 0{totalCards}
              </span>
              <div className="flex items-center gap-1 ml-auto">
                <button
                  onClick={handlePrev}
                  className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 hover:border-[#FF8A00]/40 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                  aria-label="Previous card"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 hover:border-[#FF8A00]/40 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                  aria-label="Next card"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* ==================================================== */}
          {/* RIGHT SHOWCASE: Upward Auto-Rotating 3-Card Carousel  */}
          {/* ==================================================== */}
          <div
            className="w-full lg:w-[65%] xl:w-[64%] relative overflow-hidden"
            style={{
              height: `${3 * CARD_HEIGHT + 2 * CARD_GAP}px`, // Exactly 538px (3 cards visible at a time)
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Sliding Track - Moves Upwards One by One */}
            <div
              className="flex flex-col"
              style={{
                gap: `${CARD_GAP}px`,
                transform: `translateY(-${currentIndex * CARD_PITCH}px)`,
                transition: isJumping
                  ? "none"
                  : "transform 0.75s cubic-bezier(0.25, 1, 0.35, 1)",
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {displayStudies.map((study, idx) => {
                const uniqueKey = `${study.id}-${idx}`;
                const isHovered = hoveredCardId === uniqueKey;

                return (
                  <div
                    key={uniqueKey}
                    onMouseEnter={() => setHoveredCardId(uniqueKey)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    style={{
                      height: `${CARD_HEIGHT}px`,
                      filter: isHovered
                        ? "drop-shadow(-10px 0 24px rgba(255, 138, 0, 0.6)) drop-shadow(10px 0 24px rgba(193, 58, 255, 0.6))"
                        : "none",
                      transform: isHovered
                        ? "translateX(8px) scale(1.015)"
                        : "none",
                      transition:
                        "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease",
                    }}
                    className="relative group shrink-0"
                  >
                    {/* Layer 1: Sharp 4-Point Parallelogram Gradient Border (Single 1px line) */}
                    <div
                      className="relative p-[1px] portfolio-sharp-parallelogram transition-all duration-300 w-full h-full"
                      style={{
                        background:
                          "linear-gradient(135deg, #FF8A00 0%, #C13AFF 100%)",
                      }}
                    >
                      {/* Layer 2: Inner Dark Black Transparent Card Fill with Sharp Pointed Corners */}
                      <div className="relative bg-[#07070A]/95 backdrop-blur-2xl portfolio-sharp-parallelogram overflow-hidden w-full h-full flex flex-col justify-between">
                        
                        {/* 3D Artwork Illustration positioned on the Right */}
                        <div className="absolute right-2 sm:right-6 top-2 bottom-2 w-[38%] sm:w-[36%] pointer-events-none flex items-center justify-end z-20">
                          <div className="relative w-full h-full">
                            <Image
                              src={study.image}
                              alt={study.name}
                              fill
                              sizes="(max-width: 768px) 45vw, 30vw"
                              className="object-contain object-right-center group-hover:scale-108 transition-transform duration-500 ease-out drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                              priority={idx < 3}
                            />
                          </div>
                        </div>

                        {/* Card Content (Left Side) */}
                        <div className="relative z-20 max-w-full sm:max-w-[62%] lg:max-w-[64%] pl-10 sm:pl-14 lg:pl-16 py-3.5 sm:py-4 pr-4 flex flex-col justify-between h-full">
                          <div>
                            {/* Badges Row */}
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-white/[0.07] border border-white/10 text-gray-200">
                                {study.category}
                              </span>
                              <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-[#FF8A00]/10 border border-[#FF8A00]/30 text-[#FF8A00]">
                                {study.status}
                              </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-base sm:text-lg lg:text-[18px] font-bold text-white tracking-tight leading-tight mb-1 group-hover:text-white transition-colors">
                              {study.name}
                            </h3>

                            {/* Description */}
                            <p className="text-[11px] sm:text-xs text-gray-400 font-normal leading-relaxed mb-1.5 line-clamp-2 max-w-md">
                              {study.description}
                            </p>

                            {/* Services Chips in ONE clean horizontal row */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[10px] text-gray-500 font-medium tracking-wide">
                                Services:
                              </span>
                              {study.services.map((srv) => (
                                <span
                                  key={srv}
                                  className="text-[10px] font-medium text-gray-300 px-2 py-0.5 bg-white/[0.04] border border-white/5"
                                >
                                  {srv}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* CTA Link */}
                          <div className="pt-1">
                            <a
                              href="#contact"
                              className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#FF8A00] hover:text-[#FFA033] transition-colors group/link"
                            >
                              <span>Discuss Similar Project</span>
                              <ArrowUpRight className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </a>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
