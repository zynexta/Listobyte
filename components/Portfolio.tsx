"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers, Users, BarChart3 } from "lucide-react";

export default function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
      clipClass: "portfolio-card-clip-1",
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
      clipClass: "portfolio-card-clip-2",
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
      clipClass: "portfolio-card-clip-3",
    },
  ];

  return (
    <section
      id="portfolio"
      className="py-10 sm:py-12 lg:py-14 bg-[#050505] text-white relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-[#FF8A00]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-[#9333EA]/6 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Section Container: Exactly 1440px max width */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8 lg:gap-6 xl:gap-6">
          
          {/* ==================================================== */}
          {/* LEFT CONTENT COLUMN: Compact Proportions             */}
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

            {/* Outlined Pill CTA */}
            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#FF8A00]/60 hover:border-[#FF8A00] bg-[#FF8A00]/5 hover:bg-[#FF8A00]/15 text-white text-xs font-semibold transition-all duration-300 group shadow-[0_0_15px_rgba(255,138,0,0.15)] hover:shadow-[0_0_25px_rgba(255,138,0,0.3)]"
              >
                <span>Structured Client & Protocol Cases</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF8A00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* ==================================================== */}
          {/* CURVED TIMELINE CONNECTOR: Height Matches Cards (~540px) */}
          {/* ==================================================== */}
          <div className="hidden xl:flex items-center justify-center w-10 relative self-stretch shrink-0">
            <svg
              className="w-full h-full pointer-events-auto"
              viewBox="0 0 44 540"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#FF8A00" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#FF8A00" stopOpacity="0.9" />
                </linearGradient>
                <filter id="nodeHalo" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Curved Connection Path */}
              <path
                d="M 30 35 C 30 60, 30 70, 30 85 C 30 160, 16 195, 16 270 C 16 345, 26 380, 26 455 C 26 485, 14 515, 6 540"
                fill="none"
                stroke="url(#timelineGrad)"
                strokeWidth="2"
                strokeDasharray="4 3"
              />

              {/* Node 1: DeFi Lending & Liquidity Protocol */}
              <g
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setHoveredIndex(0)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {hoveredIndex === 0 && (
                  <circle cx="30" cy="85" r="14" fill="#FF8A00" opacity="0.3" filter="url(#nodeHalo)" />
                )}
                <circle
                  cx="30"
                  cy="85"
                  r={hoveredIndex === 0 ? "11" : "8.5"}
                  fill={hoveredIndex === 0 ? "#FF8A00" : "#050505"}
                  stroke="#FF8A00"
                  strokeWidth="2.2"
                  className="transition-all duration-300"
                />
                <circle
                  cx="30"
                  cy="85"
                  r="3.5"
                  fill={hoveredIndex === 0 ? "#050505" : "#FF8A00"}
                  className="transition-all duration-300"
                />
              </g>

              {/* Node 2: Cross-Chain Gaming & NFT Ecosystem */}
              <g
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setHoveredIndex(1)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {hoveredIndex === 1 && (
                  <circle cx="16" cy="270" r="14" fill="#FF8A00" opacity="0.3" filter="url(#nodeHalo)" />
                )}
                <circle
                  cx="16"
                  cy="270"
                  r={hoveredIndex === 1 ? "11" : "8.5"}
                  fill={hoveredIndex === 1 ? "#FF8A00" : "#050505"}
                  stroke="#FF8A00"
                  strokeWidth="2.2"
                  className="transition-all duration-300"
                />
                <circle
                  cx="16"
                  cy="270"
                  r="3.5"
                  fill={hoveredIndex === 1 ? "#050505" : "#FF8A00"}
                  className="transition-all duration-300"
                />
              </g>

              {/* Node 3: Enterprise Layer-1 Token Architecture */}
              <g
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setHoveredIndex(2)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {hoveredIndex === 2 && (
                  <circle cx="26" cy="455" r="14" fill="#FF8A00" opacity="0.3" filter="url(#nodeHalo)" />
                )}
                <circle
                  cx="26"
                  cy="455"
                  r={hoveredIndex === 2 ? "11" : "8.5"}
                  fill={hoveredIndex === 2 ? "#FF8A00" : "#050505"}
                  stroke="#FF8A00"
                  strokeWidth="2.2"
                  className="transition-all duration-300"
                />
                <circle
                  cx="26"
                  cy="455"
                  r="3.5"
                  fill={hoveredIndex === 2 ? "#050505" : "#FF8A00"}
                  className="transition-all duration-300"
                />
              </g>
            </svg>
          </div>

          {/* ==================================================== */}
          {/* RIGHT PROJECT SHOWCASE: All 3 Visible Without Scroll */}
          {/* ==================================================== */}
          <div className="w-full lg:w-[65%] xl:w-[calc(66%-2.5rem)] flex flex-col gap-3 sm:gap-3.5 justify-between">
            {caseStudies.map((study, index) => {
              const isHovered = hoveredIndex === index;
              const isAnyHovered = hoveredIndex !== null;

              return (
                <div
                  key={study.id}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    filter: isHovered
                      ? "drop-shadow(0 0 20px rgba(255, 138, 0, 0.4)) drop-shadow(0 0 30px rgba(147, 51, 234, 0.3))"
                      : "drop-shadow(0 0 12px rgba(255, 138, 0, 0.16)) drop-shadow(0 0 16px rgba(147, 51, 234, 0.1))",
                    transform: isHovered
                      ? "perspective(1200px) rotateY(-0.5deg) rotateX(0deg) translateX(8px) scale(1.015)"
                      : "perspective(1200px) rotateY(-2deg) rotateX(0.6deg)",
                    transition:
                      "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease, opacity 0.35s ease",
                  }}
                  className={`relative group transition-all duration-400 ${
                    isAnyHovered && !isHovered
                      ? "opacity-60 scale-[0.99]"
                      : "opacity-100"
                  }`}
                >
                  {/* Outer Gradient Border Layer conforming to clip-path */}
                  <div
                    className={`relative p-[1.2px] transition-all duration-400 ${study.clipClass}`}
                    style={{
                      background:
                        "linear-gradient(135deg, #FF8A00 0%, rgba(255, 138, 0, 0.45) 30%, rgba(147, 51, 234, 0.4) 70%, #9333EA 100%)",
                    }}
                  >
                    {/* Inner Card Layer: Compact Height (~165-175px) */}
                    <div
                      className={`relative bg-[#09090D] backdrop-blur-2xl p-4 sm:p-5 lg:py-4 lg:px-6 overflow-hidden min-h-[160px] sm:min-h-[165px] lg:min-h-[170px] flex flex-col justify-between ${study.clipClass}`}
                    >
                      {/* 3D Artwork Illustration positioned on the Right */}
                      <div className="absolute right-0 top-0 bottom-0 w-[42%] sm:w-[40%] pointer-events-none overflow-hidden">
                        <div className="relative w-full h-full">
                          <Image
                            src={study.image}
                            alt={study.name}
                            fill
                            sizes="(max-width: 768px) 45vw, 32vw"
                            className="object-contain object-right-center group-hover:scale-105 transition-transform duration-500 ease-out"
                            priority={index === 0}
                          />
                          {/* Soft Feather Gradient Mask from Left Edge */}
                          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#09090D] via-[#09090D]/80 to-transparent z-10" />
                          <div className="absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-[#09090D]/30 to-transparent z-10" />
                        </div>
                      </div>

                      {/* Card Content (Left Side) */}
                      <div className="relative z-20 max-w-full sm:max-w-[62%] lg:max-w-[64%]">
                        {/* Badges Row */}
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/[0.07] border border-white/10 text-gray-200">
                            {study.category}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#FF8A00]/10 border border-[#FF8A00]/30 text-[#FF8A00]">
                            {study.status}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-base sm:text-lg lg:text-[19px] font-bold text-white tracking-tight leading-tight mb-1 group-hover:text-white transition-colors">
                          {study.name}
                        </h3>

                        {/* Description */}
                        <p className="text-[11px] sm:text-xs text-gray-400 font-normal leading-relaxed mb-2 line-clamp-2 max-w-md">
                          {study.description}
                        </p>

                        {/* Services Chips in ONE clean horizontal row */}
                        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                          <span className="text-[10px] text-gray-500 font-medium tracking-wide">
                            Services:
                          </span>
                          {study.services.map((srv) => (
                            <span
                              key={srv}
                              className="text-[10px] font-medium text-gray-300 px-2 py-0.5 rounded bg-white/[0.04] border border-white/5"
                            >
                              {srv}
                            </span>
                          ))}
                        </div>

                        {/* CTA Link */}
                        <div>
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
    </section>
  );
}
