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
          {/* Subtle Glow Filter for Nodes and Light Beams */}
          <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="strong-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Radial Mask to keep left side 100% pure black and fade edges smoothly */}
          <mask id="grid-fade-mask">
            <rect width="1600" height="1000" fill="url(#mask-gradient)" />
          </mask>

          <radialGradient
            id="mask-gradient"
            cx="75%"
            cy="65%"
            r="65%"
            fx="78%"
            fy="60%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.25" />
            <stop offset="85%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Linear gradient along perspective lines */}
          <linearGradient id="ray-grad-main" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7900" stopOpacity="0.2" />
            <stop offset="40%" stopColor="#FF7900" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C94A0A" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="pulse-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFA040" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="70%" stopColor="#FF7900" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="node-halo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="40%" stopColor="#FFA040" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Masked Grid Layer (Completely hidden on left side) */}
        <g mask="url(#grid-fade-mask)" className="animate-grid-breathe">
          
          {/* Base Perspective Floor Rays (Vanishing Point at V(1160, 470)) */}
          <g stroke="#FF7900" strokeOpacity="0.32" strokeWidth="1">
            {/* Rays towards bottom-left (fade out under rocks) */}
            <line x1="1160" y1="470" x2="380" y2="1000" strokeOpacity="0.25" />
            <line x1="1160" y1="470" x2="520" y2="1000" strokeOpacity="0.3" />
            <line x1="1160" y1="470" x2="680" y2="1000" />
            <line x1="1160" y1="470" x2="860" y2="1000" />
            <line x1="1160" y1="470" x2="1060" y2="1000" />
            <line x1="1160" y1="470" x2="1260" y2="1000" />
            <line x1="1160" y1="470" x2="1460" y2="1000" />
            <line x1="1160" y1="470" x2="1620" y2="980" />
            
            {/* Rays towards right perimeter */}
            <line x1="1160" y1="470" x2="1650" y2="820" />
            <line x1="1160" y1="470" x2="1650" y2="680" />
            <line x1="1160" y1="470" x2="1650" y2="550" />
            <line x1="1160" y1="470" x2="1650" y2="440" />
            <line x1="1160" y1="470" x2="1650" y2="340" strokeOpacity="0.2" />
          </g>

          {/* Transverse Perspective Grid Depth Lines (Curved/horizontal rungs) */}
          <g stroke="#FF7900" strokeOpacity="0.28" strokeWidth="1">
            {/* Far Horizon lines (dense) */}
            <path d="M 960 510 Q 1260 520 1620 500" strokeOpacity="0.2" />
            <path d="M 880 535 Q 1230 550 1620 530" strokeOpacity="0.22" />
            <path d="M 790 568 Q 1200 585 1620 570" strokeOpacity="0.25" />
            
            {/* Mid-distance depth lines */}
            <path d="M 690 610 Q 1160 635 1620 620" strokeOpacity="0.3" />
            <path d="M 580 665 Q 1120 700 1620 685" strokeOpacity="0.35" />
            
            {/* Near foreground depth lines (spaced wider with subtle perspective arc) */}
            <path d="M 460 735 Q 1070 780 1620 770" strokeOpacity="0.4" />
            <path d="M 320 825 Q 1010 885 1620 875" strokeOpacity="0.42" />
            <path d="M 180 935 Q 940 1010 1620 1000" strokeOpacity="0.45" />
          </g>

          {/* ================= ANIMATED TRAVELING LIGHT PULSES ================= */}
          {/* Pulse Ray A: Traveling towards bottom-right */}
          <path
            d="M 1160 470 L 1460 1000"
            fill="none"
            stroke="url(#pulse-grad-1)"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#neon-glow)"
            className="animate-grid-pulse-a"
          />

          {/* Pulse Ray B: Traveling towards bottom-center */}
          <path
            d="M 1160 470 L 1060 1000"
            fill="none"
            stroke="url(#pulse-grad-1)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#neon-glow)"
            className="animate-grid-pulse-b"
          />

          {/* Pulse Ray C: Traveling towards far-right */}
          <path
            d="M 1160 470 L 1650 680"
            fill="none"
            stroke="url(#pulse-grad-1)"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#neon-glow)"
            className="animate-grid-pulse-c"
          />

          {/* Pulse Ray D: Traveling towards right-floor */}
          <path
            d="M 1160 470 L 1650 820"
            fill="none"
            stroke="url(#pulse-grad-1)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#neon-glow)"
            className="animate-grid-pulse-d"
          />

          {/* Transverse Traveling Pulse along foreground rung */}
          <path
            d="M 460 735 Q 1070 780 1620 770"
            fill="none"
            stroke="url(#pulse-grad-1)"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#neon-glow)"
            className="animate-grid-transverse-pulse"
          />

          {/* ================= ILLUMINATED NODES AT INTERSECTIONS ================= */}
          
          {/* Node 1: Prominent sparkle at (1260, 770) */}
          <g transform="translate(1260, 770)" className="animate-node-sparkle-1">
            <circle r="12" fill="#FF7900" opacity="0.25" filter="url(#neon-glow)" />
            <circle r="4" fill="#FFA040" filter="url(#neon-glow)" />
            <circle r="1.8" fill="#FFFFFF" />
            {/* 4-point cross flare */}
            <path d="M -16 0 L 16 0 M 0 -16 L 0 16" stroke="#FFA040" strokeWidth="1" opacity="0.75" />
          </g>

          {/* Node 2: Sparkle at (1460, 685) */}
          <g transform="translate(1460, 685)" className="animate-node-sparkle-2">
            <circle r="14" fill="#FF7900" opacity="0.3" filter="url(#strong-glow)" />
            <circle r="4.5" fill="#FFA040" filter="url(#neon-glow)" />
            <circle r="2" fill="#FFFFFF" />
            <path d="M -20 0 L 20 0 M 0 -20 L 0 20" stroke="#FFB060" strokeWidth="1.2" opacity="0.85" />
          </g>

          {/* Node 3: Bright intersection at bottom-right (1460, 875) */}
          <g transform="translate(1460, 875)" className="animate-node-sparkle-3">
            <circle r="16" fill="#FF7900" opacity="0.35" filter="url(#strong-glow)" />
            <circle r="5" fill="#FFA040" filter="url(#neon-glow)" />
            <circle r="2.2" fill="#FFFFFF" />
            <path d="M -22 0 L 22 0 M 0 -22 L 0 22" stroke="#FFC080" strokeWidth="1.2" opacity="0.9" />
          </g>

          {/* Secondary ambient nodes */}
          <g transform="translate(1060, 750)" className="animate-node-sparkle-2">
            <circle r="8" fill="#FF7900" opacity="0.2" filter="url(#neon-glow)" />
            <circle r="3" fill="#FFA040" />
            <circle r="1.2" fill="#FFFFFF" />
          </g>

          <g transform="translate(1060, 885)" className="animate-node-sparkle-1">
            <circle r="9" fill="#FF7900" opacity="0.25" filter="url(#neon-glow)" />
            <circle r="3.5" fill="#FFA040" />
            <circle r="1.5" fill="#FFFFFF" />
          </g>

          <g transform="translate(860, 750)" className="animate-node-sparkle-3">
            <circle r="7" fill="#FF7900" opacity="0.2" filter="url(#neon-glow)" />
            <circle r="2.5" fill="#FFA040" />
            <circle r="1" fill="#FFFFFF" />
          </g>

          <g transform="translate(1620, 620)" className="animate-node-sparkle-1">
            <circle r="10" fill="#FF7900" opacity="0.3" filter="url(#neon-glow)" />
            <circle r="3.5" fill="#FFA040" />
            <circle r="1.5" fill="#FFFFFF" />
          </g>

          <g transform="translate(1620, 770)" className="animate-node-sparkle-2">
            <circle r="12" fill="#FF7900" opacity="0.3" filter="url(#neon-glow)" />
            <circle r="4" fill="#FFA040" />
            <circle r="1.8" fill="#FFFFFF" />
          </g>

          <g transform="translate(1260, 665)" className="animate-node-sparkle-3">
            <circle r="7" fill="#FF7900" opacity="0.2" filter="url(#neon-glow)" />
            <circle r="2.5" fill="#FFA040" />
            <circle r="1" fill="#FFFFFF" />
          </g>

        </g>
      </svg>
    </div>
  );
}

