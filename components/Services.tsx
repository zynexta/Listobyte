import Image from "next/image";
import {
  Megaphone,
  ArrowLeftRight,
  Code2,
  Coins,
  Layers3,
  Rocket,
  ChevronDown,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Crypto & Web3 Marketing",
    description:
      "Build visibility, attract the right audience and grow your blockchain project through strategic marketing, social media, KOL campaigns, community management and growth strategies.",
    icon: Megaphone,
    bgImage: "/images/services/bg-marketing.webp",
    href: "https://listobyte.com/?view=web3-services",
  },
  {
    number: "02",
    title: "CEX & DEX Listing Support",
    description:
      "Navigate the exchange listing process with strategic guidance, exchange introductions, documentation preparation and listing coordination.",
    icon: ArrowLeftRight,
    bgImage: "/images/services/bg-listing.webp",
    href: "https://listobyte.com/?view=exchange-listing",
  },
  {
    number: "03",
    title: "Blockchain & Smart Contract Development",
    description:
      "Build blockchain-powered solutions, token contracts, decentralised applications and Web3 platforms with suitable development architecture.",
    icon: Code2,
    bgImage: "/images/services/bg-development.webp",
    href: "https://listobyte.com/?view=web3-development",
  },
  {
    number: "04",
    title: "Market Making & Liquidity Solutions",
    description:
      "Explore liquidity strategies, market structure planning and market-making support for eligible digital asset projects.",
    icon: Coins,
    bgImage: "/images/services/bg-liquidity.webp",
    href: "https://listobyte.com/?view=market-making",
  },
  {
    number: "05",
    title: "Token Development & Consulting",
    description:
      "From token architecture and tokenomics planning to deployment strategy, support your project's technical and business foundations.",
    icon: Layers3,
    bgImage: "/images/services/bg-token.webp",
    href: "https://listobyte.com/?view=web3-development",
  },
  {
    number: "06",
    title: "Web3 Branding & PR",
    description:
      "Establish a strong project identity through brand strategy, pitch decks, public relations, press releases and communications.",
    icon: Rocket,
    bgImage: "/images/services/bg-branding.webp",
    href: "https://listobyte.com/?view=web3-branding",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-14 sm:py-18 lg:py-24 bg-[#0A0A0A] border-t border-white/5 overflow-hidden select-none"
    >
      {/* Background Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-[#FF8A00]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ================= 1. SECTION HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          {/* Badge: CORE CAPABILITIES with subtle dropdown chevron */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[#FF8A00]/60 bg-[#FF8A00]/5 text-[#FF8A00] text-[11px] sm:text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4 shadow-[0_0_15px_rgba(255,138,0,0.2)]">
            <span>CORE CAPABILITIES</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#FF8A00]" />
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold tracking-tight text-white mb-3 sm:mb-3.5 leading-tight">
            End-to-End Web3 Services to{" "}
            <span className="text-[#FF8A00] block sm:inline drop-shadow-[0_0_35px_rgba(255,138,0,0.45)]">
              Build, Launch and Scale
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm lg:text-[15px] text-[#9E9E9E] leading-relaxed max-w-2xl mx-auto font-normal px-2">
            Tailored growth strategies and technical infrastructure designed specifically for blockchain protocols, token initiatives, and digital asset founders.
          </p>
        </div>

        {/* ================= 2. DESKTOP & TABLET: COMPACT 3-COLUMN GRID WITH CLEAR BACKGROUND IMAGES ================= */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <a
                key={service.number}
                href={service.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl overflow-hidden bg-[#07070A] hover:bg-[#0D0D12] border border-[#FF8A00]/25 hover:border-[#FF8A00] shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(255,138,0,0.3)] transition-all duration-300 hover:-translate-y-1.5 p-5 sm:p-6 min-h-[210px] sm:min-h-[220px] flex flex-col justify-between cursor-pointer"
              >
                {/* Layer 1: Cinematic Full Background Image - Clear and Visible */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
                  <Image
                    src={service.bgImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center opacity-70 group-hover:opacity-85 group-hover:scale-108 transition-all duration-500 ease-out"
                  />
                  {/* Layer 2: Balanced gradient overlays for both artwork clarity & crystal-clear text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07070A] via-[#07070A]/55 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#07070A]/90 via-[#07070A]/45 to-transparent" />
                </div>

                {/* Top Row: Icon on Left & Service Number on Right */}
                <div className="flex items-center justify-between z-10 relative">
                  <div className="w-10 h-10 rounded-xl border border-[#FF8A00]/50 bg-[#FF8A00]/20 flex items-center justify-center text-[#FF8A00] shadow-[0_0_15px_rgba(255,138,0,0.25)] group-hover:scale-105 transition-transform duration-300 backdrop-blur-md">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <span className="text-sm font-bold font-mono text-gray-300 group-hover:text-[#FF8A00] transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {service.number}
                  </span>
                </div>

                {/* Content Block: Exact requested description with drop shadow for clarity */}
                <div className="z-10 relative mt-4">
                  <h3 className="text-base sm:text-[17px] font-bold text-white mb-2 leading-snug group-hover:text-[#FF8A00] transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-200 leading-relaxed font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                    {service.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* ================= 3. MOBILE: DEDICATED COMPACT HORIZONTAL CARDS WITH CLEAR BACKGROUND IMAGES ================= */}
        <div className="flex md:hidden flex-col gap-2.5 xs:gap-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <a
                key={service.number}
                href={service.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative min-h-[92px] rounded-2xl bg-[#07070A] active:bg-[#121218] border border-[#FF8A00]/30 hover:border-[#FF8A00] active:border-[#FF8A00] p-3.5 flex items-center gap-3 transition-all duration-200 active:scale-[0.98] shadow-[0_4px_16px_rgba(0,0,0,0.5)] overflow-hidden cursor-pointer"
              >
                {/* Background Image Layer for Mobile Card - Clear & Vibrant */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
                  <Image
                    src={service.bgImage}
                    alt={service.title}
                    fill
                    sizes="100vw"
                    className="object-cover object-center opacity-65 group-hover:opacity-80 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#07070A] via-[#07070A]/70 to-[#07070A]/30" />
                </div>

                {/* Left: Small Orange Outlined Icon */}
                <div className="relative z-10 w-9 h-9 xs:w-10 xs:h-10 rounded-xl bg-[#FF8A00]/20 border border-[#FF8A00]/50 flex items-center justify-center text-[#FF8A00] shrink-0 backdrop-blur-md shadow-[0_0_12px_rgba(255,138,0,0.2)]">
                  <Icon className="w-4 h-4 xs:w-5 xs:h-5 stroke-[2]" />
                </div>

                {/* Center: Service Title, Number & Description */}
                <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-center text-left">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-xs xs:text-[13px] font-bold text-white leading-tight truncate group-hover:text-[#FF8A00] transition-colors drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                      {service.title}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-[#FF8A00]/80 shrink-0">
                      {service.number}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-200 leading-snug line-clamp-2 font-normal drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                    {service.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
