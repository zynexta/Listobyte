"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Home,
  User,
  Layers,
  ChevronDown, 
  LayoutGrid,
  FileText,
  Boxes,
  Mail,
  ArrowUpRight, 
  Menu, 
  X 
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeTooltip, setActiveTooltip] = useState<"services" | "contact" | null>(null);

  // Close mobile tooltips on outside touch or click
  useEffect(() => {
    if (!activeTooltip) return;
    const handleOutsideClick = (e: MouseEvent) => {
      setActiveTooltip(null);
    };
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, [activeTooltip]);

  const handleMobileControlClick = (
    control: "services" | "contact",
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    // On touch devices (no hover pointer), first tap shows the tooltip, second tap navigates
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      if (activeTooltip !== control) {
        e.preventDefault();
        e.stopPropagation();
        setActiveTooltip(control);
        return;
      }
    }
    setActiveTooltip(null);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track current section for active navigation indicator
      const sections = ["home", "about", "services", "portfolio", "insights", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
      if (window.scrollY < 100) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#000000]/95 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-transparent py-4 lg:py-5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between">
          
          {/* ================= 1. LEFT: LOGO & VERTICAL DIVIDER ================= */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-8 h-8 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/brand/icon.PNG"
                  alt="Listobyte Icon"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-gray-100 transition-colors">
                Listobyte
              </span>
            </Link>

            {/* Subtle Vertical Divider Bar */}
            <div className="hidden lg:block h-5 w-[1px] bg-white/20 ml-6 mr-1" />
          </div>

          {/* ================= 2. CENTER: GLASS CONTAINER WITH SQUARED-ROUNDED CARDS ================= */}
          <nav className="hidden lg:flex items-center rounded-2xl bg-[#080808]/80 backdrop-blur-2xl border border-white/10 p-1.5 gap-1.5 shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
            
            {/* Card 1: Home (Active state: exact border radius matching CTA buttons, NO underline) */}
            <Link
              href="/"
              onClick={() => setActiveSection("home")}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                activeSection === "home"
                  ? "bg-[#FF7900]/12 text-[#FF7900] border border-[#FF7900]/80 shadow-[0_0_15px_rgba(255,121,0,0.22)]"
                  : "bg-[#141414]/70 text-gray-300 hover:text-white border border-white/5 hover:border-white/20 hover:bg-[#1C1C1C] hover:-translate-y-0.5"
              }`}
            >
              <Home className={`w-3.5 h-3.5 ${activeSection === "home" ? "text-[#FF7900]" : "text-gray-400"}`} />
              <span>Home</span>
            </Link>

            {/* Card 2: About Us (Matching rounded-xl border radius) */}
            <a
              href="/#about"
              onClick={() => setActiveSection("about")}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 group ${
                activeSection === "about"
                  ? "bg-[#FF7900]/12 text-[#FF7900] border border-[#FF7900]/80 shadow-[0_0_15px_rgba(255,121,0,0.22)]"
                  : "bg-[#141414]/70 text-white hover:text-white border border-white/5 hover:border-white/20 hover:border-[#FF7900]/40 hover:bg-[#1C1C1C] hover:-translate-y-0.5"
              }`}
            >
              <User className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
              <span>About Us</span>
            </a>

            {/* Card 3: Services with Dropdown Indicator */}
            <div 
              className="relative group"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <a
                href="/#services"
                onClick={() => setActiveSection("services")}
                className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  activeSection === "services"
                    ? "bg-[#FF7900]/12 text-[#FF7900] border border-[#FF7900]/80 shadow-[0_0_15px_rgba(255,121,0,0.22)]"
                    : "bg-[#141414]/70 text-white hover:text-white border border-white/5 hover:border-white/20 hover:border-[#FF7900]/40 hover:bg-[#1C1C1C] hover:-translate-y-0.5"
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
                <span>Services</span>
                <ChevronDown className={`w-3 h-3 text-gray-400 group-hover:text-[#FF7900] transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
              </a>

              {/* Glass Dropdown Menu */}
              <div 
                className={`absolute top-full left-0 mt-2 w-64 p-2 bg-[#0C0C0C]/95 border border-white/10 rounded-xl shadow-2xl backdrop-blur-2xl transition-all duration-200 ${
                  servicesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2 pointer-events-none"
                }`}
              >
                <Link
                  href="/services/crypto-web3-marketing"
                  onClick={() => setServicesOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Crypto & Web3 Marketing
                </Link>
                <Link
                  href="/services/cex-dex-listing-support"
                  onClick={() => setServicesOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  CEX & DEX Listing Support
                </Link>
                <Link
                  href="/services/blockchain-smart-contract-development"
                  onClick={() => setServicesOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Blockchain & Smart Contracts
                </Link>
                <Link
                  href="/services/market-making-liquidity-solutions"
                  onClick={() => setServicesOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Market Making & Liquidity
                </Link>
                <Link
                  href="/services/token-development-consulting"
                  onClick={() => setServicesOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Token Development & Consulting
                </Link>
                <Link
                  href="/services/web3-branding-pr"
                  onClick={() => setServicesOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Web3 Branding & PR
                </Link>
              </div>
            </div>

            {/* Card 4: Portfolio */}
            <a
              href="/#portfolio"
              onClick={() => setActiveSection("portfolio")}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 group ${
                activeSection === "portfolio"
                  ? "bg-[#FF7900]/12 text-[#FF7900] border border-[#FF7900]/80 shadow-[0_0_15px_rgba(255,121,0,0.22)]"
                  : "bg-[#141414]/70 text-white hover:text-white border border-white/5 hover:border-white/20 hover:border-[#FF7900]/40 hover:bg-[#1C1C1C] hover:-translate-y-0.5"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
              <span>Portfolio</span>
            </a>

            {/* Card 5: Blog */}
            <a
              href="/#insights"
              onClick={() => setActiveSection("insights")}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 group ${
                activeSection === "insights"
                  ? "bg-[#FF7900]/12 text-[#FF7900] border border-[#FF7900]/80 shadow-[0_0_15px_rgba(255,121,0,0.22)]"
                  : "bg-[#141414]/70 text-white hover:text-white border border-white/5 hover:border-white/20 hover:border-[#FF7900]/40 hover:bg-[#1C1C1C] hover:-translate-y-0.5"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
              <span>Blog</span>
            </a>

          </nav>

          {/* ================= 3. RIGHT: CTA BUTTONS (Uniform Width & Increased Height) ================= */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* CTA Button 1: Explore Services */}
            <a
              href="/#services"
              className="relative inline-flex items-center justify-center w-[166px] xl:w-[174px] h-[42px] xl:h-[44px] p-[1px] rounded-xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(255,121,0,0.18)] hover:shadow-[0_0_30px_rgba(255,121,0,0.45)] shrink-0"
            >
              {/* Continuous rotating orange border streak */}
              <div className="border-beam-streak opacity-90 group-hover:opacity-100 transition-opacity" />

              {/* Static subtle outline fallback */}
              <div className="absolute inset-0 rounded-xl border border-[#FF7900]/30 group-hover:border-[#FF7900]/70 transition-colors pointer-events-none" />

              {/* Inner Dark Glass Card */}
              <div className="relative z-10 w-full h-full rounded-[11px] bg-[#0A0A0A]/90 hover:bg-[#111111]/90 backdrop-blur-xl px-3.5 xl:px-4 flex items-center justify-between transition-all overflow-hidden">
                {/* Internal warm wave & shimmer */}
                <div className="interior-light-wave" />
                <div className="interior-light-shimmer" />

                {/* Sideways sliding light streak on mouse hover */}
                <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none z-10" />

                {/* Left: Icon & Label */}
                <div className="flex items-center gap-2 relative z-20">
                  <Boxes className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span className="text-white text-xs font-semibold tracking-wide">
                    Explore Services
                  </span>
                </div>

                {/* Right: Arrow */}
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7900] stroke-[2.5] relative z-20 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
              </div>
            </a>

            {/* CTA Button 2: Contact Us (Same width & height as Button 1) */}
            <a
              href="/#contact"
              className="relative inline-flex items-center justify-center w-[166px] xl:w-[174px] h-[42px] xl:h-[44px] p-[1px] rounded-xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] shadow-[0_0_20px_rgba(255,121,0,0.18)] hover:shadow-[0_0_30px_rgba(255,121,0,0.45)] shrink-0"
            >
              {/* Continuous rotating orange border streak */}
              <div className="border-beam-streak opacity-90 group-hover:opacity-100 transition-opacity" />

              {/* Static subtle outline fallback */}
              <div className="absolute inset-0 rounded-xl border border-[#FF7900]/30 group-hover:border-[#FF7900]/70 transition-colors pointer-events-none" />

              {/* Inner Dark Glass Card */}
              <div className="relative z-10 w-full h-full rounded-[11px] bg-[#0A0A0A]/90 hover:bg-[#111111]/90 backdrop-blur-xl px-3.5 xl:px-4 flex items-center justify-between transition-all overflow-hidden">
                {/* Internal warm wave & shimmer */}
                <div className="interior-light-wave" />
                <div className="interior-light-shimmer" />

                {/* Sideways sliding light streak on mouse hover */}
                <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none z-10" />

                {/* Left: Icon & Label */}
                <div className="flex items-center gap-2 relative z-20">
                  <Mail className="w-4 h-4 text-[#FF7900] transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span className="text-white text-xs font-semibold tracking-wide">
                    Contact Us
                  </span>
                </div>

                {/* Right: Arrow */}
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7900] stroke-[2.5] relative z-20 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0" />
              </div>
            </a>

          </div>

          {/* ================= MOBILE / TABLET 3 COMPACT CONTROLS ================= */}
          <div className="flex lg:hidden items-center gap-2 xs:gap-2.5 sm:gap-3">
            
            {/* Control 1: Explore Services */}
            <div className="relative group">
              <a
                href="/#services"
                onClick={(e) => handleMobileControlClick("services", e)}
                className="w-10 h-10 xs:w-[42px] xs:h-[42px] rounded-xl sm:rounded-2xl bg-[#0B0B0E]/90 hover:bg-[#15151A] border border-[#FF8A00] shadow-[0_0_12px_rgba(255,138,0,0.3)] hover:shadow-[0_0_20px_rgba(255,138,0,0.55)] flex items-center justify-center text-white transition-all duration-300 active:scale-95 cursor-pointer backdrop-blur-md"
                aria-label="Explore Services"
              >
                <Layers className="w-4 h-4 xs:w-[18px] xs:h-[18px] text-white transition-transform group-hover:scale-105" />
              </a>

              {/* Speech-Bubble Tooltip with Upward Pointer */}
              <div
                className={`absolute top-full mt-2.5 left-1/2 -translate-x-1/2 z-50 transition-all duration-200 pointer-events-none ${
                  activeTooltip === "services"
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0"
                }`}
              >
                {/* Upward Beak Pointer */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0D0D10] border-t border-l border-[#FF8A00] rotate-45" />

                {/* Pill Body */}
                <div className="relative bg-[#0D0D10]/95 backdrop-blur-md border border-[#FF8A00] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-[0_4px_16px_rgba(255,138,0,0.35)] whitespace-nowrap">
                  Explore Services
                </div>
              </div>
            </div>

            {/* Control 2: Contact Us */}
            <div className="relative group">
              <a
                href="/#contact"
                onClick={(e) => handleMobileControlClick("contact", e)}
                className="w-10 h-10 xs:w-[42px] xs:h-[42px] rounded-xl sm:rounded-2xl bg-[#0B0B0E]/90 hover:bg-[#15151A] border border-[#FF8A00] shadow-[0_0_12px_rgba(255,138,0,0.3)] hover:shadow-[0_0_20px_rgba(255,138,0,0.55)] flex items-center justify-center text-white transition-all duration-300 active:scale-95 cursor-pointer backdrop-blur-md"
                aria-label="Contact Us"
              >
                <Mail className="w-4 h-4 xs:w-[18px] xs:h-[18px] text-white transition-transform group-hover:scale-105" />
              </a>

              {/* Speech-Bubble Tooltip with Upward Pointer */}
              <div
                className={`absolute top-full mt-2.5 left-1/2 -translate-x-1/2 z-50 transition-all duration-200 pointer-events-none ${
                  activeTooltip === "contact"
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0"
                }`}
              >
                {/* Upward Beak Pointer */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0D0D10] border-t border-l border-[#FF8A00] rotate-45" />

                {/* Pill Body */}
                <div className="relative bg-[#0D0D10]/95 backdrop-blur-md border border-[#FF8A00] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-[0_4px_16px_rgba(255,138,0,0.35)] whitespace-nowrap">
                  Contact Us
                </div>
              </div>
            </div>

            {/* Control 3: Hamburger Menu Toggle */}
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                setActiveTooltip(null);
              }}
              className="w-10 h-10 xs:w-[42px] xs:h-[42px] rounded-xl sm:rounded-2xl bg-[#0B0B0E]/90 hover:bg-[#15151A] border border-white/20 hover:border-[#FF7900]/70 flex items-center justify-center text-white transition-all duration-300 active:scale-95 focus:outline-none backdrop-blur-md"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X className="w-5 h-5 text-[#FF7900]" /> : <Menu className="w-5 h-5 text-white" />}
            </button>

          </div>

        </div>
      </div>

      {/* ================= MOBILE DRAWER (GLASSMORPHISM) ================= */}
      {isOpen && (
        <div className="lg:hidden bg-[#0A0A0A]/95 border-b border-white/10 backdrop-blur-2xl px-6 py-6 mt-3 shadow-2xl">
          <nav className="flex flex-col gap-3">
            
            <Link
              href="/"
              onClick={() => {
                setIsOpen(false);
                setActiveSection("home");
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#FF7900]/10 border border-[#FF7900]/50 text-sm font-semibold text-[#FF7900]"
            >
              <Home className="w-4 h-4 text-[#FF7900]" />
              <span>Home</span>
            </Link>

            <a
              href="/#about"
              onClick={() => {
                setIsOpen(false);
                setActiveSection("about");
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#141414] border border-white/5 text-sm font-medium text-white hover:border-[#FF7900]/40 transition-colors"
            >
              <User className="w-4 h-4 text-gray-400" />
              <span>About Us</span>
            </a>

            <a
              href="/#services"
              onClick={() => {
                setIsOpen(false);
                setActiveSection("services");
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#141414] border border-white/5 text-sm font-medium text-white hover:border-[#FF7900]/40 transition-colors"
            >
              <Layers className="w-4 h-4 text-gray-400" />
              <span>Services</span>
            </a>

            <a
              href="/#portfolio"
              onClick={() => {
                setIsOpen(false);
                setActiveSection("portfolio");
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#141414] border border-white/5 text-sm font-medium text-white hover:border-[#FF7900]/40 transition-colors"
            >
              <LayoutGrid className="w-4 h-4 text-gray-400" />
              <span>Portfolio</span>
            </a>

            <a
              href="/#insights"
              onClick={() => {
                setIsOpen(false);
                setActiveSection("insights");
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#141414] border border-white/5 text-sm font-medium text-white hover:border-[#FF7900]/40 transition-colors"
            >
              <FileText className="w-4 h-4 text-gray-400" />
              <span>Blog</span>
            </a>

            {/* Mobile Animated Buttons */}
            <div className="pt-3 flex flex-col gap-3">
              <a
                href="/#services"
                onClick={() => setIsOpen(false)}
                className="relative inline-flex items-center justify-center p-[1px] rounded-xl overflow-hidden group shadow-[0_0_20px_rgba(255,121,0,0.18)]"
              >
                <div className="border-beam-streak opacity-90" />
                <div className="relative z-10 w-full h-full rounded-[11px] bg-[#0A0A0A] px-4 py-3 flex items-center justify-center gap-2.5 overflow-hidden">
                  <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />
                  <Boxes className="w-4 h-4 text-white" />
                  <span className="text-white text-sm font-semibold">Explore Services</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF7900]" />
                </div>
              </a>

              <a
                href="/#contact"
                onClick={() => setIsOpen(false)}
                className="relative inline-flex items-center justify-center p-[1px] rounded-xl overflow-hidden group shadow-[0_0_20px_rgba(255,121,0,0.18)]"
              >
                <div className="border-beam-streak opacity-90" />
                <div className="relative z-10 w-full h-full rounded-[11px] bg-[#0A0A0A] px-4 py-3 flex items-center justify-center gap-2.5 overflow-hidden">
                  <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />
                  <Mail className="w-4 h-4 text-[#FF7900]" />
                  <span className="text-white text-sm font-semibold">Contact Us</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF7900]" />
                </div>
              </a>
            </div>

          </nav>
        </div>
      )}
    </header>
  );
}
