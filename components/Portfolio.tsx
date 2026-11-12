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
  ];

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-[#050505] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#FF8A00]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-[#9333EA]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-8">
          
          {/* Left Column: Heading, Stats, CTA */}
          <div className="w-full lg:w-[42%] flex flex-col justify-between">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF8A00]/10 border border-[#FF8A00]/30 text-[#FF8A00] text-xs font-semibold tracking-wider uppercase mb-6 shadow-[0_0_15px_rgba(255,138,0,0.1)]">
                <Layers className="w-3.5 h-3.5 text-[#FF8A00]" />
                <span>Proven Execution</span>
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white tracking-tight leading-[1.15] mb-5">
                Real Projects. <br />
                Strategic Execution. <br />
                <span className="text-[#FF8A00] drop-shadow-[0_0_30px_rgba(255,138,0,0.4)]">
                  Measurable Growth.
                </span>
              </h2>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-gray-400 font-normal leading-relaxed mb-10 max-w-lg">
                Demonstrating technical precision, strategic positioning, and scalable growth delivery across Web3 initiatives.
              </p>

              {/* Three Stat Cards */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-10 max-w-lg">
                <div className="bg-[#0B0B0E]/90 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col items-start hover:border-[#FF8A00]/40 transition-colors shadow-lg">
                  <Layers className="w-5 h-5 text-[#FF8A00] mb-3" />
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">20+</span>
                  <span className="text-xs text-gray-400 mt-1 font-medium">Projects Delivered</span>
                </div>
                <div className="bg-[#0B0B0E]/90 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col items-start hover:border-[#FF8A00]/40 transition-colors shadow-lg">
                  <Users className="w-5 h-5 text-[#FF8A00] mb-3" />
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">10+</span>
                  <span className="text-xs text-gray-400 mt-1 font-medium">Web3 Verticals</span>
                </div>
                <div className="bg-[#0B0B0E]/90 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col items-start hover:border-[#FF8A00]/40 transition-colors shadow-lg">
                  <BarChart3 className="w-5 h-5 text-[#FF8A00] mb-3" />
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">100%</span>
                  <span className="text-xs text-gray-400 mt-1 font-medium">Execution Focused</span>
                </div>
              </div>
            </div>

            {/* Outlined Pill CTA */}
            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[#FF8A00]/60 hover:border-[#FF8A00] bg-[#FF8A00]/5 hover:bg-[#FF8A00]/15 text-white text-sm font-semibold transition-all duration-300 group shadow-[0_0_20px_rgba(255,138,0,0.15)] hover:shadow-[0_0_30px_rgba(255,138,0,0.35)]"
              >
                <span>Structured Client & Protocol Cases</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF8A00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Curved Neural Spine (Desktop) */}
          <div className="hidden xl:flex flex-col items-center justify-between w-8 relative self-stretch py-12">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 32 680"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="spineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#FF8A00" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FF8A00" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <path
                d="M 16 80 Q 28 210 16 340 Q 4 470 16 600"
                fill="none"
                stroke="url(#spineGrad)"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            </svg>

            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="relative z-10 my-auto cursor-pointer transition-transform duration-300"
                style={{
                  transform: hoveredIndex === idx ? "scale(1.3)" : "scale(1)",
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`absolute -inset-2.5 rounded-full bg-[#FF8A00]/30 blur-sm transition-opacity duration-300 ${
                    hoveredIndex === idx ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div
                  className={`w-5 h-5 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                    hoveredIndex === idx
                      ? "border-[#FF8A00] bg-[#FF8A00] shadow-[0_0_16px_#FF8A00]"
                      : "border-[#FF8A00] bg-[#050505]"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      hoveredIndex === idx ? "bg-black" : "bg-[#FF8A00]"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: 3 Horizontal Showcase Cards */}
          <div className="w-full lg:w-[54%] flex flex-col gap-6">
            {caseStudies.map((study, index) => {
              const isHovered = hoveredIndex === index;
              const isAnyHovered = hoveredIndex !== null;

              return (
                <div
                  key={study.id}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    transform: isHovered
                      ? "perspective(1200px) rotateY(-0.5deg) rotateX(0deg) translateX(8px) scale(1.02)"
                      : "perspective(1200px) rotateY(-2.5deg) rotateX(0.8deg)",
                    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className={`relative group rounded-[26px] p-[1.5px] transition-all duration-500 ${
                    isAnyHovered && !isHovered
                      ? "opacity-65 scale-[0.985]"
                      : "opacity-100"
                  }`}
                >
                  {/* Neon Gradient Border: Orange (left) to Purple (right) */}
                  <div
                    className={`absolute inset-0 rounded-[26px] bg-gradient-to-r from-[#FF8A00] via-[#FF8A00]/50 to-[#9333EA] transition-all duration-500 ${
                      isHovered
                        ? "opacity-100 shadow-[0_0_35px_rgba(255,138,0,0.3),0_0_40px_rgba(147,51,234,0.25)]"
                        : "opacity-75"
                    }`}
                  />

                  {/* Inner Card Container */}
                  <div className="relative bg-[#0B0B0E]/95 backdrop-blur-xl rounded-[24.5px] p-6 sm:p-7 overflow-hidden min-h-[220px] flex flex-col justify-between border border-white/5">
                    
                    {/* 3D Artwork on Right */}
                    <div className="absolute right-0 top-0 bottom-0 w-[55%] sm:w-[48%] pointer-events-none overflow-hidden rounded-r-[24px]">
                      <div className="relative w-full h-full">
                        <Image
                          src={study.image}
                          alt={study.name}
                          fill
                          sizes="(max-width: 768px) 50vw, 35vw"
                          className="object-contain object-right-center group-hover:scale-105 transition-transform duration-500 ease-out"
                          priority={index === 0}
                        />
                        {/* Soft Feather Gradient Mask from Left */}
                        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0B0B0E] via-[#0B0B0E]/80 to-transparent z-10" />
                        <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#0B0B0E]/30 to-transparent z-10" />
                      </div>
                    </div>

                    {/* Card Left Content */}
                    <div className="relative z-20 max-w-full sm:max-w-[58%]">
                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/[0.06] border border-white/10 text-gray-200">
                          {study.category}
                        </span>
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FF8A00]/10 border border-[#FF8A00]/30 text-[#FF8A00]">
                          {study.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-2 group-hover:text-white transition-colors">
                        {study.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-[13px] text-gray-400 font-normal leading-relaxed mb-4 line-clamp-2">
                        {study.description}
                      </p>

                      {/* Services Chips */}
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-4">
                        <span className="text-[11px] text-gray-500 font-medium">
                          Services:
                        </span>
                        {study.services.map((srv) => (
                          <span
                            key={srv}
                            className="text-[11px] font-medium text-gray-300 px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/5"
                          >
                            {srv}
                          </span>
                        ))}
                      </div>

                      {/* Discuss Similar Project CTA */}
                      <div>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FF8A00] hover:text-[#FFA033] transition-colors group/link"
                        >
                          <span>Discuss Similar Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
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
