"use client";

import { useState, useEffect } from "react";
import { Mail, MapPin, Send, CheckCircle2, Building2 } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Crypto & Web3 Marketing",
    description: "",
  });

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
    // Pure client state handling with clear confirmation - no backend/CRM calls per instructions
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#080808] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Presence & Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-4">
                Global Advisory
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
                Start Accelerating <span className="orange-gradient-text">Your Project</span>
              </h2>
              <p className="text-base text-gray-300 leading-relaxed mb-10">
                Contact the Listobyte team to discuss your project requirements, receive custom strategy recommendations, and explore strategic Web3 growth opportunities.
              </p>

              {/* Verified Locations */}
              <div className="space-y-6">
                <div className="glass-card p-5 rounded-2xl flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF7900]/10 border border-[#FF7900]/20 flex items-center justify-center text-[#FF7900] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">Dubai, UAE Business Presence</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Strategic client coordination, exchange introductions, and Middle East Web3 market expansion.
                    </p>
                  </div>
                </div>

                <div className="glass-card p-5 rounded-2xl flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF7900]/10 border border-[#FF7900]/20 flex items-center justify-center text-[#FF7900] shrink-0 mt-0.5">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">India Business Presence</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Blockchain engineering, smart contract development, AI workflows, and campaign execution hub.
                    </p>
                  </div>
                </div>

                <div className="glass-card p-5 rounded-2xl flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF7900]/10 border border-[#FF7900]/20 flex items-center justify-center text-[#FF7900] shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">Direct Communication</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Prompt evaluation for founders, protocols, and institutional Web3 partners.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 text-xs text-gray-500">
              * Official response provided by Listobyte advisory within 24 business hours.
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-8 sm:p-10 border border-white/10 relative">
              
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#FF7900]/20 border border-[#FF7900] flex items-center justify-center text-[#FF7900] mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Enquiry Received</h3>
                  <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to Listobyte. A senior Web3 strategist will review your project details and contact you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/15 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Project Enquiry</h3>
                    <p className="text-xs text-gray-400">
                      Fill out the form below to initiate strategic consultation with Listobyte.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#121212] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF7900] transition-colors"
                      />
                    </div>

                    {/* Business Email */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-2">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@protocol.io"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#121212] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF7900] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Company Name */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-2">
                        Company / Project Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Listobyte Labs"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#121212] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF7900] transition-colors"
                      />
                    </div>

                    {/* Service Interested In */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-2">
                        Service Interested In *
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#121212] border border-white/10 text-white text-sm focus:outline-none focus:border-[#FF7900] transition-colors cursor-pointer"
                      >
                        <option value="Crypto & Web3 Marketing">Crypto & Web3 Marketing</option>
                        <option value="CEX & DEX Listing Support">CEX & DEX Listing Support</option>
                        <option value="Blockchain & Smart Contract Development">Blockchain & Smart Contract Development</option>
                        <option value="Market Making & Liquidity Solutions">Market Making & Liquidity Solutions</option>
                        <option value="Token Development & Consulting">Token Development & Consulting</option>
                        <option value="Web3 Branding & PR">Web3 Branding & PR</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-2">
                      Project Description & Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share project goals, timeline, current stage, and specific targets..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#121212] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF7900] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="orange-gradient-btn w-full py-4 rounded-xl text-base font-semibold text-white flex items-center justify-center gap-2 shadow-lg shadow-[#FF7900]/25"
                  >
                    <span>Submit Strategic Enquiry</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
