import Image from "next/image";
import { 
  ArrowUpRight, 
  LayoutGrid 
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-0 bg-[#000000] flex items-center overflow-hidden">
      
      {/* Pure black canvas - all old background images and overlays removed */}

      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10 pt-24 pb-12 lg:pt-14 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* ================= LEFT COLUMN: HERO CONTENT (45–48% Desktop) ================= */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start text-left z-20">
            
            {/* Main Headline: Oversized, bold, modern white typography with 3rd line in #FF7900 */}
            <h1 className="text-3xl sm:text-5xl lg:text-[44px] xl:text-[54px] 2xl:text-[62px] font-extrabold tracking-tight text-white leading-[1.1] mb-5 xl:mb-6">
              Building the Future<br />
              of Web3.<br />
              <span className="text-[#FF7900] drop-shadow-[0_0_35px_rgba(255,121,0,0.35)]">
                Accelerating Your Growth.
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-gray-300 sm:text-gray-400 text-xs sm:text-sm lg:text-[14px] xl:text-[15px] leading-relaxed max-w-[500px] font-normal mb-8 xl:mb-10">
              Listobyte is an AI-powered Web3 growth agency helping blockchain startups, cryptocurrency projects and Web3 businesses build, launch and scale globally. From crypto marketing and exchange listing support to blockchain development and strategic growth, we bring the expertise and connections needed to move your project forward.
            </p>

            {/* CTA Buttons: Horizontally aligned */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Primary: Contact Us ↗ */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FF7900] hover:bg-[#ff891a] text-white text-sm font-bold shadow-[0_0_22px_rgba(255,121,0,0.35)] transition-all duration-300 hover:scale-105"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              {/* Secondary: Our Services ⠿ */}
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#0E0E0E]/80 hover:bg-white/10 border border-white/20 hover:border-white/50 text-white text-sm font-semibold transition-all duration-300 backdrop-blur-md"
              >
                <span>Our Services</span>
                <LayoutGrid className="w-4 h-4 text-gray-300" />
              </a>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: NEW COMPLETE 3D VISUAL ASSET (52–55% Desktop) ================= */}
          <div className="lg:col-span-6 xl:col-span-7 flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative w-full max-w-[620px] xl:max-w-[700px] aspect-[1024/682] transition-transform duration-500 hover:scale-[1.02]">
              <Image
                src="/images/listobyte-3d-visual.png"
                alt="Futuristic orange Web3 globe with Listobyte emblem, floating technology panels and illuminated glass platform."
                fill
                priority
                quality={100}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain object-center"
              />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
