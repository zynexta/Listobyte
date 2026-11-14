"use client";

import { useState, useEffect, useRef } from "react";
import { Mail, MapPin, Layers, Send, CheckCircle2, ChevronDown, Check, ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Crypto & Web3 Marketing",
    description: "",
  });

  const servicesList = [
    "Crypto & Web3 Marketing",
    "CEX & DEX Listing Support",
    "Blockchain & Smart Contract Development",
    "Market Making & Liquidity Solutions",
    "Token Development & Consulting",
    "Web3 Branding & PR",
  ];

  // Close dropdown on click outside or escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Listen for service selection from service cards
  useEffect(() => {
    const handleServiceSelect = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setFormData((prev) => ({ ...prev, service: customEvent.detail }));
      }
    };

    window.addEventListener("select-service", handleServiceSelect);
    return () => window.removeEventListener("select-service", handleServiceSelect);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 lg:py-24 bg-[#080808] border-t border-white/5 text-white overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[350px] bg-[#FF8A00]/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[300px] bg-[#FF7900]/5 blur-[130px] pointer-events-none rounded-full" />

      {/* Main Section Container: Exactly 1440px max width matching site layout */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-start">
          
          {/* ==================================================== */}
          {/* LEFT COLUMN: Get in touch & Verified Presence Info   */}
          {/* ==================================================== */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Badge: GET IN TOUCH */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#FF7900]/5 border border-[#FF7900]/40 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-5 shadow-[0_0_15px_rgba(255,121,0,0.15)]">
                GET IN TOUCH
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-bold tracking-tight text-white leading-[1.12] mb-4">
                Start Accelerating <br />
                Your <span className="text-[#FF8A00] drop-shadow-[0_0_25px_rgba(255,138,0,0.4)]">Project</span>
              </h2>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed mb-8 sm:mb-10 max-w-md">
                Contact the Listobyte team to discuss your project requirements, receive custom strategy recommendations, and explore strategic Web3 growth opportunities.
              </p>

              {/* Contact Info Items Stack */}
              <div className="space-y-6 sm:space-y-7">
                
                {/* 1. Dubai Presence */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0E0E12] border border-white/10 flex items-center justify-center text-[#FF8A00] shrink-0 mt-0.5 shadow-sm">
                    <MapPin className="w-5 h-5 text-[#FF8A00]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      Dubai, UAE Business Presence
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed max-w-sm">
                      Strategic client coordination, exchange introductions, and Middle East Web3 market expansion.
                    </p>
                  </div>
                </div>

                {/* 2. India Presence */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0E0E12] border border-white/10 flex items-center justify-center text-[#FF8A00] shrink-0 mt-0.5 shadow-sm">
                    <Layers className="w-5 h-5 text-[#FF8A00]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      India Business Presence
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed max-w-sm">
                      Blockchain engineering, smart contract development, AI workflows, and campaign execution hub.
                    </p>
                  </div>
                </div>

                {/* 3. Direct Communication */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0E0E12] border border-white/10 flex items-center justify-center text-[#FF8A00] shrink-0 mt-0.5 shadow-sm">
                    <Mail className="w-5 h-5 text-[#FF8A00]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      Direct Communication
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed max-w-sm">
                      Prompt evaluation for founders, protocols, and institutional Web3 partners.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ==================================================== */}
          {/* RIGHT COLUMN: Project Enquiry Form Card              */}
          {/* ==================================================== */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] sm:rounded-[28px] bg-[#0A0A0D]/95 border border-white/10 p-6 sm:p-8 lg:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.6)] relative">
              
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#FF8A00]/20 border border-[#FF8A00] flex items-center justify-center text-[#FF8A00] mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Enquiry Received</h3>
                  <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to Listobyte. A senior Web3 strategist will review your project details and contact you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  {/* Form Header */}
                  <div>
                    <h3 className="text-2xl sm:text-[28px] font-bold text-white tracking-tight mb-1">
                      Project Enquiry
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400">
                      Fill out the form below to initiate strategic consultation with Listobyte.
                    </p>
                  </div>

                  {/* Row 1: Full Name & Business Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs sm:text-[13px] font-medium text-white mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#0E0E12] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF8A00] transition-colors"
                      />
                    </div>

                    {/* Business Email */}
                    <div>
                      <label className="block text-xs sm:text-[13px] font-medium text-white mb-2">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. alex@protocol.io"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#0E0E12] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF8A00] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company / Project Name & Service Interested In */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Company / Project Name */}
                    <div>
                      <label className="block text-xs sm:text-[13px] font-medium text-white mb-2">
                        Company / Project Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Listobyte Labs"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#0E0E12] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF8A00] transition-colors"
                      />
                    </div>

                    {/* Service Interested In */}
                    <div>
                      <label className="block text-xs sm:text-[13px] font-medium text-white mb-2">
                        Service Interested In *
                      </label>
                      <div ref={dropdownRef} className="relative">
                        {/* Custom Trigger Button */}
                        <button
                          type="button"
                          onClick={() => setIsDropdownOpen((prev) => !prev)}
                          className={`w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#0E0E12] border text-left text-sm flex items-center justify-between transition-all duration-200 cursor-pointer ${
                            isDropdownOpen
                              ? "border-[#FF8A00] shadow-[0_0_20px_rgba(255,138,0,0.25)] ring-1 ring-[#FF8A00]/50"
                              : "border-white/10 hover:border-white/20"
                          }`}
                        >
                          <span className="text-white font-medium truncate">
                            {formData.service}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-300 ml-2 ${
                              isDropdownOpen ? "rotate-180 text-[#FF8A00]" : "text-gray-400"
                            }`}
                          />
                        </button>

                        {/* Custom Animated Popup Menu */}
                        {isDropdownOpen && (
                          <div className="absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl bg-[#0C0C10] border border-white/15 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.9),0_0_25px_rgba(255,138,0,0.15)] backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-150">
                            <div className="space-y-1">
                              {servicesList.map((service) => {
                                const isSelected = formData.service === service;
                                return (
                                  <div
                                    key={service}
                                    onClick={() => {
                                      setFormData((prev) => ({ ...prev, service }));
                                      setIsDropdownOpen(false);
                                    }}
                                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-between cursor-pointer group ${
                                      isSelected
                                        ? "bg-[#FF8A00]/15 text-[#FFA834] font-semibold border border-[#FF8A00]/40 shadow-[0_0_15px_rgba(255,138,0,0.15)]"
                                        : "text-gray-300 hover:text-white hover:bg-white/[0.08]"
                                    }`}
                                  >
                                    <div className="flex items-center gap-2.5">
                                      <span
                                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                                          isSelected
                                            ? "bg-[#FF8A00] shadow-[0_0_8px_#FF8A00]"
                                            : "bg-transparent group-hover:bg-white/40"
                                        }`}
                                      />
                                      <span>{service}</span>
                                    </div>
                                    {isSelected && (
                                      <Check className="w-4 h-4 text-[#FF8A00] stroke-[2.5]" />
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Project Description & Requirements */}
                  <div>
                    <label className="block text-xs sm:text-[13px] font-medium text-white mb-2">
                      Project Description & Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share project goals, timeline, current stage, and specific targets..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#0E0E12] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF8A00] transition-colors resize-none leading-relaxed"
                    />
                  </div>

                  {/* Submit Button: Exact Hero Signature Style */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="relative w-full py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-sm sm:text-base font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] overflow-hidden group cursor-pointer flex items-center justify-center gap-3"
                    >
                      {/* Sideways sliding light streak on mouse hover */}
                      <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

                      <Send className="w-4 h-4 text-white -rotate-12 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 relative z-10 shrink-0" />
                      <span className="relative z-10 font-semibold tracking-wide">Submit Strategic Enquiry</span>
                      <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10 shrink-0" />
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
