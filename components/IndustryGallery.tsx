"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { 
  Globe, 
  MapPin, 
  Calendar, 
  ArrowUpRight, 
  ChevronLeft, 
  ChevronRight, 
  X 
} from "lucide-react";

interface IndustryCard {
  id: number;
  location: string;
  event: string;
  title: string;
  src: string;
}

export default function IndustryGallery() {
  const [activeImage, setActiveImage] = useState<IndustryCard | null>(null);
  const [activeDot, setActiveDot] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const cards: IndustryCard[] = [
    {
      id: 1,
      location: "Dubai, UAE",
      event: "Token2049 & Ecosystem Days",
      title: "Global Web3 Summit & Founder Networking",
      src: "/images/presence/dubai-summit.jpg",
    },
    {
      id: 2,
      location: "Bangalore & Delhi Hubs",
      event: "India Web3 TechMeet",
      title: "Smart Contract Developers & AI Engineers",
      src: "/images/presence/devs-meet.jpg",
    },
    {
      id: 3,
      location: "International Stage",
      event: "Crypto Growth Forum",
      title: "Blockchain Leadership & Keynote Sessions",
      src: "/images/presence/keynote-stage.jpg",
    },
    {
      id: 4,
      location: "Singapore & Dubai Hubs",
      event: "Web3 Protocol Partners",
      title: "Decentralized Builders & Exchange Meets",
      src: "/images/presence/builders-meet.jpg",
    },
    {
      id: 5,
      location: "London, UK",
      event: "Web3 Innovation Summit",
      title: "DeFi, RWA & Web3 Infrastructure Forum",
      src: "/images/presence/london-summit.jpg",
    },
  ];

  const scrollPrev = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
    setActiveDot((prev) => (prev > 0 ? prev - 1 : 2));
  };

  const scrollNext = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
    setActiveDot((prev) => (prev < 2 ? prev + 1 : 0));
  };

  return (
    <section id="presence" className="relative py-16 sm:py-20 lg:py-26 bg-[#0A0A0A] border-t border-white/5 overflow-hidden select-none">
      
      {/* ================= BACKGROUND NEON LIGHT WAVES (TOP & BOTTOM) ================= */}
      
      {/* Top Luminous Neon Wave Ribbon */}
      <div className="absolute top-0 left-0 right-0 h-48 sm:h-64 pointer-events-none overflow-hidden z-0">
        <svg
          viewBox="0 0 1440 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="topWaveGlow" x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur1" />
              <feGaussianBlur stdDeviation="22" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="topWaveGrad1" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.85" />
              <stop offset="30%" stopColor="#FFA333" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#FF7900" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#FF9500" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="topWaveGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#FFA033" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF7000" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          
          {/* Deep luminous aura */}
          <path
            d="M-50,140 C220,40 450,210 750,120 C1050,30 1280,180 1500,100"
            stroke="#FF7A00"
            strokeWidth="24"
            strokeOpacity="0.18"
            fill="none"
            filter="url(#topWaveGlow)"
          />
          
          {/* Mid glow wave */}
          <path
            d="M-50,140 C220,40 450,210 750,120 C1050,30 1280,180 1500,100"
            stroke="url(#topWaveGrad2)"
            strokeWidth="7"
            strokeOpacity="0.65"
            fill="none"
            filter="url(#topWaveGlow)"
          />

          {/* Crisp bright core light beam */}
          <path
            d="M-50,140 C220,40 450,210 750,120 C1050,30 1280,180 1500,100"
            stroke="url(#topWaveGrad1)"
            strokeWidth="2"
            fill="none"
          />

          {/* Secondary harmonic ribbon */}
          <path
            d="M-30,165 C260,70 480,230 780,145 C1080,60 1290,195 1480,130"
            stroke="#FF8A00"
            strokeWidth="1.2"
            strokeOpacity="0.4"
            fill="none"
          />
        </svg>
      </div>

      {/* Bottom Luminous Neon Wave Ribbon */}
      <div className="absolute bottom-0 left-0 right-0 h-44 sm:h-56 pointer-events-none overflow-hidden z-0">
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="bottomWaveGlow" x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur1" />
              <feGaussianBlur stdDeviation="22" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="bottomWaveGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.75" />
              <stop offset="35%" stopColor="#FFA033" stopOpacity="0.95" />
              <stop offset="70%" stopColor="#FF8A00" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#FF9E00" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          
          {/* Deep luminous aura */}
          <path
            d="M-50,120 C320,180 540,60 850,140 C1120,200 1320,80 1500,160"
            stroke="#FF7A00"
            strokeWidth="26"
            strokeOpacity="0.16"
            fill="none"
            filter="url(#bottomWaveGlow)"
          />

          {/* Mid glow wave */}
          <path
            d="M-50,120 C320,180 540,60 850,140 C1120,200 1320,80 1500,160"
            stroke="url(#bottomWaveGrad)"
            strokeWidth="6"
            strokeOpacity="0.6"
            fill="none"
            filter="url(#bottomWaveGlow)"
          />

          {/* Core bright beam */}
          <path
            d="M-50,120 C320,180 540,60 850,140 C1120,200 1320,80 1500,160"
            stroke="url(#bottomWaveGrad)"
            strokeWidth="2"
            fill="none"
          />

          {/* Harmonic secondary strand */}
          <path
            d="M-40,95 C300,160 560,40 830,120 C1100,175 1300,65 1480,140"
            stroke="#FF8A00"
            strokeWidth="1.2"
            strokeOpacity="0.4"
            fill="none"
          />
        </svg>
      </div>

      {/* Center Ambient Orange Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[380px] bg-[#FF8A00]/6 blur-[130px] pointer-events-none rounded-full" />

      {/* ================= 1. SECTION HEADER ================= */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 mb-10 sm:mb-12 lg:mb-14">
        
        {/* Badge: GLOBAL FOOTPRINT with Globe icon */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF8A00]/70 bg-[#FF8A00]/5 text-[#FF8A00] text-xs font-semibold tracking-wider uppercase mb-3.5 shadow-[0_0_15px_rgba(255,138,0,0.2)]">
          <Globe className="w-3.5 h-3.5 text-[#FF8A00]" />
          <span>GLOBAL FOOTPRINT</span>
        </div>

        {/* Heading: Our Industry Presence */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white mb-2.5">
          Our Industry <span className="text-[#FF8A00] drop-shadow-[0_0_30px_rgba(255,138,0,0.5)]">Presence</span>
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm md:text-base text-[#9E9E9E] max-w-xl mx-auto font-normal">
          Connecting with the people building the future of Web3.
        </p>

        {/* Small orange horizontal accent line below subtitle */}
        <div className="w-12 h-[3px] bg-[#FF8A00] rounded-full mx-auto mt-3.5 shadow-[0_0_10px_rgba(255,138,0,0.6)]" />
      </div>

      {/* ================= 2. 5 EQUAL-SIZED CARDS ROW WITH NAVIGATION ARROWS ================= */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 relative z-10">
        
        {/* Left Arrow Button */}
        <button
          onClick={scrollPrev}
          aria-label="Previous cards"
          className="hidden md:flex absolute -left-1 sm:left-1 xl:left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/75 hover:bg-[#FF8A00] border border-white/20 hover:border-[#FF8A00] text-white hover:text-black items-center justify-center backdrop-blur-md transition-all duration-200 shadow-[0_0_20px_rgba(0,0,0,0.7)] hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Right Arrow Button */}
        <button
          onClick={scrollNext}
          aria-label="Next cards"
          className="hidden md:flex absolute -right-1 sm:right-1 xl:right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/75 hover:bg-[#FF8A00] border border-white/20 hover:border-[#FF8A00] text-white hover:text-black items-center justify-center backdrop-blur-md transition-all duration-200 shadow-[0_0_20px_rgba(0,0,0,0.7)] hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Cards Grid: 5 equal cards in one row on desktop, scrollable track on mobile */}
        <div
          ref={carouselRef}
          className="flex md:grid md:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4.5 xl:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 pt-1 px-1 scrollbar-none items-stretch"
        >
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => setActiveImage(card)}
              className="group relative snap-center shrink-0 w-[78vw] max-w-[275px] md:w-auto md:max-w-none flex flex-col justify-between rounded-[22px] overflow-hidden bg-[#09090D]/95 border border-[#FF8A00]/80 shadow-[0_0_18px_rgba(255,138,0,0.25)] hover:border-[#FF8A00] hover:shadow-[0_0_35px_rgba(255,138,0,0.5)] hover:-translate-y-1.5 transition-all duration-300 ease-out cursor-pointer p-2.5 pb-3.5"
            >
              {/* Top: Image Container with Rounded Inner Radius */}
              <div className="relative w-full aspect-[16/10.5] rounded-[16px] overflow-hidden bg-black/80">
                <Image
                  src={card.src}
                  alt={card.title}
                  fill
                  priority={card.id <= 2}
                  sizes="(max-width: 768px) 275px, (max-width: 1280px) 20vw, 260px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Bottom: Location, Event, Title & Arrow */}
              <div className="pt-3 px-1 flex flex-col justify-between flex-grow">
                {/* Badges Stack */}
                <div className="flex flex-col gap-1.5 mb-2.5">
                  {/* Location Badge */}
                  <div className="flex items-center">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/80 border border-[#FF8A00]/70 text-[10px] xl:text-[11px] font-semibold text-[#FF8A00] backdrop-blur-md shadow-[0_0_8px_rgba(255,138,0,0.2)]">
                      <MapPin className="w-2.5 h-2.5 xl:w-3 xl:h-3 text-[#FF8A00] shrink-0" />
                      <span className="truncate">{card.location}</span>
                    </span>
                  </div>

                  {/* Event Badge */}
                  <div className="flex items-center">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1A1A22]/90 border border-white/10 text-[10px] xl:text-[11px] text-gray-300 backdrop-blur-md truncate">
                      <Calendar className="w-2.5 h-2.5 xl:w-3 xl:h-3 text-gray-400 shrink-0" />
                      <span className="truncate">{card.event}</span>
                    </span>
                  </div>
                </div>

                {/* Title & Arrow Button Row */}
                <div className="flex items-end justify-between gap-2 pt-2 border-t border-white/10">
                  <h3 className="text-xs sm:text-[12.5px] xl:text-[13px] 2xl:text-[13.5px] font-bold text-white leading-snug line-clamp-2 group-hover:text-[#FFA333] transition-colors">
                    {card.title}
                  </h3>
                  <div className="w-7 h-7 rounded-lg border border-[#FF8A00] bg-black/70 group-hover:bg-[#FF8A00] text-[#FF8A00] group-hover:text-black flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_0_10px_rgba(255,138,0,0.3)]">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= 3. BOTTOM NAVIGATION: 3 PAGINATION INDICATORS ================= */}
        <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10 relative z-20">
          <button
            onClick={() => {
              setActiveDot(0);
              if (carouselRef.current) carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
            }}
            aria-label="Slide 1"
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeDot === 0
                ? "w-6 sm:w-7 h-1.5 bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]"
                : "w-2 h-2 bg-white/25 hover:bg-white/50"
            }`}
          />
          <button
            onClick={() => {
              setActiveDot(1);
              if (carouselRef.current) carouselRef.current.scrollTo({ left: 300, behavior: "smooth" });
            }}
            aria-label="Slide 2"
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeDot === 1
                ? "w-6 sm:w-7 h-1.5 bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]"
                : "w-2 h-2 bg-white/25 hover:bg-white/50"
            }`}
          />
          <button
            onClick={() => {
              setActiveDot(2);
              if (carouselRef.current) carouselRef.current.scrollTo({ left: 600, behavior: "smooth" });
            }}
            aria-label="Slide 3"
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeDot === 2
                ? "w-6 sm:w-7 h-1.5 bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]"
                : "w-2 h-2 bg-white/25 hover:bg-white/50"
            }`}
          />
        </div>

      </div>

      {/* ================= 4. IMAGE PREVIEW MODAL ================= */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#0D0D12] border border-[#FF8A00]/50 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,138,0,0.3)] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 hover:bg-[#FF8A00] text-white hover:text-black border border-white/20 hover:border-[#FF8A00] transition-colors backdrop-blur-md"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-[280px] sm:h-[420px] w-full">
              <Image
                src={activeImage.src}
                alt={activeImage.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5 sm:p-6 bg-[#09090D]">
              <div className="flex items-center gap-2 mb-2 text-[#FF8A00] text-xs font-semibold uppercase">
                <MapPin className="w-3.5 h-3.5 text-[#FF8A00]" />
                <span>{activeImage.location}</span>
                <span>•</span>
                <span>{activeImage.event}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                {activeImage.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                Actively participating, speaking and networking across international blockchain summits, developer hubs, and Web3 ecosystem gatherings.
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}