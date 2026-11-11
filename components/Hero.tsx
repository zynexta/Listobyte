import Image from "next/image";
import { 
  ArrowUpRight, 
  Send, 
  Layers 
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-0 bg-[#000000] flex items-center overflow-hidden">
      
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10 pt-24 pb-12 lg:pt-14 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* ================= LEFT COLUMN: HERO CONTENT (55–58% Desktop) ================= */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-start text-left z-20">
            
            {/* Small horizontal orange accent line above the headline */}
            <div className="w-12 sm:w-14 h-1.5 rounded-full bg-[#FF7900] shadow-[0_0_12px_#FF7900] mb-5 sm:mb-6" />

            {/* Main Headline (Exact 3-line hierarchy from reference) */}
            <h1 className="text-[28px] xs:text-[34px] sm:text-[44px] md:text-[50px] lg:text-[42px] xl:text-[48px] 2xl:text-[54px] font-extrabold tracking-tight leading-[1.08] mb-5 xl:mb-6">
              <span className="text-white block sm:whitespace-nowrap">
                Building the Future
              </span>
              <span className="text-white block sm:whitespace-nowrap">
                of Web3.
              </span>
              <span className="text-[#FF7900] block sm:whitespace-nowrap drop-shadow-[0_0_35px_rgba(255,121,0,0.35)]">
                Accelerating Your Growth.
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-[#BDBDBD] text-xs sm:text-sm lg:text-[14px] xl:text-[15px] leading-relaxed max-w-[560px] font-normal mb-8 xl:mb-10">
              Listobyte is an AI-powered Web3 growth agency helping blockchain startups and Web3 businesses build, launch and scale globally.
            </p>

            {/* CTA Buttons: Two Rectangular Glassmorphism Buttons */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              {/* Button 1: Contact Us */}
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] text-white text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] group"
              >
                <Send className="w-4 h-4 text-white -rotate-12 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5]" />
              </a>

              {/* Button 2: Our Services */}
              <a
                href="#services"
                className="inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-white/20 hover:border-[#FF7900]/70 text-white text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] shadow-[0_0_15px_rgba(255,255,255,0.05)] group"
              >
                <Layers className="w-4 h-4 text-white transition-transform group-hover:scale-110" />
                <span>Our Services</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5]" />
              </a>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: 3D WEB3 VISUAL (42–45% Desktop) ================= */}
          <div className="lg:col-span-5 xl:col-span-5 flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative w-full max-w-[560px] xl:max-w-[640px] aspect-[1024/682] transition-transform duration-500 hover:scale-[1.01]">
              <Image
                src="/images/listobyte-3d-visual.png"
                alt="Futuristic orange Web3 globe with Listobyte emblem, floating technology panels and illuminated glass platform."
                fill
                priority
                quality={100}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-contain object-center lg:object-right"
              />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
