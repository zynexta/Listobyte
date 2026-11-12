"use client";

import { useState } from "react";
import Image from "next/image";
import { Globe, MapPin, ArrowUpRight, X } from "lucide-react";

interface IndustryCard {
  id: number;
  title: string;
  location: string;
  event: string;
  src: string;
  isHero?: boolean;
}

export default function IndustryGallery() {
  const [activeImage, setActiveImage] = useState<IndustryCard | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [activeDot, setActiveDot] = useState(0);

  const cards: IndustryCard[] = [
    {
      id: 1,
      title: "Global Web3 Summit & Founder Networking",
      location: "Dubai, UAE",
      event: "Token2049 & Ecosystem Days",
      src: "/images/presence/dubai-summit.jpg",
      isHero: true,
    },
    {
      id: 2,
      title: "Smart Contract Developers & AI Engineers",
      location: "Bangalore & Delhi Hubs",
      event: "India Web3 Tech Meet",
      src: "/images/presence/devs-meet.jpg",
    },
    {
      id: 3,
      title: "Blockchain Leadership & Keynote Sessions",
      location: "International Stage",
      event: "Crypto Growth Forum",
      src: "/images/presence/keynote-stage.jpg",
    },
    {
      id: 4,
      title: "Decentralized Builders & Exchange Meets",
      location: "Singapore & Dubai Hubs",
      event: "Web3 Protocol Partners",
      src: "/images/presence/builders-meet.jpg",
    },
  ];

  return (
    <section id="presence" className="relative py-14 sm:py-16 lg:py-20 bg-[#000000] overflow-hidden select-none">
      
      {/* ================= 1. SECTION HEADER ================= */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-20 mb-8 sm:mb-10 lg:mb-12">
        
        {/* Badge: GLOBAL FOOTPRINT with Globe icon */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF8500]/70 bg-[#FF8500]/5 text-[#FF8500] text-[11px] font-semibold tracking-wider uppercase mb-3 shadow-[0_0_14px_rgba(255,133,0,0.2)]">
          <Globe className="w-3 h-3 text-[#FF8500]" />
          <span>GLOBAL FOOTPRINT</span>
        </div>

        {/* Heading: Our Industry Presence */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white mb-2">
          Our Industry <span className="text-[#FF8500] drop-shadow-[0_0_30px_rgba(255,133,0,0.45)]">Presence</span>
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm md:text-base text-[#9E9E9E] max-w-xl mx-auto font-normal">
          Connecting with the people building the future of Web3.
        </p>

        {/* Small orange horizontal accent line below subtitle */}
        <div className="w-10 h-[2.5px] bg-[#FF8500] rounded-full mx-auto mt-3 shadow-[0_0_10px_rgba(255,133,0,0.6)]" />
      </div>

      {/* ================= 2. 3D CARD CAROUSEL (Scaled & Perfectly Aligned) ================= */}
      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- DESKTOP & TABLET 3D PERSPECTIVE CAROUSEL --- */}
        <div 
          className="hidden md:flex items-end justify-center pt-4 pb-8"
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="flex items-end justify-center gap-3 lg:gap-4 xl:gap-5 transition-transform duration-500">
            
            {/* CARD 1: Dubai Summit (Largest Hero on Far Left, Thick 3D Orange Edge) */}
            <div
              onMouseEnter={() => setHoveredCard(1)}
              onClick={() => setActiveImage(cards[0])}
              style={{
                transform: hoveredCard === 1
                  ? "perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(40px) scale(1.04)"
                  : "perspective(800px) rotateY(-22deg) rotateX(4deg) translateZ(0px)",
                transformOrigin: "center right",
                transition: "transform 600ms cubic-bezier(0.25, 1, 0.5, 1), box-shadow 600ms, filter 600ms, opacity 600ms",
              }}
              className={`relative w-[330px] lg:w-[370px] xl:w-[400px] h-[235px] lg:h-[260px] xl:h-[280px] rounded-[22px] overflow-hidden cursor-pointer group shrink-0 bg-[#0A0A0A] ${
                hoveredCard === 1
                  ? "z-40 border-[2.5px] border-[#FF8500] shadow-[0_0_45px_rgba(255,133,0,0.85),0_0_80px_rgba(255,133,0,0.4),inset_0_0_15px_rgba(255,133,0,0.2)]"
                  : hoveredCard !== null
                  ? "z-10 opacity-60 brightness-75 border-2 border-[#FF8500]/50 shadow-none"
                  : "z-20 border-[2.5px] border-l-[3.5px] border-[#FF8500] shadow-[0_0_30px_rgba(255,133,0,0.65),0_0_60px_rgba(255,133,0,0.25),inset_2px_0_12px_rgba(255,133,0,0.3)]"
              }`}
            >
              <Image
                src={cards[0].src}
                alt={cards[0].title}
                fill
                priority
                sizes="420px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end z-20">
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/80 border border-[#FF8500]/70 text-[10px] font-medium text-[#FF8500] backdrop-blur-md shadow-[0_0_10px_rgba(255,133,0,0.25)]">
                    <MapPin className="w-3 h-3 text-[#FF8500]" />
                    {cards[0].location}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#1C1C1C]/90 border border-white/10 text-[10px] text-gray-300 backdrop-blur-md">
                    {cards[0].event}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <h3 className="text-sm lg:text-[16px] xl:text-[17px] font-extrabold text-white leading-tight max-w-[280px] lg:max-w-[310px]">
                    {cards[0].title}
                  </h3>
                  <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg border border-[#FF8500] bg-black/70 group-hover:bg-[#FF8500] text-[#FF8500] group-hover:text-black flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_0_10px_rgba(255,133,0,0.3)]">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 2: Developers & AI (Second, Medium-Large, Tilted in Same 3D Direction) */}
            <div
              onMouseEnter={() => setHoveredCard(2)}
              onClick={() => setActiveImage(cards[1])}
              style={{
                transform: hoveredCard === 2
                  ? "perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(40px) scale(1.04)"
                  : "perspective(800px) rotateY(-22deg) rotateX(4deg) translateZ(0px) translateY(-4px)",
                transformOrigin: "center right",
                transition: "transform 600ms cubic-bezier(0.25, 1, 0.5, 1), box-shadow 600ms, filter 600ms, opacity 600ms",
              }}
              className={`relative w-[210px] lg:w-[235px] xl:w-[255px] h-[225px] lg:h-[245px] xl:h-[265px] rounded-[20px] overflow-hidden cursor-pointer group shrink-0 bg-[#0A0A0A] ${
                hoveredCard === 2
                  ? "z-40 border-[2px] border-[#FF8500] shadow-[0_0_40px_rgba(255,133,0,0.85),0_0_70px_rgba(255,133,0,0.3)]"
                  : hoveredCard !== null
                  ? "z-10 opacity-60 brightness-75 border border-[#FF8500]/40 shadow-none"
                  : "z-20 border border-[#FF8500]/80 shadow-[0_0_18px_rgba(255,133,0,0.28)]"
              }`}
            >
              <Image
                src={cards[1].src}
                alt={cards[1].title}
                fill
                sizes="270px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex flex-col justify-end z-20">
                <div className="flex flex-wrap items-center gap-1 mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 border border-[#FF8500]/60 text-[9px] font-medium text-[#FF8500] backdrop-blur-md">
                    <MapPin className="w-2.5 h-2.5 text-[#FF8500]" />
                    {cards[1].location}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-[#1C1C1C]/90 border border-white/10 text-[9px] text-gray-300 backdrop-blur-md">
                    {cards[1].event}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-1.5">
                  <h3 className="text-xs lg:text-[13px] font-bold text-white leading-snug line-clamp-2">
                    {cards[1].title}
                  </h3>
                  <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-md border border-[#FF8500] bg-black/60 group-hover:bg-[#FF8500] text-[#FF8500] group-hover:text-black flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_0_8px_rgba(255,133,0,0.2)]">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 3: Blockchain Leadership (Third, Gradually Smaller, Same 3D Tilt) */}
            <div
              onMouseEnter={() => setHoveredCard(3)}
              onClick={() => setActiveImage(cards[2])}
              style={{
                transform: hoveredCard === 3
                  ? "perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(40px) scale(1.04)"
                  : "perspective(800px) rotateY(-22deg) rotateX(4deg) translateZ(0px) translateY(-8px)",
                transformOrigin: "center right",
                transition: "transform 600ms cubic-bezier(0.25, 1, 0.5, 1), box-shadow 600ms, filter 600ms, opacity 600ms",
              }}
              className={`relative w-[195px] lg:w-[220px] xl:w-[235px] h-[215px] lg:h-[235px] xl:h-[250px] rounded-[20px] overflow-hidden cursor-pointer group shrink-0 bg-[#0A0A0A] ${
                hoveredCard === 3
                  ? "z-40 border-[2px] border-[#FF8500] shadow-[0_0_40px_rgba(255,133,0,0.85),0_0_70px_rgba(255,133,0,0.3)]"
                  : hoveredCard !== null
                  ? "z-10 opacity-60 brightness-75 border border-[#FF8500]/40 shadow-none"
                  : "z-20 border border-[#FF8500]/75 shadow-[0_0_16px_rgba(255,133,0,0.25)]"
              }`}
            >
              <Image
                src={cards[2].src}
                alt={cards[2].title}
                fill
                sizes="250px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex flex-col justify-end z-20">
                <div className="flex flex-wrap items-center gap-1 mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 border border-[#FF8500]/60 text-[9px] font-medium text-[#FF8500] backdrop-blur-md">
                    <MapPin className="w-2.5 h-2.5 text-[#FF8500]" />
                    {cards[2].location}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-[#1C1C1C]/90 border border-white/10 text-[9px] text-gray-300 backdrop-blur-md">
                    {cards[2].event}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-1.5">
                  <h3 className="text-xs lg:text-[13px] font-bold text-white leading-snug line-clamp-2">
                    {cards[2].title}
                  </h3>
                  <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-md border border-[#FF8500] bg-black/60 group-hover:bg-[#FF8500] text-[#FF8500] group-hover:text-black flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_0_8px_rgba(255,133,0,0.2)]">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 4: Decentralized Builders (Fourth / Far Right, Smallest, Same 3D Tilt) */}
            <div
              onMouseEnter={() => setHoveredCard(4)}
              onClick={() => setActiveImage(cards[3])}
              style={{
                transform: hoveredCard === 4
                  ? "perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(40px) scale(1.04)"
                  : "perspective(800px) rotateY(-22deg) rotateX(4deg) translateZ(0px) translateY(-12px)",
                transformOrigin: "center right",
                transition: "transform 600ms cubic-bezier(0.25, 1, 0.5, 1), box-shadow 600ms, filter 600ms, opacity 600ms",
              }}
              className={`relative w-[180px] lg:w-[200px] xl:w-[215px] h-[205px] lg:h-[225px] xl:h-[238px] rounded-[20px] overflow-hidden cursor-pointer group shrink-0 bg-[#0A0A0A] ${
                hoveredCard === 4
                  ? "z-40 border-[2px] border-[#FF8500] shadow-[0_0_40px_rgba(255,133,0,0.85),0_0_70px_rgba(255,133,0,0.3)]"
                  : hoveredCard !== null
                  ? "z-10 opacity-60 brightness-75 border border-[#FF8500]/40 shadow-none"
                  : "z-20 border border-[#FF8500]/70 shadow-[0_0_14px_rgba(255,133,0,0.22)]"
              }`}
            >
              <Image
                src={cards[3].src}
                alt={cards[3].title}
                fill
                sizes="230px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex flex-col justify-end z-20">
                <div className="flex flex-wrap items-center gap-1 mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 border border-[#FF8500]/60 text-[9px] font-medium text-[#FF8500] backdrop-blur-md">
                    <MapPin className="w-2.5 h-2.5 text-[#FF8500]" />
                    {cards[3].location}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-[#1C1C1C]/90 border border-white/10 text-[9px] text-gray-300 backdrop-blur-md">
                    {cards[3].event}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-1.5">
                  <h3 className="text-xs lg:text-[13px] font-bold text-white leading-snug line-clamp-2">
                    {cards[3].title}
                  </h3>
                  <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-md border border-[#FF8500] bg-black/60 group-hover:bg-[#FF8500] text-[#FF8500] group-hover:text-black flex items-center justify-center shrink-0 transition-all duration-300 shadow-[0_0_8px_rgba(255,133,0,0.2)]">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* --- MOBILE VIEW (< 768px): Smooth Responsive Swipeable Carousel --- */}
        <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-3.5 px-4 pb-6 pt-2 scrollbar-none">
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => setActiveImage(card)}
              className={`snap-center shrink-0 rounded-2xl overflow-hidden relative cursor-pointer bg-[#0A0A0A] ${
                card.isHero
                  ? "w-[82vw] max-w-[320px] h-[260px] border-2 border-[#FF8500] shadow-[0_0_22px_rgba(255,133,0,0.4)]"
                  : "w-[72vw] max-w-[260px] h-[245px] border border-[#FF8500]/60 shadow-[0_0_14px_rgba(255,133,0,0.2)]"
              }`}
            >
              <Image
                src={card.src}
                alt={card.title}
                fill
                sizes="320px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col justify-end">
                <div className="flex flex-wrap items-center gap-1 mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/80 border border-[#FF8500]/60 text-[9px] font-medium text-[#FF8500]">
                    <MapPin className="w-2.5 h-2.5" />
                    {card.location}
                  </span>
                  <span className="text-[9px] text-gray-300 bg-[#1C1C1C]/90 px-2 py-0.5 rounded-full border border-white/10">
                    {card.event}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-1.5">
                  <h3 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2">
                    {card.title}
                  </h3>
                  <div className="w-6 h-6 rounded-md border border-[#FF8500] bg-black/60 text-[#FF8500] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= 3. GLOSS-FLOOR ORANGE AMBIENT REFLECTION ================= */}
        <div className="relative w-full flex items-center justify-start pointer-events-none -mt-2 sm:-mt-4">
          {/* Intense concentrated reflection pool under Card 1 (Dubai Hero Card) on left */}
          <div className="w-[380px] lg:w-[460px] h-[45px] lg:h-[60px] bg-[#FF8500]/28 blur-2xl rounded-full translate-x-4 lg:translate-x-8" />
          {/* Subtle softer ambient reflection across remaining floor */}
          <div className="w-[600px] lg:w-[720px] h-[35px] lg:h-[50px] bg-gradient-to-r from-[#FF8500]/15 via-[#FF8500]/8 to-transparent blur-3xl rounded-full -ml-16" />
        </div>

        {/* ================= 4. BOTTOM NAVIGATION: 3 CAROUSEL PAGINATION DOTS ================= */}
        <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8 relative z-20">
          <button
            onClick={() => setActiveDot(0)}
            aria-label="Slide 1"
            className={`transition-all duration-300 rounded-full ${
              activeDot === 0
                ? "w-2.5 h-2.5 bg-[#FF8500] shadow-[0_0_10px_#FF8500]"
                : "w-2 h-2 bg-white/25 hover:bg-white/50"
            }`}
          />
          <button
            onClick={() => setActiveDot(1)}
            aria-label="Slide 2"
            className={`transition-all duration-300 rounded-full ${
              activeDot === 1
                ? "w-2.5 h-2.5 bg-[#FF8500] shadow-[0_0_10px_#FF8500]"
                : "w-2 h-2 bg-white/25 hover:bg-white/50"
            }`}
          />
          <button
            onClick={() => setActiveDot(2)}
            aria-label="Slide 3"
            className={`transition-all duration-300 rounded-full ${
              activeDot === 2
                ? "w-2.5 h-2.5 bg-[#FF8500] shadow-[0_0_10px_#FF8500]"
                : "w-2 h-2 bg-white/25 hover:bg-white/50"
            }`}
          />
        </div>

      </div>

      {/* ================= 5. INTERACTIVE IMAGE PREVIEW MODAL ================= */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#101010] border border-[#FF8500]/40 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(255,133,0,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 hover:bg-black text-white hover:text-[#FF8500] transition-colors"
              aria-label="Close image preview"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative h-[320px] sm:h-[460px] w-full">
              <Image
                src={activeImage.src}
                alt={activeImage.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6 bg-[#0E0E0E]">
              <div className="flex items-center gap-2 mb-2 text-[#FF8500] text-xs font-semibold uppercase">
                <MapPin className="w-3.5 h-3.5 text-[#FF8500]" />
                <span>{activeImage.location}</span>
                <span>•</span>
                <span>{activeImage.event}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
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
