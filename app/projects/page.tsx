"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projectsData, Project } from "@/data/projects";
import { 
  ArrowUpRight, 
  Layers, 
  ArrowLeft, 
  PhoneCall, 
  Sparkles,
  TrendingUp,
  ShieldCheck
} from "lucide-react";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const categories = [
    "All",
    "Decentralized Finance",
    "Gaming / Metaverse",
    "Infrastructure",
    "AI & DePIN",
    "RWA & Tokenization",
    "Layer-2 & ZK-Rollups",
  ];

  const filteredProjects = selectedCategory === "All"
    ? projectsData
    : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white selection:bg-[#FF7900] selection:text-white">
      {/* 1. Global Navbar */}
      <Navbar />

      <main className="flex-grow pt-28 sm:pt-32 lg:pt-36 pb-20 relative overflow-hidden">
        {/* Background Ambient Glows */}
        <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-[#FF8A00]/5 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-[#FF7900]/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
          
          {/* Back to Home Breadcrumb */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-[#FF7900] transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Page Heading & Hero Info */}
          <div className="max-w-3xl mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF8A00]/10 border border-[#FF8A00]/40 text-[#FF8A00] text-[11px] font-semibold tracking-wider uppercase mb-4 shadow-[0_0_15px_rgba(255,138,0,0.15)]">
              <Layers className="w-3.5 h-3.5 text-[#FF8A00]" />
              <span>Verified Portfolio Showcase</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] mb-4 text-white">
              Real Projects. Strategic Execution. <br />
              <span className="text-[#FF8A00] drop-shadow-[0_0_30px_rgba(255,138,0,0.45)]">
                Measurable Growth.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed max-w-2xl">
              Demonstrating technical precision, institutional token architecture, and high-impact go-to-market execution across the global Web3 ecosystem.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-white/5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-[#FF8A00] text-black shadow-[0_0_15px_rgba(255,138,0,0.4)]"
                      : "bg-[#0E0E0E] text-gray-400 hover:text-white border border-white/10 hover:border-white/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* ==================================================== */}
          {/* 3-COLUMN PROJECTS GRID (Exact Card Design)            */}
          {/* ==================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
            {filteredProjects.map((project) => {
              const isHovered = hoveredCardId === project.id;

              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setHoveredCardId(project.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  style={{
                    filter: isHovered
                      ? "drop-shadow(0 0 5px rgba(255, 138, 0, 0.4)) drop-shadow(0 0 5px rgba(193, 58, 255, 0.4))"
                      : "none",
                    transition: "filter 0.3s ease",
                  }}
                  className="relative group h-full flex flex-col"
                >
                  {/* Layer 1: Sharp 4-Point Parallelogram Gradient Border (Single 1px line) */}
                  <div
                    className="relative p-[1px] portfolio-sharp-parallelogram transition-all duration-300 w-full h-full flex flex-col flex-grow"
                    style={{
                      background: isHovered
                        ? "linear-gradient(135deg, #FF8A00 0%, #FFA834 50%, #FF5500 100%)"
                        : "linear-gradient(135deg, rgba(255, 138, 0, 0.45) 0%, rgba(255, 121, 0, 0.2) 100%)",
                    }}
                  >
                    {/* Layer 2: Inner Dark Black Transparent Card Fill with Sharp Pointed Corners */}
                    <div
                      className={`relative backdrop-blur-2xl portfolio-sharp-parallelogram overflow-hidden w-full h-full flex flex-col justify-between pt-6 pb-5 px-10 sm:px-12 lg:px-11 xl:px-12 transition-colors duration-300 flex-grow ${
                        isHovered ? "bg-[#09090E]/98" : "bg-[#07070A]/95"
                      }`}
                    >
                      {/* Top Section: Badges, 3D Image, Title, Description, Services */}
                      <div>
                        {/* Badges Row - indented clear of top-left diagonal cut */}
                        <div className="flex flex-wrap items-center gap-2 mb-3.5 pl-1">
                          <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-white/[0.07] border border-white/10 text-gray-200">
                            {project.category}
                          </span>
                          <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-[#FF8A00]/10 border border-[#FF8A00]/30 text-[#FF8A00]">
                            {project.status}
                          </span>
                        </div>

                        {/* 3D Visual Feature Showcase */}
                        <div className="relative w-full h-36 sm:h-40 mb-4 flex items-center justify-center">
                          {/* Radial background ambient highlight */}
                          <div className="absolute inset-0 bg-gradient-to-b from-[#FF8A00]/5 via-transparent to-transparent rounded-2xl pointer-events-none" />
                          <div className="relative w-full h-full">
                            <Image
                              src={project.image}
                              alt={project.name}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-contain object-center group-hover:scale-108 transition-transform duration-500 ease-out drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                            />
                          </div>
                        </div>

                        {/* Title - Uniform height across all cards for perfect horizontal alignment */}
                        <h2 className="text-base sm:text-lg lg:text-[18px] font-bold text-white tracking-tight leading-snug line-clamp-2 h-[48px] sm:h-[52px] flex items-center mb-2 group-hover:text-white transition-colors pl-1">
                          {project.name}
                        </h2>

                        {/* Description - Uniform height across all cards */}
                        <p className="text-[11px] sm:text-xs text-gray-400 font-normal leading-relaxed line-clamp-2 h-[34px] sm:h-[38px] flex items-center mb-3 pl-1">
                          {project.description}
                        </p>

                        {/* Services Chips - Uniform height block so 1-line and 2-line chips never misalign cards */}
                        <div className="h-[48px] sm:h-[52px] flex flex-wrap content-start items-center gap-1.5 mb-2 pl-1 overflow-hidden">
                          <span className="text-[10px] text-gray-500 font-medium tracking-wide">
                            Services:
                          </span>
                          {project.services.map((srv) => (
                            <span
                              key={srv}
                              className="text-[10px] font-medium text-gray-300 px-2 py-0.5 bg-white/[0.04] border border-white/5"
                            >
                              {srv}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Footer: Metric & CTA - Perfectly aligned in a single horizontal row */}
                      <div className="pt-3.5 border-t border-white/10 flex items-center justify-between mt-auto pl-1 pr-1">
                        {project.stats ? (
                          <div className="flex flex-col">
                            <span className="text-sm sm:text-base font-extrabold text-[#FF8A00] tracking-tight leading-none">
                              {project.stats.metric}
                            </span>
                            <span className="text-[10px] text-gray-400 font-medium mt-1 leading-none">
                              {project.stats.label}
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-[11px] text-gray-400">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#FF8A00]" />
                            <span>Full Execution</span>
                          </div>
                        )}

                        <a
                          href="https://t.me/Rafikc"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A00] hover:text-[#FFA033] transition-colors group/link"
                        >
                          <span>Discuss Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ==================================================== */}
          {/* BOTTOM CTA BANNER: EXACT HERO CTA STYLE             */}
          {/* ==================================================== */}
          <div className="mt-20 sm:mt-24 rounded-3xl bg-[#09090C] border border-white/10 p-8 sm:p-12 relative overflow-hidden text-center flex flex-col items-center">
            {/* Ambient Backlight */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#FF8A00]/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF8A00]/10 border border-[#FF8A00]/40 text-[#FF8A00] text-[11px] font-semibold tracking-wider uppercase mb-4 shadow-[0_0_15px_rgba(255,138,0,0.15)] relative z-10">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8A00]" />
              <span>Ready To Scale Your Web3 Project?</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4 relative z-10 max-w-xl">
              Accelerate Your Token, Protocol, or Web3 Platform with Listobyte.
            </h2>

            <p className="text-xs sm:text-sm text-gray-400 max-w-lg mb-8 relative z-10">
              Book a strategic consultation with our partners to discuss listing strategies, liquidity architecture, and high-conversion Web3 marketing.
            </p>

            {/* Hero-Style CTA Button */}
            <a
              href="https://calendly.com/rafi-listobyte"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-3 px-8 sm:px-9 py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-sm sm:text-[15px] font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] overflow-hidden group cursor-pointer relative z-10"
            >
              <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />
              <PhoneCall className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 relative z-10" />
              <span className="relative z-10 font-semibold tracking-wide">Schedule Strategy Call</span>
              <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10" />
            </a>
          </div>

        </div>
      </main>

      {/* 2. Global Footer */}
      <Footer />
    </div>
  );
}

