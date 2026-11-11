import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Globe, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "About Listobyte", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Case Studies", href: "#portfolio" },
    { name: "Insights & Resources", href: "#insights" },
    { name: "Contact Us", href: "#contact" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms & Conditions", href: "#" },
  ];

  const servicesLinks = [
    "Crypto & Web3 Marketing",
    "CEX & DEX Listing Support",
    "Blockchain & Smart Contracts",
    "Market Making & Liquidity",
    "Token Development & Advisory",
    "Web3 Branding & PR",
  ];

  return (
    <footer className="bg-[#050505] text-white border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-[#FF7900]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Column (Col 1-5) */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <div className="relative h-11 w-48">
                <Image
                  src="/brand/Logo white.PNG"
                  alt="LISTOBYTE – AI Powered Web3 Growth Agency"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              Helping blockchain startups and Web3 businesses build, launch and scale through technology, marketing and strategic growth.
            </p>

            {/* International Office Locations */}
            <div className="pt-2 space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <MapPin className="w-4 h-4 text-[#FF7900] shrink-0" />
                <span>Dubai, UAE Business Presence</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <MapPin className="w-4 h-4 text-[#FF7900] shrink-0" />
                <span>India Business Presence</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column (Col 6-7) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#FF7900] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column (Col 8-10) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Core Web3 Solutions
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-400">
              {servicesLinks.map((srv) => (
                <li key={srv}>
                  <a
                    href="#services"
                    className="hover:text-[#FF7900] transition-colors block py-0.5"
                  >
                    {srv}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-gray-300">
                <span className="w-2 h-2 rounded-full bg-[#FF7900]" />
                <span>Operating Globally Across Web3 Ecosystems</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300">
          <div>
            © {new Date().getFullYear()} LISTOBYTE. All rights reserved. AI Powered Web3 Growth Agency.
          </div>

          <div className="flex items-center gap-6">
            {legalLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="hover:text-[#FF7900] transition-colors"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

