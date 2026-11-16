"use client";

export default function PerspectiveGrid() {
  return (
    <div 
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none gpu-accelerated"
      style={{
        transform: "translate3d(0, 0, 0)",
        WebkitTransform: "translate3d(0, 0, 0)",
        willChange: "transform",
      }}
    >
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Subtle Glow Filter for Grid Lines */}
          <filter id="line-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Saturated Orange Neon Glow for Traveling Pulses and Nodes */}
          <filter id="orange-neon-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur3" />
            <feMerge>
              <feMergeNode in="blur3" />
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Mask to keep TOP and LEFT areas 100% pure black */}
          <mask id="hero-floor-mask">
            <rect width="1600" height="1000" fill="url(#mask-floor-radial)" />
          </mask>

          <radialGradient
            id="mask-floor-radial"
            cx="76%"
            cy="88%"
            r="62%"
            fx="80%"
            fy="90%"
          >
            {/* Center of illumination: Bottom-right floor */}
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.35" />
            {/* Fades to pure black towards top (above globe/navbar) and left (behind text) */}
            <stop offset="85%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Pure Glowing Orange Gradient for Traveling Light Pulses (No white) */}
          <linearGradient id="pulse-beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C94A0A" stopOpacity="0" />
            <stop offset="20%" stopColor="#FF7900" stopOpacity="0.5" />
            <stop offset="55%" stopColor="#FF7900" stopOpacity="1" />
            <stop offset="80%" stopColor="#FFA040" stopOpacity="1" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
          </linearGradient>

          {/* Transverse Curve Orange Gradient */}
          <linearGradient id="pulse-transverse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C94A0A" stopOpacity="0" />
            <stop offset="25%" stopColor="#FF7900" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#FFA040" stopOpacity="1" />
            <stop offset="85%" stopColor="#FF7900" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Masked Floor Grid Layer: Zero grid lines at top or left */}
        <g mask="url(#hero-floor-mask)" className="animate-grid-breathe">
          
          {/* ================= 1. PERSPECTIVE FLOOR RAYS ================= */}
          <g stroke="#FF7900" strokeWidth="1.2" strokeOpacity="0.45" filter="url(#line-glow)">
            {/* Faint rays under lower-left */}
            <line x1="1120" y1="490" x2="220" y2="1000" strokeOpacity="0.25" />
            <line x1="1120" y1="490" x2="400" y2="1000" strokeOpacity="0.3" />
            <line x1="1120" y1="490" x2="580" y2="1000" strokeOpacity="0.38" />
            
            {/* Central floor rays radiating from under platform */}
            <line x1="1120" y1="490" x2="760" y2="1000" />
            <line x1="1120" y1="490" x2="940" y2="1000" strokeWidth="1.4" />
            <line x1="1120" y1="490" x2="1120" y2="1000" strokeWidth="1.5" />
            <line x1="1120" y1="490" x2="1300" y2="1000" strokeWidth="1.4" />
            
            {/* Right floor rays spreading into bottom-right */}
            <line x1="1120" y1="490" x2="1480" y2="1000" />
            <line x1="1120" y1="490" x2="1680" y2="940" />
            <line x1="1120" y1="490" x2="1680" y2="800" />
            <line x1="1120" y1="490" x2="1680" y2="670" />
          </g>

          {/* ================= 2. TRANSVERSE FLOOR DEPTH CURVES ================= */}
          <g stroke="#FF7900" strokeWidth="1.2" strokeOpacity="0.42" filter="url(#line-glow)">
            <path d="M 680 545 Q 1120 565 1650 540" strokeOpacity="0.32" strokeWidth="1" />
            <path d="M 540 590 Q 1120 615 1650 585" strokeOpacity="0.35" strokeWidth="1.1" />
            <path d="M 390 645 Q 1120 675 1650 640" strokeOpacity="0.38" strokeWidth="1.2" />
            <path d="M 230 710 Q 1120 748 1650 710" strokeOpacity="0.42" strokeWidth="1.3" />
            <path d="M 80 790 Q 1120 838 1650 795" strokeOpacity="0.46" strokeWidth="1.4" />
            <path d="M -60 885 Q 1120 945 1650 895" strokeOpacity="0.48" strokeWidth="1.5" />
            <path d="M -220 1000 Q 1120 1070 1650 1015" strokeOpacity="0.5" strokeWidth="1.6" />
          </g>

          {/* ================= 3. ANIMATED TRAVELING ENERGY PULSES (Pure Orange, Streamlined) ================= */}
          {/* Ray Stream 1: Downward-right floor ray (1120,490 -> 1480,1000) */}
          <path
            d="M 1120 490 L 1480 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            filter="url(#orange-neon-glow)"
            className="animate-grid-pulse-a"
          />

          {/* Ray Stream 2: Center-down floor ray (1120,490 -> 1120,1000) */}
          <path
            d="M 1120 490 L 1120 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#orange-neon-glow)"
            className="animate-grid-pulse-b"
          />

          {/* Ray Stream 3: Downward-left floor ray (1120,490 -> 760,1000) */}
          <path
            d="M 1120 490 L 760 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#orange-neon-glow)"
            className="animate-grid-pulse-c"
          />

          {/* Ray Stream 4: Right perimeter ray (1120,490 -> 1680,800) */}
          <path
            d="M 1120 490 L 1680 800"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            filter="url(#orange-neon-glow)"
            className="animate-grid-pulse-d"
          />

          {/* Ray Stream 5: Mid-right ray (1120,490 -> 1300,1000) */}
          <path
            d="M 1120 490 L 1300 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#orange-neon-glow)"
            className="animate-grid-pulse-e"
          />

          {/* Ray Stream 6: Mid-left ray (1120,490 -> 940,1000) */}
          <path
            d="M 1120 490 L 940 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#orange-neon-glow)"
            className="animate-grid-pulse-f"
          />

          {/* Transverse Stream 1: Mid-floor depth curve (80,790 -> 1650,795) */}
          <path
            d="M 80 790 Q 1120 838 1650 795"
            fill="none"
            stroke="url(#pulse-transverse-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#orange-neon-glow)"
            className="animate-grid-transverse-pulse-1"
          />

          {/* Transverse Stream 2: Foreground depth curve (-60,885 -> 1650,895) */}
          <path
            d="M -60 885 Q 1120 945 1650 895"
            fill="none"
            stroke="url(#pulse-transverse-grad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            filter="url(#orange-neon-glow)"
            className="animate-grid-transverse-pulse-2"
          />

          {/* ================= 4. CLEAN CIRCULAR INTERSECTION NODES (No Star Flares) ================= */}
          
          {/* Node 1: Main Intersection at (1120, 838) */}
          <g transform="translate(1120, 838)" className="animate-node-subtle-1">
            <circle r="12" fill="#FF7900" opacity="0.3" filter="url(#orange-neon-glow)" />
            <circle r="4" fill="#FFA040" />
            <circle r="1.8" fill="#FFB866" />
          </g>

          {/* Node 2: Right intersection at (1300, 815) */}
          <g transform="translate(1300, 815)" className="animate-node-subtle-2">
            <circle r="12" fill="#FF7900" opacity="0.3" filter="url(#orange-neon-glow)" />
            <circle r="3.8" fill="#FFA040" />
            <circle r="1.6" fill="#FFB866" />
          </g>

          {/* Node 3: Left intersection at (940, 825) */}
          <g transform="translate(940, 825)" className="animate-node-subtle-3">
            <circle r="10" fill="#FF7900" opacity="0.25" filter="url(#orange-neon-glow)" />
            <circle r="3.2" fill="#FFA040" />
            <circle r="1.5" fill="#FFB866" />
          </g>

          {/* Node 4: Foreground center at (1120, 945) */}
          <g transform="translate(1120, 945)" className="animate-node-subtle-2">
            <circle r="14" fill="#FF7900" opacity="0.35" filter="url(#orange-neon-glow)" />
            <circle r="4.5" fill="#FFA040" />
            <circle r="2" fill="#FFB866" />
          </g>

          {/* Node 5: Foreground right at (1300, 925) */}
          <g transform="translate(1300, 925)" className="animate-node-subtle-1">
            <circle r="12" fill="#FF7900" opacity="0.3" filter="url(#orange-neon-glow)" />
            <circle r="3.8" fill="#FFA040" />
            <circle r="1.6" fill="#FFB866" />
          </g>

          {/* Node 6: Floor right edge at (1480, 800) */}
          <g transform="translate(1480, 800)" className="animate-node-subtle-3">
            <circle r="10" fill="#FF7900" opacity="0.25" filter="url(#orange-neon-glow)" />
            <circle r="3" fill="#FFA040" />
            <circle r="1.4" fill="#FFB866" />
          </g>

          {/* Node 7: Mid-left floor intersection at (760, 810) */}
          <g transform="translate(760, 810)" className="animate-node-subtle-1">
            <circle r="9" fill="#FF7900" opacity="0.22" filter="url(#line-glow)" />
            <circle r="2.8" fill="#FFA040" />
            <circle r="1.2" fill="#FFB866" />
          </g>

        </g>
      </svg>
    </div>
  );
}
