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

          {/* Mask to keep left-side text area 100% pure black and fade smoothly */}
          <mask id="hero-grid-mask">
            <rect width="1600" height="1000" fill="url(#mask-linear-fade)" />
          </mask>

          <linearGradient id="mask-linear-fade" x1="0%" y1="0%" x2="100%" y2="80%">
            {/* Left side: pure black, 0% opacity */}
            <stop offset="0%" stopColor="#000000" stopOpacity="0" />
            <stop offset="28%" stopColor="#000000" stopOpacity="0" />
            {/* Transition zone: smooth fade-in */}
            <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.85" />
            {/* Right side & floor: high visibility */}
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
          </linearGradient>

          {/* Gradient for Traveling Light Pulses */}
          <linearGradient id="pulse-beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7900" stopOpacity="0" />
            <stop offset="30%" stopColor="#FF7900" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#FFAA4D" stopOpacity="1" />
            <stop offset="75%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
          </linearGradient>

          {/* Sweep Energy Wave Gradient */}
          <linearGradient id="energy-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF7900" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFA040" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Masked Grid Layer: Guaranteed 100% pitch-black on left text column */}
        <g mask="url(#hero-grid-mask)" className="animate-grid-breathe">
          
          {/* ================= 1. PERSPECTIVE FLOOR GRID ================= */}
          {/* Perspective Floor Rays (Originating near Horizon V(1120, 470)) */}
          <g stroke="#FF7900" strokeWidth="1.2" strokeOpacity="0.42" filter="url(#line-glow)">
            {/* Under left edge / bottom */}
            <line x1="1120" y1="470" x2="180" y2="1000" strokeOpacity="0.28" />
            <line x1="1120" y1="470" x2="360" y2="1000" strokeOpacity="0.32" />
            <line x1="1120" y1="470" x2="540" y2="1000" strokeOpacity="0.38" />
            
            {/* Central floor rays */}
            <line x1="1120" y1="470" x2="720" y2="1000" />
            <line x1="1120" y1="470" x2="920" y2="1000" strokeWidth="1.4" />
            <line x1="1120" y1="470" x2="1120" y2="1000" strokeWidth="1.5" />
            <line x1="1120" y1="470" x2="1320" y2="1000" strokeWidth="1.4" />
            
            {/* Right floor rays */}
            <line x1="1120" y1="470" x2="1520" y2="1000" />
            <line x1="1120" y1="470" x2="1680" y2="940" />
            <line x1="1120" y1="470" x2="1680" y2="800" />
            <line x1="1120" y1="470" x2="1680" y2="670" />
            <line x1="1120" y1="470" x2="1680" y2="550" />
          </g>

          {/* Transverse Floor Depth Curves (Exponential perspective rungs) */}
          <g stroke="#FF7900" strokeWidth="1.2" strokeOpacity="0.4" filter="url(#line-glow)">
            <path d="M 720 515 Q 1120 528 1650 510" strokeOpacity="0.3" strokeWidth="0.9" />
            <path d="M 620 545 Q 1120 562 1650 540" strokeOpacity="0.32" strokeWidth="1" />
            <path d="M 500 585 Q 1120 608 1650 580" strokeOpacity="0.35" strokeWidth="1.1" />
            <path d="M 360 635 Q 1120 665 1650 635" strokeOpacity="0.38" strokeWidth="1.2" />
            <path d="M 220 700 Q 1120 740 1650 705" strokeOpacity="0.42" strokeWidth="1.3" />
            <path d="M 80 780 Q 1120 830 1650 790" strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M -60 880 Q 1120 940 1650 895" strokeOpacity="0.48" strokeWidth="1.5" />
            <path d="M -220 1000 Q 1120 1070 1650 1015" strokeOpacity="0.5" strokeWidth="1.6" />
          </g>

          {/* ================= 2. CURVED CYBER DOME GRID (Behind Globe & Right Side) ================= */}
          <g stroke="#FF7900" strokeWidth="1.1" strokeOpacity="0.36" filter="url(#line-glow)">
            {/* Latitude Arches */}
            <path d="M 860 470 Q 1280 430 1680 440" />
            <path d="M 910 395 Q 1320 335 1680 355" />
            <path d="M 980 315 Q 1360 235 1680 255" />
            <path d="M 1060 230 Q 1400 130 1680 150" strokeOpacity="0.3" />
            <path d="M 1160 140 Q 1450 30 1680 50" strokeOpacity="0.25" />

            {/* Longitude Vertical Arches */}
            <path d="M 980 470 Q 1060 300 1180 120" />
            <path d="M 1120 470 Q 1220 280 1350 80" />
            <path d="M 1260 470 Q 1380 270 1520 70" />
            <path d="M 1400 470 Q 1520 270 1640 100" />
            <path d="M 1520 470 Q 1610 320 1680 180" />
          </g>

          {/* ================= 3. ANIMATED TRAVELING ENERGY PULSES ================= */}
          {/* Pulse Ray 1: Downward-right floor ray */}
          <path
            d="M 1120 470 L 1520 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-a"
          />

          {/* Pulse Ray 2: Center-down floor ray */}
          <path
            d="M 1120 470 L 1120 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-b"
          />

          {/* Pulse Ray 3: Downward-left floor ray */}
          <path
            d="M 1120 470 L 720 1000"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-c"
          />

          {/* Pulse Ray 4: Right perimeter ray */}
          <path
            d="M 1120 470 L 1680 800"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-d"
          />

          {/* Transverse Pulse 1: Mid-floor depth curve */}
          <path
            d="M 80 780 Q 1120 830 1650 790"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-transverse-pulse"
          />

          {/* Transverse Pulse 2: Foreground depth curve */}
          <path
            d="M -60 880 Q 1120 940 1650 895"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-d"
          />

          {/* Cyber Wall Pulse: Arched beam behind globe */}
          <path
            d="M 980 315 Q 1360 235 1680 255"
            fill="none"
            stroke="url(#pulse-beam-grad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            filter="url(#super-glow)"
            className="animate-grid-pulse-b"
          />

          {/* ================= 4. PROMINENT ILLUMINATED INTERSECTION NODES ================= */}
          
          {/* Node 1: Prominent Star Flare at (1120, 830) */}
          <g transform="translate(1120, 830)" className="animate-node-sparkle-1">
            <circle r="20" fill="#FF7900" opacity="0.3" filter="url(#super-glow)" />
            <circle r="6" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2.2" fill="#FFFFFF" />
            {/* 4-point Diamond Cross Flare */}
            <path d="M -26 0 L 26 0 M 0 -26 L 0 26" stroke="#FFE4B5" strokeWidth="1.5" opacity="0.9" />
            <path d="M -12 -12 L 12 12 M -12 12 L 12 -12" stroke="#FFA040" strokeWidth="0.8" opacity="0.6" />
          </g>

          {/* Node 2: Bright Flare at (1320, 810) */}
          <g transform="translate(1320, 810)" className="animate-node-sparkle-2">
            <circle r="22" fill="#FF7900" opacity="0.35" filter="url(#super-glow)" />
            <circle r="6.5" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2.4" fill="#FFFFFF" />
            <path d="M -28 0 L 28 0 M 0 -28 L 0 28" stroke="#FFE4B5" strokeWidth="1.5" opacity="0.95" />
          </g>

          {/* Node 3: Bright Flare at (920, 815) */}
          <g transform="translate(920, 815)" className="animate-node-sparkle-3">
            <circle r="18" fill="#FF7900" opacity="0.3" filter="url(#super-glow)" />
            <circle r="5.5" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2" fill="#FFFFFF" />
            <path d="M -22 0 L 22 0 M 0 -22 L 0 22" stroke="#FFE4B5" strokeWidth="1.4" opacity="0.85" />
          </g>

          {/* Node 4: Foreground Node at (1120, 940) */}
          <g transform="translate(1120, 940)" className="animate-node-sparkle-2">
            <circle r="24" fill="#FF7900" opacity="0.4" filter="url(#super-glow)" />
            <circle r="7" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2.5" fill="#FFFFFF" />
            <path d="M -30 0 L 30 0 M 0 -30 L 0 30" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.95" />
          </g>

          {/* Node 5: Foreground Right Node at (1320, 920) */}
          <g transform="translate(1320, 920)" className="animate-node-sparkle-1">
            <circle r="20" fill="#FF7900" opacity="0.35" filter="url(#super-glow)" />
            <circle r="6" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2.2" fill="#FFFFFF" />
            <path d="M -24 0 L 24 0 M 0 -24 L 0 24" stroke="#FFE4B5" strokeWidth="1.4" opacity="0.9" />
          </g>

          {/* Node 6: Floor Right Edge at (1520, 795) */}
          <g transform="translate(1520, 795)" className="animate-node-sparkle-3">
            <circle r="18" fill="#FF7900" opacity="0.3" filter="url(#super-glow)" />
            <circle r="5" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="1.8" fill="#FFFFFF" />
            <path d="M -20 0 L 20 0 M 0 -20 L 0 20" stroke="#FFC080" strokeWidth="1.2" opacity="0.85" />
          </g>

          {/* Node 7: Mid-left floor intersection at (720, 800) */}
          <g transform="translate(720, 800)" className="animate-node-sparkle-1">
            <circle r="16" fill="#FF7900" opacity="0.25" filter="url(#line-glow)" />
            <circle r="4.5" fill="#FFA84D" />
            <circle r="1.6" fill="#FFFFFF" />
            <path d="M -16 0 L 16 0 M 0 -16 L 0 16" stroke="#FFA84D" strokeWidth="1" opacity="0.75" />
          </g>

          {/* Node 8: Behind-globe Upper Cyber Wall at (1360, 235) */}
          <g transform="translate(1360, 235)" className="animate-node-sparkle-2">
            <circle r="18" fill="#FF7900" opacity="0.3" filter="url(#super-glow)" />
            <circle r="5.5" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="2" fill="#FFFFFF" />
            <path d="M -22 0 L 22 0 M 0 -22 L 0 22" stroke="#FFE4B5" strokeWidth="1.4" opacity="0.85" />
          </g>

          {/* Node 9: Far Right Cyber Wall at (1520, 270) */}
          <g transform="translate(1520, 270)" className="animate-node-sparkle-3">
            <circle r="16" fill="#FF7900" opacity="0.3" filter="url(#super-glow)" />
            <circle r="5" fill="#FFA84D" filter="url(#line-glow)" />
            <circle r="1.8" fill="#FFFFFF" />
            <path d="M -18 0 L 18 0 M 0 -18 L 0 18" stroke="#FFA84D" strokeWidth="1.2" opacity="0.8" />
          </g>

          {/* Node 10: Right Edge Mid-Height at (1680, 550) */}
          <g transform="translate(1640, 560)" className="animate-node-sparkle-1">
            <circle r="14" fill="#FF7900" opacity="0.25" filter="url(#line-glow)" />
            <circle r="4" fill="#FFA84D" />
            <circle r="1.5" fill="#FFFFFF" />
          </g>

        </g>
      </svg>
    </div>
  );
}
