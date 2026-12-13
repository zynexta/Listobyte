"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, Clock, Sparkles, BookOpen, X, Check, Share2, Layers } from "lucide-react";

interface Article {
  id: string;
  badge: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  image: string;
  keyPoints: string[];
  fullContent: {
    intro: string;
    section1Title: string;
    section1Text: string;
    section2Title: string;
    section2Text: string;
    takeaways: string[];
  };
}

export default function BlogPreview() {
  const [selectedFilter, setSelectedFilter] = useState("All Topics");
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const categories = ["All Topics", "Exchange Listings", "AI in Web3", "Token Development"];

  const articles: Article[] = [
    {
      id: "insight-1",
      badge: "01 // STRATEGIC PLAYBOOK",
      category: "Exchange Listings",
      title: "Navigating Tier-1 CEX & DEX Listings in 2026: Strategic Roadmaps for Token Founders",
      summary:
        "Key criteria exchanges evaluate before listing approvals, from liquidity depth and on-chain volume to institutional due diligence and legal structuring.",
      date: "Nov 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=1200&q=85",
      keyPoints: [
        "Order Book Depth & Spread Optimization",
        "Multi-Jurisdiction Regulatory Classification",
        "Tier-1 Market Maker Coordination Architecture",
      ],
      fullContent: {
        intro:
          "Securing Tier-1 centralized and decentralized exchange listings in 2026 requires far more than trading volume. Modern listing committees employ advanced quantitative heuristics to evaluate protocol longevity and liquidity health.",
        section1Title: "1. Order Book Resilience & Market Structure",
        section1Text:
          "Exchanges demand verified commitment to tight spreads and healthy bid-ask depth. Relying solely on retail hype no longer satisfies compliance standards. Founders must deploy institutional market-making agreements that guarantee constant liquidity during volatile volatility cycles.",
        section2Title: "2. Strategic Timing & Go-To-Market Alignment",
        section2Text:
          "Timing the secondary market rollout with strategic marketing milestones prevents post-listing token bleed. Synchronizing listing days with major protocol integrations, Tier-1 PR pushes, and active KOL engagement ensures sustainable price discovery.",
        takeaways: [
          "Establish dedicated secondary liquidity reserves prior to application submission.",
          "Prepare auditable smart contract security reports and proof-of-vesting compliance.",
          "Engage professional exchange advisory to fast-track institutional introductions.",
        ],
      },
    },
    {
      id: "insight-2",
      badge: "02 // AI RESEARCH BRIEF",
      category: "AI in Web3",
      title: "AI-Powered Growth Workflows: Transforming Web3 Community Management & Retention",
      summary:
        "How autonomous agent telemetry and sentiment models identify high-conviction token contributors while filtering bot sybils.",
      date: "Nov 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=85",
      keyPoints: [
        "Autonomous Telegram & Discord Telemetry",
        "Sybil Attack Filter Algorithms",
        "Algorithmic Contributor Ingestion",
      ],
      fullContent: {
        intro:
          "Community farming and airdrop hunters have diluted traditional Web3 metrics. AI-driven workflows empower growth leads to separate genuine token evangelists from automated extraction bots.",
        section1Title: "1. Real-Time Sentiment & On-Chain Graphing",
        section1Text:
          "By connecting chat sentiment telemetry directly to wallet transaction graphs, growth teams can immediately identify which community members are long-term holders versus short-term flippers.",
        section2Title: "2. Algorithmic Community Nurturing",
        section2Text:
          "Autonomous conversational agents answer protocol documentation queries 24/7, onboard developers smoothly, and escalate institutional inquiries directly to executive advisory teams.",
        takeaways: [
          "Deploy AI-assisted moderation to eliminate 99% of phishing and scam links.",
          "Weight community rewards based on verifiable on-chain protocol utility.",
          "Automate cross-platform growth campaigns across Telegram, X, and Discord.",
        ],
      },
    },
    {
      id: "insight-3",
      badge: "03 // PROTOCOL FRAMEWORK",
      category: "Token Development",
      title: "Tokenomics Engineering: Sustainable Vesting and Value Accrual Frameworks",
      summary:
        "Designing incentive-aligned token models that balance early investor returns with sustainable protocol treasury health and utility.",
      date: "Oct 2026",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=85",
      keyPoints: [
        "Deflationary Staking & Buyback Mechanics",
        "Dynamic Vesting Cliff Algorithms",
        "Treasury Runway Sustainability",
      ],
      fullContent: {
        intro:
          "Flawed tokenomics remains the leading cause of Web3 project failure after token generation events (TGE). Engineering sustainable token sinks is critical for long-term survival.",
        section1Title: "1. Avoiding The Low Float / High FDV Trap",
        section1Text:
          "Aggressive early unlocks without organic fee capture inevitably lead to severe token depreciation. Sustainable architectures mandate gradual emissions tied directly to real on-chain protocol revenue and usage milestones.",
        section2Title: "2. Real Yield & Buyback Architecture",
        section2Text:
          "Tokens backed by programmatic fee distribution, staking governance rights, and decentralized utility retain conviction even through extended bear market cycles.",
        takeaways: [
          "Model multi-year emission curves with stress tests for 80% market drawdowns.",
          "Incorporate milestone-gated vesting for founders and early advisory pools.",
          "Align token sinks with primary protocol transaction velocity.",
        ],
      },
    },
  ];

  const filteredArticles =
    selectedFilter === "All Topics"
      ? articles
      : articles.filter((a) => a.category === selectedFilter);

  const featuredArticle = filteredArticles[0] || articles[0];
  const sideArticles = filteredArticles.length > 1 ? filteredArticles.slice(1) : articles.slice(1);

  return (
    <section id="insights" className="relative py-12 sm:py-16 lg:py-20 bg-[#070709] border-t border-white/5 text-white overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[650px] h-[350px] bg-[#FF8A00]/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[300px] bg-[#FF7900]/5 blur-[130px] pointer-events-none rounded-full" />

      {/* Main Section Container: 1440px max width */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        
        {/* ==================================================== */}
        {/* SECTION HEADER: Compact Editorial Navigation         */}
        {/* ==================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10 lg:mb-12">
          <div className="max-w-2xl">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/30 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-3 shadow-[0_0_15px_rgba(255,121,0,0.15)]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7900]" />
              <span>Thought Leadership & Research</span>
            </div>

            {/* Main Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-white leading-[1.12] mb-2.5">
              Insights & <span className="text-[#FF8A00] drop-shadow-[0_0_30px_rgba(255,138,0,0.45)]">Strategic Playbooks</span>
            </h2>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed max-w-xl">
              Proprietary analysis, market observations, and execution frameworks from the Listobyte advisory desk.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-[#0E0E12] border border-white/10 p-1.5 rounded-2xl w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  selectedFilter === cat
                    ? "bg-[#FF7900] text-white shadow-[0_0_15px_rgba(255,121,0,0.4)] scale-[1.02]"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ==================================================== */}
        {/* ASYMMETRICAL EDITORIAL BENTO SHOWCASE                 */}
        {/* 7 Columns Hero Feature + 5 Columns Stacked Briefs    */}
        {/* ==================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          
          {/* ================================================== */}
          {/* LEFT: HERO FEATURED STRATEGIC REPORT (Col 1-7)     */}
          {/* ================================================== */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="rounded-[22px] sm:rounded-[26px] bg-[#0A0A0E] border border-white/10 hover:border-[#FF7900]/40 transition-all duration-500 overflow-hidden group flex flex-col justify-between h-full shadow-[0_10px_35px_rgba(0,0,0,0.6)] relative">
              
              <div>
                {/* Hero Cinematic Cover Image (Balanced compact height) */}
                <div className="relative h-44 sm:h-52 lg:h-56 w-full overflow-hidden bg-black/60">
                  <Image
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    priority
                  />
                  
                  {/* Subtle dark gradient overlay blending into card */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0E] via-transparent to-black/30 pointer-events-none" />

                  {/* Top Floating Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                    <span className="px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase bg-black/80 backdrop-blur-md border border-[#FF7900]/50 text-[#FFA834] shadow-[0_0_15px_rgba(255,121,0,0.25)]">
                      {featuredArticle.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-black/75 backdrop-blur-md border border-white/10 text-gray-300">
                      {featuredArticle.badge}
                    </span>
                  </div>
                </div>

                {/* Hero Content Body */}
                <div className="p-5 sm:p-6 lg:p-7">
                  {/* Meta Strip */}
                  <div className="flex items-center gap-3.5 text-xs font-medium text-gray-400 mb-2">
                    <span className="flex items-center gap-1.5 text-gray-300">
                      <Calendar className="w-3.5 h-3.5 text-[#FF7900]" />
                      {featuredArticle.date}
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-300">
                      <Clock className="w-3.5 h-3.5 text-[#FF7900]" />
                      {featuredArticle.readTime}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-lg sm:text-xl lg:text-[22px] font-bold text-white tracking-tight leading-snug mb-2 group-hover:text-[#FFA834] transition-colors">
                    {featuredArticle.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-[13px] text-gray-300 leading-relaxed mb-3.5 font-normal line-clamp-2">
                    {featuredArticle.summary}
                  </p>

                  {/* Key Takeaways Pills */}
                  <div className="space-y-1.5 mb-4 pt-3 border-t border-white/5">
                    <span className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wider block">
                      Core Strategy Highlights:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {featuredArticle.keyPoints.map((point) => (
                        <span
                          key={point}
                          className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10.5px] font-medium text-gray-200"
                        >
                          ✓ {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button: Exact Hero Style */}
              <div className="p-5 sm:p-7 pt-0">
                <button
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="relative inline-flex items-center justify-center gap-3 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-xs sm:text-[13px] font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-95 overflow-hidden group cursor-pointer w-full sm:w-auto"
                >
                  {/* Sideways sliding light streak on mouse hover */}
                  <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />

                  <BookOpen className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 relative z-10 shrink-0" />
                  <span className="relative z-10 font-semibold tracking-wide">Read Full Strategic Perspective</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10 shrink-0" />
                </button>
              </div>

            </div>
          </div>

          {/* ================================================== */}
          {/* RIGHT: TWO SPECIALIZED INTELLIGENCE BRIEFS (Col 8-12) */}
          {/* ================================================== */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            {sideArticles.map((article) => (
              <div
                key={article.id}
                className="rounded-[22px] sm:rounded-[26px] bg-[#0A0A0E] border border-white/10 hover:border-[#FF7900]/40 transition-all duration-500 overflow-hidden group flex flex-col justify-between flex-1 shadow-[0_8px_30px_rgba(0,0,0,0.5)] p-4 sm:p-5 lg:p-6 relative"
              >
                <div>
                  {/* Top Meta Strip */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-bold tracking-wide uppercase bg-[#FF7900]/10 border border-[#FF7900]/30 text-[#FFA834]">
                      {article.category}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">
                      {article.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base lg:text-[17px] font-bold text-white tracking-tight leading-snug mb-1.5 group-hover:text-[#FFA834] transition-colors">
                    {article.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-gray-300 leading-relaxed mb-2.5 line-clamp-2">
                    {article.summary}
                  </p>

                  {/* Key Highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {article.keyPoints.slice(0, 2).map((point) => (
                      <span
                        key={point}
                        className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/5 text-[10px] text-gray-300 font-medium"
                      >
                        • {point}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Row: Date & Action Link */}
                <div className="pt-2.5 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-[11px] text-gray-400">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>

                  <button
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7900] hover:text-[#FFA033] transition-colors cursor-pointer group/link"
                  >
                    <span>Read Perspective</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      {/* ==================================================== */}
      {/* LUXURY ARTICLE READER MODAL                          */}
      {/* ==================================================== */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0C0C10] border border-white/15 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(255,121,0,0.2)] overflow-hidden flex flex-col">
            
            {/* Modal Top Bar */}
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#0E0E14]">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-[#FF7900]/15 border border-[#FF7900]/40 text-[#FFA834]">
                  {activeArticle.category}
                </span>
                <span className="text-xs font-mono text-gray-400">
                  {activeArticle.readTime}
                </span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {/* Title */}
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                {activeArticle.title}
              </h2>

              {/* Date & Tag */}
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span>Published: {activeArticle.date}</span>
                <span>•</span>
                <span>Listobyte Web3 Advisory Desk</span>
              </div>

              {/* Article Image Cover */}
              <div className="relative h-48 sm:h-64 w-full rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Intro Text */}
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-medium">
                {activeArticle.fullContent.intro}
              </p>

              {/* Section 1 */}
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-white tracking-tight">
                  {activeArticle.fullContent.section1Title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {activeArticle.fullContent.section1Text}
                </p>
              </div>

              {/* Section 2 */}
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-white tracking-tight">
                  {activeArticle.fullContent.section2Title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {activeArticle.fullContent.section2Text}
                </p>
              </div>

              {/* Strategic Takeaways Box */}
              <div className="p-5 rounded-2xl bg-[#FF7900]/10 border border-[#FF7900]/30 space-y-3">
                <h4 className="text-sm font-bold text-[#FFA834] uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FFA834]" />
                  <span>Strategic Takeaways for Founders</span>
                </h4>
                <ul className="space-y-2">
                  {activeArticle.fullContent.takeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-200">
                      <span className="text-[#FF7900] font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Call to Action */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div>
                  <h4 className="text-sm font-bold text-white">Execute This Strategy With Us</h4>
                  <p className="text-xs text-gray-400">Direct consultation with Listobyte senior strategists.</p>
                </div>
                <a
                  href="https://t.me/Rafikc"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setActiveArticle(null)}
                  className="relative inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#0E0E0E]/80 hover:bg-[#141414] border border-[#FF7900] shadow-[0_0_20px_rgba(255,121,0,0.35)] hover:shadow-[0_0_30px_rgba(255,121,0,0.55)] text-white text-xs font-semibold backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-95 overflow-hidden group cursor-pointer w-full sm:w-auto"
                >
                  <span className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-[#FF7900]/30 to-transparent pointer-events-none" />
                  <span className="relative z-10 font-semibold">Initiate Project Advisory</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FF7900] stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 relative z-10" />
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
