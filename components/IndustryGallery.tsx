"use client";

import { useState } from "react";
import Image from "next/image";
import { Globe, MapPin, Calendar, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";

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
      event: "India Web3 Tech Meet",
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

  return (
    <section id="presence" className="relative py-16 sm:py-20 lg:py-24 bg-[#000000] overflow-hidden select-none">
      
      {/* ================= 1. SECTION HEADER ================= */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-20 mb-10 sm:mb-12 lg:mb-14">
        
        {/* Badge: GLOBAL FOOTPRINT with Globe icon */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF8500]/70 bg-[#FF8500]/5 text-[#FF8500] text-xs font-semibold tracking-wider uppercase mb-3.5 shadow-[0_0_15px_rgba(255,133,0,0.2)]">
          <Globe className="w-3.5 h-3.5 text-[#FF8500]" />
          <span>GLOBAL FOOTPRINT</span>
        </div>

        {/* Heading: Our Industry Presence */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white mb-2.5">
          Our Industry <span className="text-[#FF8500] drop-shadow-[0_0_30px_rgba(255,133,0,0.45)]">Presence</span>
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm md:text-base text-[#9E9E9E] max-w-xl mx-auto font-normal">
          Connecting with the people building the future of Web3.
        </p>

        {/* Small orange horizontal accent line below subtitle */}
        <div className="w-12 h-[3px] bg-[#FF8500] rounded-full mx-auto mt-3.5 shadow-[0_0_10px_rgba(255,133,0,0.5)]" />
      </div>

      {/* ================= 2. 5 EQUAL-SIZED CARDS IN ONE ROW ================= */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- DESKTOP & TABLET: 5 SLANTED CARDS IN ONE ROW WITH SIDE NAVIGATION --- */}
        <div className="relative">
          {/* Circular Left Arrow Button (as shown in design) */}
          <button
            type="button"
            onClick={() => setActiveDot((prev) => (prev > 0 ? prev - 1 : 2))}
            aria-label="Previous"
            className="hidden xl:flex absolute -left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20 bg-black/80 hover:border-[#FF8A00] text-gray-300 hover:text-[#FF8A00] items-center justify-center transition-all shadow-[0_0_15px_rgba(0,0,0,0.8)] backdrop-blur-md cursor-pointer hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* 5 Slanted Cards Grid */}
          <div className="hidden md:grid md:grid-cols-3 xl:grid-cols-5 gap-3.5 lg:gap-4 xl:gap-4.5 items-stretch px-1">
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => setActiveImage(card)}
                className="industry-slanted-card group relative flex flex-col justify-between rounded-[22px] overflow-hidden bg-[#0A0A0A] border border-[#FF8A00]/70 hover:border-[#FF8A00] shadow-[0_0_16px_rgba(255,138,0,0.2)] hover:shadow-[0_0_35px_rgba(255,138,0,0.5)] hover:-translate-y-2 transition-all duration-300 ease-out cursor-pointer"
              >
                {/* Top Half: Slanted Photo Container */}
                <div className="relative w-full aspect-[16/11] overflow-hidden bg-black/60">
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    priority={card.id <= 2}
                    sizes="(max-width: 1280px) 33vw, 20vw"
                    className="object-cover scale-110 industry-slanted-content transition-transform duration-500 group-hover:scale-120"
                  />
                  {/* Subtle bottom fade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent pointer-events-none" />
                </div>

                {/* Bottom Half: Badges & Content (Counter-skewed so text is 100% upright & clear) */}
                <div className="p-4 sm:p-4.5 lg:p-5 flex flex-col justify-between flex-grow industry-slanted-content">
                  {/* Badges Row */}
                  <div className="flex flex-col gap-1.5 mb-3.5">
                    <div className="flex items-center">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/80 border border-[#FF8A00]/70 text-[10px] xl:text-[11px] font-medium text-[#FF8A00] backdrop-blur-md shadow-[0_0_8px_rgba(255,138,0,0.25)]">
                        <MapPin className="w-2.5 h-2.5 xl:w-3 xl:h-3 text-[#FF8A00] shrink-0" />
                        <span className="truncate">{card.location}</span>
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#16161A]/90 border border-white/10 text-[10px] xl:text-[11px] text-gray-300 backdrop-blur-md truncate">
                        <Calendar className="w-2.5 h-2.5 xl:w-3 xl:h-3 text-gray-400 shrink-0" />
                        <span className="truncate">{card.event}</span>
                      </span>
                    </div>
                  </div>

                  {/* Title & Arrow Button Row */}
                  <div className="flex items-end justify-between gap-2 pt-2 border-t border-white/10">
                    <h3 className="text-xs sm:text-[13px] xl:text-[13.5px] 2xl:text-[14px] font-bold text-white leading-snug line-clamp-2 group-hover:text-gray-100 transition-colors">
                      {card.title}
                    </h3>
                    <div className="w-7 h-7 rounded-lg border border-[#FF8A00] bg-black/60 group-hover:bg-[#FF8A00] text-[#FF8A00] group-hover:text-black flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_0_8px_rgba(255,138,0,0.3)]">
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Circular Right Arrow Button (as shown in design) */}
          <button
            type="button"
            onClick={() => setActiveDot((prev) => (prev < 2 ? prev + 1 : 0))}
            aria-label="Next"
            className="hidden xl:flex absolute -right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20 bg-black/80 hover:border-[#FF8A00] text-gray-300 hover:text-[#FF8A00] items-center justify-center transition-all shadow-[0_0_15px_rgba(0,0,0,0.8)] backdrop-blur-md cursor-pointer hover:scale-105"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* --- MOBILE: SWIPEABLE HORIZONTAL CAROUSEL WITH SLANTED CARDS --- */}
        <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 px-3 pb-6 pt-2 scrollbar-none">
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => setActiveImage(card)}
              className="industry-slanted-card snap-center shrink-0 w-[80vw] max-w-[285px] rounded-[20px] overflow-hidden bg-[#0A0A0A] border border-[#FF8A00]/70 shadow-[0_0_15px_rgba(255,138,0,0.25)] flex flex-col justify-between cursor-pointer active:scale-[0.98] transition-transform"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-black/60">
                <Image
                  src={card.src}
                  alt={card.title}
                  fill
                  sizes="285px"
                  className="object-cover scale-110 industry-slanted-content"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent pointer-events-none" />
              </div>

              <div className="p-4 flex flex-col justify-between flex-grow industry-slanted-content">
                <div className="flex flex-col gap-1.5 mb-3">
                  <div className="flex items-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/80 border border-[#FF8A00]/70 text-[10px] font-medium text-[#FF8A00]">
                      <MapPin className="w-2.5 h-2.5 text-[#FF8A00] shrink-0" />
                      <span>{card.location}</span>
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#16161A]/90 border border-white/10 text-[10px] text-gray-300">
                      <Calendar className="w-2.5 h-2.5 text-gray-400 shrink-0" />
                      <span>{card.event}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2 pt-1 border-t border-white/5">
                  <h3 className="text-xs font-bold text-white leading-snug line-clamp-2">
                    {card.title}
                  </h3>
                  <div className="w-6 h-6 rounded-md border border-[#FF8A00] bg-black/60 text-[#FF8A00] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= 3. BOTTOM NAVIGATION: 3 PAGINATION DOTS (PILL STYLE) ================= */}
        <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10 relative z-20">
          <button
            onClick={() => setActiveDot(0)}
            aria-label="Slide 1"
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeDot === 0
                ? "w-6 h-2 bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]"
                : "w-2 h-2 bg-white/25 hover:bg-white/50"
            }`}
          />
          <button
            onClick={() => setActiveDot(1)}
            aria-label="Slide 2"
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeDot === 1
                ? "w-6 h-2 bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]"
                : "w-2 h-2 bg-white/25 hover:bg-white/50"
            }`}
          />
          <button
            onClick={() => setActiveDot(2)}
            aria-label="Slide 3"
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeDot === 2
                ? "w-6 h-2 bg-[#FF8A00] shadow-[0_0_10px_#FF8A00]"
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
            className="relative max-w-3xl w-full bg-[#101010] border border-[#FF8500]/40 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(255,133,0,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 hover:bg-black text-white hover:text-[#FF8500] transition-colors"
              aria-label="Close image preview"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative h-[280px] sm:h-[420px] w-full">
              <Image
                src={activeImage.src}
                alt={activeImage.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 bg-[#0A0A0A]">
              <div className="flex items-center gap-2 mb-2 text-[#FF8500] text-xs font-semibold uppercase">
                <MapPin className="w-3.5 h-3.5 text-[#FF8500]" />
                <span>{activeImage.location}</span>
                <span>•</span>
                <span>{activeImage.event}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                {activeImage.title}
              </h3>
              <p className="text-sm text-gray-400">
                Actively participating, speaking and networking across international blockchain summits, developer hubs, and Web3 ecosystem gatherings.
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
