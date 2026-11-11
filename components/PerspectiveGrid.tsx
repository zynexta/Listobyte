"use client";

export default function PerspectiveGrid() {
  return (
    <div 
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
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

          {/* Intense Neon Flare for Prominent Intersection Nodes */}
          <filter id="super-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur2" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="24" result="blur3" />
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

          {/* Gradient for Traveling Light Pulses */}
          <linearGradient id="pulse-beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7900" stopOpacity="0" />
            <stop offset="30%" stopColor="#FF7900" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#FFAA4D" stopOpacity="1" />
            <stop offset="75%" stopColor="#FFFFFF" stopOpacity="1" />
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

          {/* ================= 3. ANIMATED TRAVELING ENERGY PULSES (Floor Only) ================= */}
          {/* Pulse Ray 1: Downward-right floor ray */}
          <path
            d="M 1120 490 L 1480 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-a"
          />

          {/* Pulse Ray 2: Center-down floor ray */}
          <path
            d="M 1120 490 L 1120 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-b"
          />

          {/* Pulse Ray 3: Downward-left floor ray */}
          <path
            d="M 1120 490 L 760 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-c"
          />

          {/* Pulse Ray 4: Right perimeter ray */}
          <path
            d="M 1120 490 L 1680 800"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-d"
          />

          {/* Transverse Pulse 1: Mid-floor depth curve */}
          <path
            d="M 80 790 Q 1120 838 1650 795"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-transverse-pulse"
          />

          {/* Transverse Pulse 2: Foreground depth curve */}
          <path
            d="M -60 885 Q 1120 945 1650 895"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-d"
          />

          {/* ================= 4. PROMINENT ILLUMINATED INTERSECTION NODES (Floor Only) ================= */}
          
          {/* Node 1: Prominent Star Flare at (1120, 838) */}
          <g transform="translate(1120, 838)" className="animate-node-sparkle-1">
            <circle r="20" fill="#FF7900" opacity="0.32" filter="url(#super-glow)" />
            <circle r="6" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2.2" fill="#FFFFFF" />
            <path d="M -26 0 L 26 0 M 0 -26 L 0 26" stroke="#FFE4B5" strokeWidth="1.5" opacity="0.9" />
            <path d="M -12 -12 L 12 12 M -12 12 L 12 -12" stroke="#FFA040" strokeWidth="0.8" opacity="0.6" />
          </g>

          {/* Node 2: Bright Flare at (1300, 815) */}
          <g transform="translate(1300, 815)" className="animate-node-sparkle-2">
            <circle r="22" fill="#FF7900" opacity="0.35" filter="url(#super-glow)" />
            <circle r="6.5" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2.4" fill="#FFFFFF" />
            <path d="M -28 0 L 28 0 M 0 -28 L 0 28" stroke="#FFE4B5" strokeWidth="1.5" opacity="0.95" />
          </g>

          {/* Node 3: Bright Flare at (940, 825) */}
          <g transform="translate(940, 825)" className="animate-node-sparkle-3">
            <circle r="18" fill="#FF7900" opacity="0.3" filter="url(#super-glow)" />
            <circle r="5.5" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2" fill="#FFFFFF" />
            <path d="M -22 0 L 22 0 M 0 -22 L 0 22" stroke="#FFE4B5" strokeWidth="1.4" opacity="0.85" />
          </g>

          {/* Node 4: Foreground Node at (1120, 945) */}
          <g transform="translate(1120, 945)" className="animate-node-sparkle-2">
            <circle r="24" fill="#FF7900" opacity="0.4" filter="url(#super-glow)" />
            <circle r="7" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2.5" fill="#FFFFFF" />
            <path d="M -30 0 L 30 0 M 0 -30 L 0 30" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.95" />
          </g>

          {/* Node 5: Foreground Right Node at (1300, 925) */}
          <g transform="translate(1300, 925)" className="animate-node-sparkle-1">
            <circle r="20" fill="#FF7900" opacity="0.35" filter="url(#super-glow)" />
            <circle r="6" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2.2" fill="#FFFFFF" />
            <path d="M -24 0 L 24 0 M 0 -24 L 0 24" stroke="#FFE4B5" strokeWidth="1.4" opacity="0.9" />
          </g>

          {/* Node 6: Floor Right Edge at (1480, 800) */}
          <g transform="translate(1480, 800)" className="animate-node-sparkle-3">
            <circle r="18" fill="#FF7900" opacity="0.3" filter="url(#super-glow)" />
            <circle r="5" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="1.8" fill="#FFFFFF" />
            <path d="M -20 0 L 20 0 M 0 -20 L 0 20" stroke="#FFC080" strokeWidth="1.2" opacity="0.85" />
          </g>

          {/* Node 7: Mid-left floor intersection at (760, 810) */}
          <g transform="translate(760, 810)" className="animate-node-sparkle-1">
            <circle r="16" fill="#FF7900" opacity="0.25" filter="url(#line-glow)" />
            <circle r="4.5" fill="#FFA84D" />
            <circle r="1.6" fill="#FFFFFF" />
            <path d="M -16 0 L 16 0 M 0 -16 L 0 16" stroke="#FFA84D" strokeWidth="1" opacity="0.75" />
          </g>

        </g>
      </svg>
    </div>
  );
}
