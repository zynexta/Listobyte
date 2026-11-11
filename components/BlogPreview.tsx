import Image from "next/image";
import { ArrowUpRight, Calendar, Clock, Tag } from "lucide-react";

export default function BlogPreview() {
  const articles = [
    {
      id: "insight-1",
      title: "Navigating Tier-1 CEX & DEX Listings in 2026: Strategic Roadmaps for Token Founders",
      category: "Exchange Listings",
      readTime: "6 min read",
      date: "Nov 2026",
      summary:
        "Key criteria exchanges evaluate before listing approvals, from liquidity depth and on-chain volume to legal structuring.",
      image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "insight-2",
      title: "AI-Powered Growth Workflows: Transforming Web3 Community Management and Retention",
      category: "AI in Web3",
      readTime: "5 min read",
      date: "Nov 2026",
      summary:
        "How intelligent agents and audience telemetry identify high-conviction contributors and optimize crypto acquisition campaigns.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "insight-3",
      title: "Tokenomics Engineering: Sustainable Vesting and Value Accrual Frameworks",
      category: "Token Development",
      readTime: "8 min read",
      date: "Oct 2026",
      summary:
        "Designing incentive-aligned token models that balance investor returns with long-term protocol utility and treasury health.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section id="insights" className="py-24 bg-[#0A0A0A] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-4">
              Thought Leadership
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
              Insights & <span className="orange-gradient-text">Resources</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-400">
              Analysis, market observations, and strategic playbooks covering Web3 marketing, token architecture, and blockchain expansion.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Covering: Crypto • Listings • Smart Contracts • AI Growth</span>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="glass-card rounded-2xl overflow-hidden group flex flex-col justify-between hover:border-[#FF7900]/40 transition-all duration-300"
            >
              <div>
                {/* Article Image */}
                <div className="relative h-48 w-full overflow-hidden bg-[#181818]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/75 backdrop-blur-md border border-white/10 text-[#FF7900]">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Article Body */}
                <div className="p-6">
                  {/* Meta strip */}
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#FF7900] transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                    {article.summary}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="p-6 pt-0">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 group-hover:text-[#FF7900] transition-colors"
                >
                  <span>Read Full Perspective</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

