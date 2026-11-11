"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#000000]/90 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo: Official Orange Emblem + Crisp Typography */}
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
            <span className="text-2xl font-bold tracking-tight text-white group-hover:text-gray-100 transition-colors">
              Listobyte
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-9">
            {/* Active Home Link */}
            <Link
              href="/"
              className="relative text-sm font-semibold text-[#FF7900] transition-colors py-1 group"
            >
              <span>Home</span>
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF7900] rounded-full shadow-[0_0_8px_#FF7900]" />
            </Link>

            <a
              href="#about"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              About
            </a>

            {/* Services with Dropdown Indicator */}
            <div className="relative group">
              <a
                href="#services"
                className="flex items-center gap-1.5 text-sm font-medium text-gray-300 hover:text-white transition-colors py-1 cursor-pointer"
                onMouseEnter={() => setServicesOpen(true)}
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-transform group-hover:rotate-180" />
              </a>

              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-2 w-64 p-2 bg-[#0E0E0E]/95 border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <a
                  href="#services"
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Crypto & Web3 Marketing
                </a>
                <a
                  href="#services"
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  CEX & DEX Listing Support
                </a>
                <a
                  href="#services"
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Blockchain & Smart Contracts
                </a>
                <a
                  href="#services"
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Market Making & Liquidity
                </a>
                <a
                  href="#services"
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Token Development & Consulting
                </a>
                <a
                  href="#services"
                  className="block px-3 py-2 text-xs font-medium text-gray-300 hover:text-[#FF7900] hover:bg-white/5 rounded-lg transition-colors"
                >
                  Web3 Branding & PR
                </a>
              </div>
            </div>

            <a
              href="#portfolio"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Portfolio
            </a>

            <a
              href="#insights"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Blog
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Right Action Button: "Get in Touch ↗" */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#FF7900] hover:bg-[#ff891a] text-white text-sm font-bold shadow-[0_0_20px_rgba(255,121,0,0.4)] transition-all duration-300 hover:scale-105"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white focus:outline-none"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#0A0A0A]/95 border-b border-white/10 backdrop-blur-xl px-6 py-6 mt-3">
          <nav className="flex flex-col gap-4">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="text-base font-semibold text-[#FF7900]"
            >
              Home
            </Link>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-gray-200"
            >
              About
            </a>
            <a
              href="#services"
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-gray-200"
            >
              Services
            </a>
            <a
              href="#portfolio"
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-gray-200"
            >
              Portfolio
            </a>
            <a
              href="#insights"
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-gray-200"
            >
              Blog
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-gray-200"
            >
              Contact
            </a>
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FF7900] text-white text-sm font-bold shadow-lg"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
