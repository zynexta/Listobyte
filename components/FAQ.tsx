"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "What is Listobyte?",
      answer:
        "Listobyte is an AI-powered Web3 growth agency providing blockchain development, crypto marketing, exchange listing support, market-making solutions, branding and Web3 consulting.",
    },
    {
      id: 2,
      question: "What services does Listobyte offer?",
      answer:
        "Listobyte offers crypto marketing, Web3 marketing, CEX and DEX listing support, blockchain development, smart contract development, market making, token development, PR and branding services.",
    },
    {
      id: 3,
      question: "Does Listobyte provide crypto exchange listing services?",
      answer:
        "Yes. Listobyte provides exchange listing consultation, introductions and coordination support for eligible cryptocurrency projects, subject to exchange requirements and approval.",
    },
    {
      id: 4,
      question: "Does Listobyte work with international blockchain projects?",
      answer:
        "Yes. Listobyte works with blockchain founders, cryptocurrency startups and Web3 businesses seeking global growth opportunities.",
    },
    {
      id: 5,
      question: "Does Listobyte provide blockchain development?",
      answer:
        "Yes. Services include token development, smart contracts, decentralised applications and blockchain-based project development.",
    },
    {
      id: 6,
      question: "How can I start working with Listobyte?",
      answer:
        "Contact the Listobyte team through the website enquiry form or email to discuss your project requirements and receive a suitable proposal.",
    },
    {
      id: 7,
      question: "Where is Listobyte located?",
      answer:
        "Listobyte operates through its Dubai, UAE and India business presence. Contact the team for current office and meeting information.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#080808] border-t border-white/5 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-4">
            Answers & Clarifications
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Frequently Asked Questions <span className="orange-gradient-text">About Listobyte</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400">
            Clear insights into our capabilities, advisory scope, and collaborative workflow.
          </p>
        </div>

        {/* Accessible Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id}
                className={`glass-card rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? "border-[#FF7900]/40 bg-[#121212]" : "border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  id={`faq-question-${faq.id}`}
                >
                  <span className="text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "bg-[#FF7900] text-white rotate-180"
                        : "bg-white/5 text-gray-400"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Answer Content Container */}
                <div
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${faq.id}`}
                  className={`px-6 transition-all duration-300 ease-in-out ${
                    isOpen ? "pb-6 max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                >
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal border-t border-white/5 pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

