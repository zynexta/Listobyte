"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, Users, BarChart3, ChevronUp, ChevronDown, LayoutGrid } from "lucide-react";
import { projectsData } from "@/data/projects";

export default function Portfolio() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const CARD_HEIGHT = 182; // px
  const CARD_GAP = 14;     // px
  const CARD_PITCH = CARD_HEIGHT + CARD_GAP; // 196px

  const caseStudies = projectsData;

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
      className="relative py-12 sm:py-16 lg:py-20 bg-[#0A0A0A] border-t border-white/5 text-white overflow-hidden"
    >
      {/* Background ambient lighting matching Services & About */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-[#FF8A00]/5 blur-[120px] pointer-events-none rounded-full" />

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

              {/* Hero-Style CTA Button: Explore Projects */}
              <div className="mb-8">
                <Link
                  href="/projects"
                  className="relative inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-xs sm:text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] overflow-hidden group cursor-pointer"
                >
                  {/* Sideways sliding light streak on mouse hover */}
                  <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

                  <LayoutGrid className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 relative z-10" />
                  <span className="relative z-10 font-semibold tracking-wide">Explore Projects</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10" />
                </Link>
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
            className="w-full lg:w-[65%] xl:w-[64%] relative overflow-hidden py-1 px-2 sm:px-3"
            style={{
              height: `${3 * CARD_HEIGHT + 2 * CARD_GAP + 8}px`, // Comfortable height with padding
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
                        ? "drop-shadow(0 0 10px rgba(255, 138, 0, 0.5)) drop-shadow(0 0 10px rgba(193, 58, 255, 0.35))"
                        : "drop-shadow(0 0 5px rgba(255, 138, 0, 0.2))",
                      transition: "filter 0.3s ease",
                    }}
                    className="relative group shrink-0"
                  >
                    {/* Layer 1: High-Contrast Slanted Gradient Border with Curved Corners */}
                    <div
                      className="relative p-[1.5px] portfolio-curved-card rounded-[22px] transition-all duration-300 w-full h-full overflow-hidden shadow-[0_0_15px_rgba(255,138,0,0.18)]"
                      style={{
                        background: isHovered
                          ? "linear-gradient(135deg, #FF8A00 0%, #FFA834 45%, #D84AFF 100%)"
                          : "linear-gradient(135deg, #FF8A00 0%, rgba(255, 138, 0, 0.85) 45%, #C13AFF 100%)",
                      }}
                    >
                      {/* Layer 2: Inner Dark Black Transparent Card Fill with Smooth Curved Corners */}
                      <div className={`relative backdrop-blur-2xl rounded-[20.5px] overflow-hidden w-full h-full flex flex-col justify-between transition-colors duration-300 ${isHovered ? "bg-[#09090E]/98" : "bg-[#07070A]/95"}`}>
                        
                        {/* 3D Artwork Illustration positioned on the Right (Counter-skewed so it stays upright) */}
                        <div className="absolute right-2 sm:right-6 top-2 bottom-2 w-[38%] sm:w-[36%] pointer-events-none flex items-center justify-end z-20 portfolio-curved-content">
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

                        {/* Card Content (Left Side) - Counter-skewed so text is 100% level and crisp */}
                        <div className="relative z-20 max-w-full sm:max-w-[62%] lg:max-w-[64%] pl-7 sm:pl-9 lg:pl-11 py-3.5 sm:py-4 pr-4 flex flex-col justify-between h-full portfolio-curved-content">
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
