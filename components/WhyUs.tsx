import { 
  Boxes, 
  Network, 
  Bot, 
  Target, 
  Rocket, 
  CheckCircle2 
} from "lucide-react";

export default function WhyUs() {
  const features = [
    {
      id: "01",
      title: "Integrated Web3 Expertise",
      description:
        "Marketing, development, exchange listing support and strategic consulting under one roof.",
      icon: Boxes,
      highlight: "Unified Service Suite",
    },
    {
      id: "02",
      title: "Global Industry Connections",
      description:
        "Access to a growing network of blockchain projects, exchanges, industry professionals and ecosystem partners.",
      icon: Network,
      highlight: "Exchanges & Protocols",
    },
    {
      id: "03",
      title: "AI-Powered Growth Approach",
      description:
        "Use AI-assisted research, content workflows, audience insights and campaign optimisation to support smarter growth decisions.",
      icon: Bot,
      highlight: "Data-Driven Precision",
    },
    {
      id: "04",
      title: "Business-Driven Strategies",
      description:
        "Every engagement starts with understanding project objectives, target markets and measurable outcomes.",
      icon: Target,
      highlight: "Outcome-Focused Execution",
    },
    {
      id: "05",
      title: "End-to-End Project Support",
      description:
        "From concept and launch to community expansion and international positioning.",
      icon: Rocket,
      highlight: "Lifecycle Partnership",
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-[#080808] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-4">
            The Listobyte Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            Why Web3 Projects <span className="orange-gradient-text">Choose Listobyte</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            The Web3 ecosystem needs a partner who understands both technology and business growth.
          </p>
        </div>

        {/* 5 Feature Blocks in Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const isWide = idx === 0 || idx === 4;
            return (
              <div
                key={feature.id}
                className={`glass-card rounded-2xl p-8 relative overflow-hidden group hover:border-[#FF7900]/40 transition-all duration-300 ${
                  isWide ? "md:col-span-1 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#141414] border border-white/10 group-hover:border-[#FF7900]/40 flex items-center justify-center text-[#FF7900] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] text-gray-400 border border-white/5">
                    {feature.highlight}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FF7900] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed font-normal mb-4">
                  {feature.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-[#FF7900] pt-4 border-t border-white/5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified Agency Standard</span>
                </div>
              </div>
            );
          })}

          {/* Callout box filling 6th slot */}
          <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-[#161616] via-[#121212] to-[#FF7900]/10 border border-[#FF7900]/30 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FF7900] mb-2 block">
                Ready to Scale?
              </span>
              <h3 className="text-xl font-bold text-white mb-2">
                Accelerate Your Web3 Vision
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                Consult with our Web3 growth and technical advisory team to structure your market expansion.
              </p>
            </div>
            <a
              href="#contact"
              className="orange-gradient-btn inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-sm font-semibold text-white shadow-md"
            >
              <span>Schedule Strategy Call</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

