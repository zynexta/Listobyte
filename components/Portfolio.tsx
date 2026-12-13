"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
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
  const totalCards = caseStudies.length; // 6

  // Clone first 3 cards at the end for an infinite upward slide loop
  const displayStudies = [...caseStudies, ...caseStudies.slice(0, 3)];

  const handleNext = useCallback(() => {
    setIsJumping(false);
    setCurrentIndex((prev) => {
      if (prev >= totalCards) {
        return 1;
      }
      return prev + 1;
    });
  }, [totalCards]);

  const handlePrev = useCallback(() => {
    setIsJumping(false);
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return totalCards - 1;
      }
      return prev - 1;
    });
  }, [totalCards]);

  const goToIndex = useCallback((i: number) => {
    setIsJumping(false);
    setCurrentIndex(i);
  }, []);

  // Guaranteed Infinite Jump: When reaching duplicate cards (index >= totalCards),
  // wait 550ms for the slide transition to complete, then silently snap to index 0
  useEffect(() => {
    if (currentIndex >= totalCards) {
      const snapTimer = setTimeout(() => {
        setIsJumping(true);
        setCurrentIndex(0);

        const resetTimer = setTimeout(() => {
          setIsJumping(false);
        }, 50);

        return () => clearTimeout(resetTimer);
      }, 550);

      return () => clearTimeout(snapTimer);
    }
  }, [currentIndex, totalCards]);

  // TransitionEnd helper for fast immediate snap
  const handleTransitionEnd = () => {
    if (currentIndex >= totalCards) {
      setIsJumping(true);
      setCurrentIndex(0);
      setTimeout(() => {
        setIsJumping(false);
      }, 50);
    }
  };

  // Continuous Auto-rotate upwards every 2.2s when not paused
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, 2200);

    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Tab Visibility change listener: Pauses when user switches tab,
  // cleanly snaps to valid index without visual drift when tab becomes active
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsPaused(true);
      } else {
        setIsJumping(true);
        setCurrentIndex((prev) => prev % totalCards);
        setTimeout(() => {
          setIsJumping(false);
          setIsPaused(false);
        }, 60);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [totalCards]);

  // Only pause on desktop devices with an active mouse hover
  // (Prevents mobile touch events from permanently freezing rotation)
  const handleMouseEnter = () => {
    if (typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setIsPaused(true);
    }
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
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
                <a
                  href="https://listobyte.com/portfolio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-xs sm:text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] overflow-hidden group cursor-pointer"
                >
                  {/* Sideways sliding light streak on mouse hover */}
                  <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

                  <LayoutGrid className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 relative z-10" />
                  <span className="relative z-10 font-semibold tracking-wide">Explore Projects</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10" />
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

            {/* Desktop Carousel Navigation Indicators */}
            <div className="hidden lg:flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5">
                {caseStudies.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeDotIndex === i
                        ? "w-7 bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
              <span className="text-[11px] text-gray-400 font-mono ml-2">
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
          <div className="w-full lg:w-[65%] xl:w-[64%] flex flex-col">
            
            {/* Mobile Responsive Showcase Header & Indicator Bar */}
            <div className="flex lg:hidden items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0B0B10]/90 border border-white/10 backdrop-blur-md mb-3 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
              {/* Left: Pulsing Live Indicator */}
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF8A00] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF8A00]"></span>
                </span>
                <span className="text-[11px] font-bold text-white tracking-wider uppercase">
                  Featured Cases
                </span>
              </div>

              {/* Right: Dots, Counter & Auto-Rotating Symbol Badge */}
              <div className="flex items-center gap-2.5">
                {/* Slide Dots */}
                <div className="flex items-center gap-1">
                  {caseStudies.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goToIndex(i)}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        activeDotIndex === i
                          ? "w-4 bg-[#FF8A00] shadow-[0_0_8px_#FF8A00]"
                          : "w-1.5 bg-white/25"
                      }`}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
                
                {/* Numerical Counter */}
                <span className="text-[11px] font-mono font-semibold text-gray-300">
                  0{activeDotIndex + 1}/0{totalCards}
                </span>

                {/* Premium Upward Chevron Symbol Badge */}
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF8A00]/10 border border-[#FF8A00]/40 text-[#FF8A00] shadow-[0_0_10px_rgba(255,138,0,0.2)]">
                  <ChevronUp className="w-3 h-3 animate-bounce stroke-[2.5]" />
                  <span className="text-[10px] font-bold tracking-wider">AUTO</span>
                </div>
              </div>
            </div>

            {/* Carousel Viewport Container */}
            <div
              className="relative overflow-hidden py-1 px-2 sm:px-3"
              style={{
                height: `${3 * CARD_HEIGHT + 2 * CARD_GAP + 8}px`,
              }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onTouchEnd={handleMouseLeave}
            >
              {/* Sliding Track - Moves Upwards Continuously */}
              <div
                className="flex flex-col"
                style={{
                  gap: `${CARD_GAP}px`,
                  transform: `translate3d(0, -${currentIndex * CARD_PITCH}px, 0)`,
                  WebkitTransform: `translate3d(0, -${currentIndex * CARD_PITCH}px, 0)`,
                  willChange: "transform",
                  WebkitBackfaceVisibility: "hidden",
                  backfaceVisibility: "hidden",
                  transition: isJumping
                    ? "none"
                    : "transform 0.55s cubic-bezier(0.25, 1, 0.35, 1), -webkit-transform 0.55s cubic-bezier(0.25, 1, 0.35, 1)",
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
                      }}
                      className="relative group shrink-0"
                    >
                      {/* Layer 1: Slanted Curved Border Background (skewX applied only to background graphic) */}
                      <div
                        className="absolute inset-0 p-[1.5px] portfolio-curved-card rounded-[22px] transition-all duration-300 pointer-events-none overflow-hidden"
                        style={{
                          background: isHovered
                            ? "linear-gradient(135deg, #FF8A00 0%, #FFA834 50%, #FF5500 100%)"
                            : "linear-gradient(135deg, #FF8A00 0%, rgba(255, 138, 0, 0.6) 50%, rgba(255, 121, 0, 0.2) 100%)",
                        }}
                      >
                        <div
                          className={`w-full h-full rounded-[20.5px] transition-colors duration-300 ${
                            isHovered ? "bg-[#0B0B10]" : "bg-[#07070A]"
                          }`}
                        />
                      </div>

                      {/* Layer 2: Card Content & 3D Artwork (COMPLETELY UN-SKEWED, 100% PURE NATIVE VECTOR TEXT) */}
                      <div className="relative z-10 w-full h-full flex items-center justify-between">
                        {/* 3D Artwork Illustration positioned on the Right */}
                        <div className="absolute right-1.5 xs:right-2 sm:right-6 top-1.5 bottom-1.5 sm:top-2 sm:bottom-2 w-[35%] xs:w-[37%] sm:w-[36%] pointer-events-none flex items-center justify-end z-20">
                          <div className="relative w-full h-full">
                            <Image
                              src={study.image}
                              alt={study.name}
                              fill
                              sizes="(max-width: 640px) 35vw, (max-width: 1024px) 32vw, 25vw"
                              className="object-contain object-right-center group-hover:scale-105 transition-transform duration-500 ease-out"
                              priority={idx < 3}
                            />
                          </div>
                        </div>

                        {/* Card Content (Left Side) - Native crisp typography */}
                        <div className="relative z-20 w-[63%] xs:w-[61%] sm:max-w-[62%] lg:max-w-[64%] pl-5 xs:pl-6 sm:pl-9 lg:pl-11 py-3.5 sm:py-4 pr-1 sm:pr-4 flex flex-col justify-between h-full">
                          <div>
                            {/* Badges Row - Clean primary category on mobile, status badge on desktop/tablet */}
                            <div className="flex flex-wrap items-center gap-1.5 mb-1.5 sm:mb-1.5">
                              <span className="px-2.5 py-0.5 text-[10px] sm:text-[10px] font-semibold bg-white/[0.08] border border-white/15 text-white rounded">
                                {study.category}
                              </span>
                              <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] font-semibold bg-[#FF8A00]/15 border border-[#FF8A00]/40 text-[#FFA834] rounded">
                                {study.status}
                              </span>
                            </div>

                            {/* Title - Bigger, bolder, 100% native vector typography */}
                            <h3 className="text-[14px] xs:text-[15.5px] sm:text-base lg:text-[18px] font-bold text-white tracking-tight leading-snug mb-1.5 line-clamp-2">
                              {study.name}
                            </h3>

                            {/* Description - Razor sharp native rendering */}
                            <p className="text-[11px] xs:text-xs sm:text-xs text-gray-200 font-normal leading-relaxed mb-1.5 line-clamp-2">
                              {study.description}
                            </p>

                            {/* Services Chips - Hidden on mobile to keep card clean & spacious, visible on desktop */}
                            <div className="hidden sm:flex flex-wrap items-center gap-1.5">
                              <span className="text-[10px] text-gray-300 font-semibold tracking-wide">
                                Services:
                              </span>
                              {study.services.map((srv) => (
                                <span
                                  key={srv}
                                  className="text-[10px] font-medium text-white px-2 py-0.5 bg-white/[0.08] border border-white/15 rounded"
                                >
                                  {srv}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* CTA Link - Prominent & clean */}
                          <div className="pt-1">
                            <a
                              href="https://t.me/Rafikc"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[11px] xs:text-xs sm:text-xs font-semibold text-[#FF8A00] hover:text-[#FFA033] transition-colors group/link"
                            >
                              <span>Discuss Similar Project</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF8A00] stroke-[2.5] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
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

        </div>
      </div>
    </section>
  );
}
