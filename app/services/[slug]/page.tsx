import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { servicesData, ServiceItem } from "@/data/services";
import { 
  ArrowLeft, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Zap, 
  Globe,
  Megaphone,
  ArrowLeftRight,
  Code2,
  Coins,
  Layers3,
  Rocket
} from "lucide-react";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all 6 services at build time
export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

// Dynamic SEO metadata generation
export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | Listobyte",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    ? (process.env.NEXT_PUBLIC_SITE_URL.startsWith("http")
        ? process.env.NEXT_PUBLIC_SITE_URL
        : `https://${process.env.NEXT_PUBLIC_SITE_URL}`)
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://listobyte-xi.vercel.app";

  const url = `${siteUrl}/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: url,
      siteName: "Listobyte",
      images: [
        {
          url: service.image,
          width: 600,
          height: 480,
          alt: service.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const iconMap: Record<string, any> = {
    Megaphone,
    ArrowLeftRight,
    Code2,
    Coins,
    Layers3,
    Rocket,
  };

  const ServiceIcon = iconMap[service.iconName] || Layers;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    ? (process.env.NEXT_PUBLIC_SITE_URL.startsWith("http")
        ? process.env.NEXT_PUBLIC_SITE_URL
        : `https://${process.env.NEXT_PUBLIC_SITE_URL}`)
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://listobyte-xi.vercel.app";

  // JSON-LD Structured Data for Google Rich Snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": service.title,
        "serviceType": service.heroBadge,
        "description": service.description,
        "provider": {
          "@type": "Organization",
          "name": "Listobyte",
          "url": siteUrl,
          "logo": `${siteUrl}/brand/icon.PNG`
        },
        "url": `${siteUrl}/services/${service.slug}`
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": siteUrl
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": `${siteUrl}/#services`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": service.title,
            "item": `${siteUrl}/services/${service.slug}`
          }
        ]
      }
    ]
  };

  const otherServices = servicesData.filter((s) => s.slug !== service.slug);

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white selection:bg-[#FF8A00] selection:text-white">
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Global Navbar */}
      <Navbar />

      <main className="flex-grow pt-24 sm:pt-28 lg:pt-32 pb-20 relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#FF8A00]/8 blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-[#FF7900]/5 blur-[160px] pointer-events-none rounded-full" />

        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
          
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-8 sm:mb-10">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-[#FF8A00] font-semibold">{service.title}</span>
          </div>

          {/* ================= HERO SECTION ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16 sm:mb-20">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF8A00]/10 border border-[#FF8A00]/40 text-[#FF8A00] text-xs font-semibold tracking-wider uppercase mb-5 shadow-[0_0_15px_rgba(255,138,0,0.2)]">
                <ServiceIcon className="w-4 h-4 text-[#FF8A00]" />
                <span>{service.heroBadge}</span>
                <span className="text-white/40 ml-1">#{service.number}</span>
              </div>

              {/* Title & Headline */}
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.1] mb-4 text-white">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg lg:text-xl font-medium text-[#FF8A00] mb-5 leading-snug drop-shadow-[0_0_25px_rgba(255,138,0,0.3)]">
                {service.headline}
              </p>

              {/* Exact Description Provided By User */}
              <p className="text-sm sm:text-base text-[#B0B0B8] leading-relaxed mb-8 max-w-2xl font-normal">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
                <a
                  href="https://t.me/Rafikc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl bg-[#FF8A00] hover:bg-[#FF7900] text-black text-sm font-bold shadow-[0_0_25px_rgba(255,138,0,0.4)] hover:shadow-[0_0_35px_rgba(255,138,0,0.6)] transition-all duration-300 hover:scale-[1.02] active:scale-95 w-full sm:w-auto"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
                </a>

                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl bg-[#111116] hover:bg-[#181820] border border-white/15 hover:border-[#FF8A00]/50 text-white text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95 w-full sm:w-auto"
                >
                  <span>View Case Studies</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF8A00] stroke-[2.5]" />
                </Link>
              </div>

            </div>

            {/* Right 3D Visual Artwork */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-3xl bg-gradient-to-br from-[#12121A]/80 to-[#0A0A0E]/90 border border-[#FF8A00]/30 shadow-[0_0_40px_rgba(255,138,0,0.2)] p-6 flex items-center justify-center overflow-hidden group">
                <div className="absolute inset-0 bg-radial-gradient from-[#FF8A00]/10 via-transparent to-transparent pointer-events-none" />
                
                <div className="relative w-full h-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain object-center mix-blend-screen drop-shadow-[0_15px_30px_rgba(255,138,0,0.35)] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* ================= KEY DELIVERABLES ================= */}
          <div className="mb-20 sm:mb-24">
            <div className="text-left mb-10">
              <div className="text-[#FF8A00] text-xs font-semibold tracking-wider uppercase mb-2">
                What We Deliver
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Comprehensive Core Deliverables
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {service.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0B0B10]/80 border border-white/10 hover:border-[#FF8A00]/50 transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(0,0,0,0.4)] group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/10 border border-[#FF8A00]/40 flex items-center justify-center text-[#FF8A00] shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      <CheckCircle2 className="w-5 h-5 text-[#FF8A00]" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-[#FF8A00] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= 4-STEP EXECUTION ROADMAP ================= */}
          <div className="mb-20 sm:mb-24">
            <div className="text-left mb-10">
              <div className="text-[#FF8A00] text-xs font-semibold tracking-wider uppercase mb-2">
                Execution Methodology
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Our 4-Phase Strategic Roadmap
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="p-5 rounded-2xl bg-[#09090D]/90 border border-[#FF8A00]/20 hover:border-[#FF8A00] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-2xl font-mono font-extrabold text-[#FF8A00]/50 mb-3 block">
                      {step.step}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= EXPLORE OTHER SERVICES ================= */}
          <div className="mb-16 pt-12 border-t border-white/10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-[#FF8A00] text-xs font-semibold tracking-wider uppercase mb-1">
                  Explore Ecosystem
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  Other Specialized Web3 Capabilities
                </h2>
              </div>
              <Link
                href="/#services"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A00] hover:underline"
              >
                <span>View All Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              {otherServices.slice(0, 5).map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="p-4 rounded-xl bg-[#0D0D12] hover:bg-[#14141C] border border-white/5 hover:border-[#FF8A00]/50 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[11px] font-mono text-gray-500 mb-1 block">
                      #{other.number}
                    </span>
                    <h4 className="text-xs sm:text-[13px] font-bold text-white group-hover:text-[#FF8A00] transition-colors leading-snug line-clamp-2">
                      {other.title}
                    </h4>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#FF8A00] font-semibold">
                    <span>Learn More</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ================= DEDICATED INQUIRY CTA ================= */}
          <div className="rounded-3xl bg-gradient-to-r from-[#14141C] via-[#0E0E14] to-[#14141C] border border-[#FF8A00]/40 p-8 sm:p-12 text-center relative overflow-hidden shadow-[0_0_50px_rgba(255,138,0,0.15)]">
            <div className="absolute inset-0 bg-radial-gradient from-[#FF8A00]/10 via-transparent to-transparent pointer-events-none" />
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 relative z-10">
              Ready to Accelerate Your Project with{" "}
              <span className="text-[#FF8A00]">{service.title}</span>?
            </h2>

            <p className="text-xs sm:text-sm text-[#A0A0A8] max-w-xl mx-auto mb-8 relative z-10 font-normal">
              Schedule a private strategy call with our Web3 growth and technical advisory team to review your token, protocol, or marketing objectives.
            </p>

            <a
              href="https://calendly.com/rafi-listobyte"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#FF8A00] hover:bg-[#FF7900] text-black font-bold text-sm shadow-[0_0_30px_rgba(255,138,0,0.5)] transition-all duration-300 hover:scale-105 active:scale-95 relative z-10"
            >
              <span>Schedule Strategy Call</span>
              <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
            </a>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

