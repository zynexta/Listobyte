export interface Project {
  id: string;
  name: string;
  category: string;
  status: string;
  description: string;
  services: string[];
  image: string;
  stats?: {
    metric: string;
    label: string;
  };
}

export const projectsData: Project[] = [
  {
    id: "case-1",
    name: "DeFi Lending & Liquidity Protocol",
    category: "Decentralized Finance",
    status: "Verified Web3 Execution",
    description:
      "Comprehensive go-to-market strategy, liquidity pool coordination, and community acquisition campaigns.",
    services: ["Crypto Marketing", "Liquidity Architecture", "KOL Outreach"],
    image: "/images/portfolio/defi-cubes.webp",
    stats: {
      metric: "$45M+",
      label: "TVL Attracted",
    },
  },
  {
    id: "case-2",
    name: "Cross-Chain Gaming & NFT Ecosystem",
    category: "Gaming / Metaverse",
    status: "Strategic Execution",
    description:
      "Full-funnel Web3 marketing, smart contract deployment support, and international exchange listing advisory.",
    services: ["CEX/DEX Listing", "Smart Contracts", "Community Growth"],
    image: "/images/portfolio/gaming-controller.webp",
    stats: {
      metric: "180K+",
      label: "Active Players",
    },
  },
  {
    id: "case-3",
    name: "Enterprise Layer-1 Token Architecture",
    category: "Infrastructure",
    status: "Protocol Architecture",
    description:
      "Tokenomics engineering, vesting contract development, and institutional PR rollout across major digital asset publications.",
    services: ["Token Development", "Web3 PR & Branding", "Tokenomics"],
    image: "/images/portfolio/layer1-token.webp",
    stats: {
      metric: "Tier-1",
      label: "Exchange Listings",
    },
  },
  {
    id: "case-4",
    name: "AI-Powered Decentralized Oracle Mesh",
    category: "AI & DePIN",
    status: "Network Integration",
    description:
      "High-throughput cross-chain data verification, cryptographic validator incentives, and Tier-1 market maker coordination.",
    services: ["DePIN Marketing", "Oracle Architecture", "Validator Growth"],
    image: "/images/portfolio/ai-oracle.webp",
    stats: {
      metric: "50M+",
      label: "Daily Queries",
    },
  },
  {
    id: "case-5",
    name: "Institutional RWA Tokenization Vaults",
    category: "RWA & Tokenization",
    status: "Institutional DeFi",
    description:
      "Regulatory-aligned fractional asset vaults, on-chain secondary liquidity pools, and global family office capital roadshows.",
    services: ["RWA Structuring", "Institutional PR", "Vesting Architecture"],
    image: "/images/portfolio/rwa-vault.webp",
    stats: {
      metric: "$120M",
      label: "Assets Tokenized",
    },
  },
  {
    id: "case-6",
    name: "Zero-Knowledge L2 Scalability Bridge",
    category: "Layer-2 & ZK-Rollups",
    status: "Mainnet Ecosystem",
    description:
      "Ultra-low latency cryptographic proof infrastructure, EVM-compatible liquidity bridge, and developer ecosystem grant rollout.",
    services: ["Developer Relations", "ZK Security", "Exchange Advisory"],
    image: "/images/portfolio/zk-rollup.webp",
    stats: {
      metric: "2,400+",
      label: "TPS Scalability",
    },
  },
];

