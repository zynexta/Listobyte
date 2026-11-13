export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  description: string;
  shortDesc: string;
  image: string;
  iconName: string;
  tags: string[];
  heroBadge: string;
  headline: string;
  deliverables: {
    title: string;
    description: string;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "crypto-web3-marketing",
    number: "01",
    title: "Crypto & Web3 Marketing",
    description:
      "Build visibility, attract the right audience and grow your blockchain project through strategic marketing, social media, KOL campaigns, community management and growth strategies.",
    shortDesc: "Strategic marketing, KOL campaigns, and community growth.",
    image: "/images/services/service-crypto-marketing.webp",
    iconName: "Megaphone",
    tags: ["KOL Outreach", "Community Scaling", "Social Strategy", "Growth Loops"],
    heroBadge: "Growth & Community Architecture",
    headline: "Accelerate Protocol Visibility & Build Loyal Web3 Communities",
    deliverables: [
      {
        title: "Tier-1 Key Opinion Leader (KOL) Campaigns",
        description:
          "Vetted Web3 influencers, alpha hunters, and thought leaders across X (Twitter), YouTube, and Telegram with verified engagement metrics.",
      },
      {
        title: "Viral Social Media & Content Engineering",
        description:
          "High-impact threads, meme culture integration, narrative positioning, and organic growth loops tailored for crypto-native audiences.",
      },
      {
        title: "Discord & Telegram Community Scalability",
        description:
          "24/7 technical moderation, gamified quest structures (Zealy/Galxe), ambassador programs, and automated anti-bot protection.",
      },
      {
        title: "Performance User Acquisition & Paid Ads",
        description:
          "Crypto ad networks (CoinZilla, Bitmedia), Google Ads compliance, and conversion-optimized funnels for wallet connectivity.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Narrative Audit & Positioning",
        description: "We analyze your protocol USP, competitor landscapes, and craft a compelling market narrative.",
      },
      {
        step: "02",
        title: "KOL Selection & Channel Strategy",
        description: "Data-driven influencer matching aligned with your protocol niche, tokenomics, and target regions.",
      },
      {
        step: "03",
        title: "Omnichannel Campaign Activation",
        description: "Coordinated content rollouts, Spaces events, PR announcements, and community incentives.",
      },
      {
        step: "04",
        title: "Retention & Ecosystem Expansion",
        description: "Converting initial attention into long-term holders, liquidity providers, and protocol ambassadors.",
      },
    ],
    metaTitle: "Crypto & Web3 Marketing Agency | Growth, KOLs & Community | Listobyte",
    metaDescription:
      "Scale your blockchain project with Listobyte's data-driven Web3 marketing. High-ROI KOL campaigns, viral social strategies, and community acquisition.",
    keywords: [
      "crypto marketing agency",
      "web3 marketing",
      "blockchain growth agency",
      "crypto KOL campaigns",
      "web3 community management",
      "telegram crypto marketing",
    ],
  },
  {
    slug: "cex-dex-listing-support",
    number: "02",
    title: "CEX & DEX Listing Support",
    description:
      "Navigate the exchange listing process with strategic guidance, exchange introductions, documentation preparation and listing coordination.",
    shortDesc: "Strategic exchange listing, guidance & go-to-market support.",
    image: "/images/services/service-cex-dex-listing.webp",
    iconName: "ArrowLeftRight",
    tags: ["Tier-1 Introductions", "Listing Docs", "DEX Launchpads", "Advisory"],
    heroBadge: "Exchange Relations & Advisory",
    headline: "Fast-Track Global Liquidity on Premier Centralized & Decentralized Exchanges",
    deliverables: [
      {
        title: "Direct Tier-1 & Tier-2 CEX Introductions",
        description:
          "Established relationships with Binance, Bybit, OKX, KuCoin, Gate.io, MEXC, and Bitget listing management teams.",
      },
      {
        title: "Institutional Listing Due Diligence",
        description:
          "Comprehensive legal opinion coordination, compliance audit documentation, token utility validation, and code verification.",
      },
      {
        title: "DEX Launchpad & Liquidity Bootstrapping",
        description:
          "Uniswap v3, Raydium, PancakeSwap pool deployment, Liquidity Bootstrapping Pools (LBPs), and anti-sniper bot mechanisms.",
      },
      {
        title: "Listing Day Execution & PR Co-marketing",
        description:
          "Exchange banner coordination, joint AMA sessions, launchpad promotion, and high-visibility listing announcements.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Listing Readiness Assessment",
        description: "Review of token distribution, legal structuring, audit reports, and on-chain metrics.",
      },
      {
        step: "02",
        title: "Exchange Partner Shortlisting",
        description: "Matching token liquidity profile with exchange user demographics, fee tiers, and geographic reach.",
      },
      {
        step: "03",
        title: "Application & Term Negotiation",
        description: "Submission handling, security deposits, listing fees, and marketing commitment negotiation.",
      },
      {
        step: "04",
        title: "Coordinated TGE & Launch Support",
        description: "Seamless launch day order book setup, technical verification, and multi-channel hype generation.",
      },
    ],
    metaTitle: "CEX & DEX Exchange Listing Advisory & Support | Listobyte",
    metaDescription:
      "Secure listings on Tier-1 and Tier-2 crypto exchanges. Complete documentation, direct exchange introductions, and launch coordination by Listobyte.",
    keywords: [
      "crypto exchange listing service",
      "cex listing advisory",
      "dex launchpad support",
      "binance listing advisory",
      "bybit listing support",
      "gate io listing",
    ],
  },
  {
    slug: "blockchain-smart-contract-development",
    number: "03",
    title: "Blockchain & Smart Contract Development",
    description:
      "Build blockchain-powered solutions, token contracts, decentralised applications and Web3 platforms with suitable development architecture.",
    shortDesc: "Smart contracts, dApps, security audits & Web3 platforms.",
    image: "/images/services/service-blockchain-dev.webp",
    iconName: "Code2",
    tags: ["Solidity / EVM", "Contract Audits", "Custom dApps", "Rust / Solana"],
    heroBadge: "Protocol Engineering & Security",
    headline: "Battle-Tested Smart Contracts & High-Performance Decentralized Architectures",
    deliverables: [
      {
        title: "Custom Smart Contract Engineering",
        description:
          "ERC-20, ERC-721A, ERC-1155, ERC-4337 (Account Abstraction), and Solana SPL program development with gas optimization.",
      },
      {
        title: "Full-Stack dApp & Web3 Architecture",
        description:
          "Responsive Next.js/React frontends, wagmi/viem/ethers integrations, wallet connect, Subgraphs (The Graph), and indexing backends.",
      },
      {
        title: "Staking, Yield & Vesting Vaults",
        description:
          "Institutional staking mechanics, non-custodial yield generators, cliff vesting release contracts, and governance systems.",
      },
      {
        title: "Security Auditing & Penetration Testing",
        description:
          "Formal verification, fuzz testing, reentrancy audits, front-running defenses, and coordination with top-tier audit firms.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Architecture & Threat Modeling",
        description: "Designing contract interactions, gas efficiency benchmarks, and security attack-vector analyses.",
      },
      {
        step: "02",
        title: "Test-Driven Development (TDD)",
        description: "Hardhat/Foundry comprehensive test suites with 100% code coverage across all core invariants.",
      },
      {
        step: "03",
        title: "Audit & Testnet Deployment",
        description: "Third-party audit review, mitigation implementation, and multi-network testnet stress testing.",
      },
      {
        step: "04",
        title: "Mainnet Deployment & Monitoring",
        description: "Verified contract deployment, multisig ownership setup, and automated on-chain anomaly monitoring.",
      },
    ],
    metaTitle: "Smart Contract & Blockchain Development Company | Listobyte",
    metaDescription:
      "Enterprise-grade smart contract development, custom dApps, and blockchain solutions on Ethereum, Solana, and EVM Layer-2s.",
    keywords: [
      "smart contract development",
      "blockchain development agency",
      "solidity development company",
      "dapp development",
      "solana rust development",
      "web3 smart contract audit",
    ],
  },
  {
    slug: "market-making-liquidity-solutions",
    number: "04",
    title: "Market Making & Liquidity Solutions",
    description:
      "Explore liquidity strategies, market structure planning and market-making support for eligible digital asset projects.",
    shortDesc: "Liquidity architecture, spread optimization & orderbook depth.",
    image: "/images/services/service-market-making.webp",
    iconName: "Coins",
    tags: ["Orderbook Depth", "Liquidity Arch", "Spread Opt", "CEX/DEX Support"],
    heroBadge: "Quantitative Market Structure",
    headline: "Maintain Organic Order Book Depth, Tight Spreads & Global Liquidity Stability",
    deliverables: [
      {
        title: "CEX & DEX Liquidity Provisioning",
        description:
          "Algorithmic market-making integration across multiple centralized order books and automated market makers (AMMs).",
      },
      {
        title: "Bid-Ask Spread Optimization",
        description:
          "Continuous tight bid-ask spreads to prevent slippage, protect retail traders, and reduce inorganic volatility.",
      },
      {
        title: "Token Inflow & Outflow Analytics",
        description:
          "Real-time institutional dashboards tracking on-chain wallet movements, exchange inflows, and arbitrage opportunities.",
      },
      {
        title: "Institutional Market Maker Introductions",
        description:
          "Access to Tier-1 institutional crypto liquidity providers with compliant lending agreements and performance KPIs.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Token Liquidity Modeling",
        description: "Evaluating circulating supply, trading pair velocity, and required pool depth across venues.",
      },
      {
        step: "02",
        title: "Algorithm Calibration",
        description: "Fine-tuning quantitative market-making parameters, inventory risk limits, and hedging strategies.",
      },
      {
        step: "03",
        title: "Cross-Venue Execution",
        description: "Deploying market-making bots to maintain 24/7 liquidity and eliminate cross-exchange price discrepancies.",
      },
      {
        step: "04",
        title: "Ongoing Monitoring & Reporting",
        description: "Weekly volume analytics, depth reports, spread retention metrics, and market health summaries.",
      },
    ],
    metaTitle: "Crypto Market Making & Liquidity Solutions | Listobyte",
    metaDescription:
      "Optimize orderbook depth, tight spreads, and liquidity architecture for digital asset tokens across major CEX and DEX platforms.",
    keywords: [
      "crypto market making",
      "web3 liquidity solutions",
      "token liquidity management",
      "crypto order book depth",
      "dex market maker",
      "amm liquidity provider",
    ],
  },
  {
    slug: "token-development-consulting",
    number: "05",
    title: "Token Development & Consulting",
    description:
      "From token architecture and tokenomics planning to deployment strategy, support your project's technical and business foundations.",
    shortDesc: "Tokenomics modeling, vesting contracts & utility architecture.",
    image: "/images/services/service-token-dev.webp",
    iconName: "Layers3",
    tags: ["Tokenomics", "Vesting Contracts", "Utility Design", "Incentive Loops"],
    heroBadge: "Tokenomics & Economic Engineering",
    headline: "Engineer Sustainable Tokenomics & Economically Resilient Web3 Ecosystems",
    deliverables: [
      {
        title: "Mathematical Tokenomics Modeling",
        description:
          "Circulating vs. fully diluted valuation (FDV) models, dynamic inflation/deflation mechanics, and burn mechanisms.",
      },
      {
        title: "Institutional Vesting & Cliff Schedules",
        description:
          "Investor, team, advisor, and ecosystem vesting timelines structured to prevent post-TGE sell-off cliffs.",
      },
      {
        title: "Utility Architecture & Value Capture",
        description:
          "Designing staking incentives, governance weight, fee distribution, and token sinks that drive real organic demand.",
      },
      {
        title: "Whitepaper & Tokenomics Pitch Decks",
        description:
          "Institutional-grade documentation and financial models tailored for venture capital due diligence and retail clarity.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Ecosystem Utility Mapping",
        description: "Determining where token velocity occurs and how economic value accrues to long-term token holders.",
      },
      {
        step: "02",
        title: "Financial Simulation & Stress Testing",
        description: "Monte Carlo simulations testing bull and bear market scenarios, sell pressures, and staking participation rates.",
      },
      {
        step: "03",
        title: "Smart Contract Vesting Setup",
        description: "Writing transparent, un-ruggable vesting smart contracts with verifiable on-chain unlock schedules.",
      },
      {
        step: "04",
        title: "Investor Presentation & Rollout",
        description: "Preparing documentation, token generation event (TGE) timelines, and strategic public distribution.",
      },
    ],
    metaTitle: "Tokenomics Consulting & Token Development Agency | Listobyte",
    metaDescription:
      "Design sustainable, investor-grade tokenomics with Listobyte. Value capture mechanisms, vesting schedules, and token deployment architecture.",
    keywords: [
      "tokenomics consulting",
      "token development agency",
      "crypto tokenomics design",
      "web3 economic modeling",
      "token vesting contract",
      "tge strategy",
    ],
  },
  {
    slug: "web3-branding-pr",
    number: "06",
    title: "Web3 Branding & PR",
    description:
      "Establish a strong project identity through brand strategy, pitch decks, public relations, press releases and communications.",
    shortDesc: "Brand identity, crypto media PR & institutional pitch decks.",
    image: "/images/services/service-web3-branding.webp",
    iconName: "Rocket",
    tags: ["Crypto Media PR", "Pitch Decks", "Visual Identity", "Executive Comms"],
    heroBadge: "Brand Identity & Media Outreach",
    headline: "Position Your Protocol with World-Class Web3 Visuals & Global Crypto PR",
    deliverables: [
      {
        title: "Tier-1 Crypto Media Press Releases",
        description:
          "Guaranteed editorial and syndicated distribution on CoinTelegraph, CoinDesk, Decrypt, Blockworks, and Yahoo Finance.",
      },
      {
        title: "Cyber-Aesthetic Web3 Visual Identity",
        description:
          "Futuristic logo design, brand design systems, 3D assets, typography guidelines, and social media brand kits.",
      },
      {
        title: "Investor Pitch Decks & One-Pagers",
        description:
          "Visually stunning, narrative-driven decks built specifically to close Tier-1 crypto VCs and family offices.",
      },
      {
        title: "Executive Thought Leadership & Ghostwriting",
        description:
          "Positioning founders as industry authorities through op-eds, viral Twitter/X essays, and keynote presentation design.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Brand Strategy & Core Identity",
        description: "Defining brand voice, visual aesthetics, color palettes, and emotional positioning in the Web3 sphere.",
      },
      {
        step: "02",
        title: "Design System & Asset Creation",
        description: "Producing complete design kits including 3D elements, iconography, motion graphics, and deck templates.",
      },
      {
        step: "03",
        title: "Media Angle & Pitch Formulation",
        description: "Crafting newsworthy story angles around protocol milestones, fundraising, or technological breakthroughs.",
      },
      {
        step: "04",
        title: "Global Syndication & Momentum",
        description: "Distributing announcements across major crypto news outlets and amplifying via social channels.",
      },
    ],
    metaTitle: "Web3 Branding & Crypto PR Agency | Listobyte",
    metaDescription:
      "Build a world-class Web3 brand identity and achieve global crypto media coverage with CoinTelegraph, CoinDesk, and Decrypt PR campaigns.",
    keywords: [
      "web3 branding agency",
      "crypto pr agency",
      "blockchain public relations",
      "crypto pitch deck design",
      "cointelegraph pr",
      "coindesk press release",
    ],
  },
];
