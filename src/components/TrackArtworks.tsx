import React from "react";
import { TrackId } from "@/types/docs";

/**
 * 1. Web Absen — Olive Moss attendance timeline with flowing check-in/out pulse & live node beacon
 */
function WebAbsenArtwork() {
  const ruleLines = Array.from({ length: 14 }, (_, i) => 28 + i * 32);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#737B44]">
      <svg
        viewBox="0 0 360 420"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="360" height="420" fill="#737B44" />

        {/* Subtle horizontal timeline gridlines */}
        {ruleLines.map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="360"
            y2={y}
            stroke="rgba(30, 36, 14, 0.24)"
            strokeWidth="1"
          />
        ))}

        {/* Etched micro attendance timestamps */}
        <text
          x="18"
          y="42"
          fill="rgba(255,255,255,0.45)"
          fontSize="10"
          fontFamily="var(--font-jetbrains), monospace"
        >
          IN 08:00
        </text>
        <text
          x="284"
          y="42"
          fill="rgba(255,255,255,0.45)"
          fontSize="10"
          fontFamily="var(--font-jetbrains), monospace"
        >
          OUT 17:00
        </text>

        {/* Background dark olive architectural attendance blocks */}
        {[
          { x: 24, y: 74, w: 42 },
          { x: 112, y: 74, w: 32 },
          { x: 240, y: 74, w: 54 },
          { x: 58, y: 120, w: 34 },
          { x: 274, y: 120, w: 48 },
          { x: 30, y: 248, w: 44 },
          { x: 256, y: 248, w: 36 },
          { x: 18, y: 312, w: 52 },
          { x: 268, y: 344, w: 44 },
        ].map((b, i) => (
          <g key={i} transform={`translate(${b.x}, ${b.y})`}>
            <polygon points={`0,6 8,0 ${b.w + 8},0 ${b.w},6`} fill="#545B30" />
            <rect x="0" y="6" width={b.w} height="12" fill="#32381A" />
            <polygon
              points={`${b.w},6 ${b.w + 8},0 ${b.w + 8},12 ${b.w},18`}
              fill="#222611"
            />
          </g>
        ))}

        {/* Animated flowing check-in -> verify -> check-out signal connectors */}
        <path
          d="M 116 176 H 236 M 176 176 V 342 M 176 232 H 236 M 176 286 H 124"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="1.6"
          strokeDasharray="4 5"
          className="anim-dash-flow"
        />

        {/* Expanding live attendance beacon around top-left Check-in node */}
        <rect
          x="90"
          y="160"
          width="54"
          height="32"
          fill="none"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="1.2"
          className="anim-beacon"
        />

        {/* Highlighted white isometric workflow nodes with staggered wave */}
        {[
          { x: 96, y: 166, w: 38, delay: "0s" },
          { x: 220, y: 166, w: 38, delay: "0.4s" },
          { x: 158, y: 222, w: 36, delay: "0.8s" },
          { x: 220, y: 222, w: 36, delay: "1.1s" },
          { x: 158, y: 276, w: 36, delay: "1.4s" },
          { x: 158, y: 332, w: 36, delay: "1.8s" },
        ].map((n, i) => (
          <g key={i} transform={`translate(${n.x}, ${n.y})`}>
            <g className="anim-cube-wave" style={{ animationDelay: n.delay }}>
              <polygon points={`0,6 7,0 ${n.w + 7},0 ${n.w},6`} fill="#FFFFFF" />
              <rect x="0" y="6" width={n.w} height="13" fill="#E4E7D5" />
              <polygon
                points={`${n.w},6 ${n.w + 7},0 ${n.w + 7},13 ${n.w},19`}
                fill="#B6BEA0"
              />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * 2. WordPress — Electric Cobalt Blue levitating isometric CMS slabs with scanline & blueprint grid
 */
function WordPressArtwork() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0066FF]">
      <svg
        viewBox="0 0 360 440"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="wp-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="0.75"
            />
          </pattern>
          <linearGradient id="slab-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0B2270" />
          </linearGradient>
          <linearGradient id="slab-side" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DBEAFE" />
            <stop offset="100%" stopColor="#93C5FD" />
          </linearGradient>
          <clipPath id="front-slab-clip">
            <polygon points="0,32 114,98 114,258 0,192" />
          </clipPath>
        </defs>

        <rect width="360" height="440" fill="#0066FF" />
        <rect width="360" height="440" fill="url(#wp-grid)" />

        {/* Back CMS layer slab */}
        <g transform="translate(134, 56)">
          <g className="anim-float-slow" style={{ animationDelay: "1.2s" }}>
            <polygon points="0,32 34,14 148,80 114,98" fill="#EFF6FF" />
            <polygon points="0,32 114,98 114,258 0,192" fill="url(#slab-front)" />
            <polygon points="114,98 148,80 148,240 114,258" fill="url(#slab-side)" />
          </g>
        </g>

        {/* Middle CMS layer slab */}
        <g transform="translate(88, 96)">
          <g className="anim-float-slow" style={{ animationDelay: "0.6s" }}>
            <polygon points="0,32 34,14 148,80 114,98" fill="#EFF6FF" />
            <polygon points="0,32 114,98 114,258 0,192" fill="url(#slab-front)" />
            <polygon points="114,98 148,80 148,240 114,258" fill="url(#slab-side)" />
          </g>
        </g>

        {/* Front CMS layer slab with wireframe lines & animated scanline */}
        <g transform="translate(42, 136)">
          <g className="anim-float-slow" style={{ animationDelay: "0s" }}>
            <polygon points="0,32 34,14 148,80 114,98" fill="#F8FAFC" />
            <polygon points="0,32 114,98 114,258 0,192" fill="url(#slab-front)" />
            <polygon points="114,98 148,80 148,240 114,258" fill="url(#slab-side)" />

            {/* Subtle CMS block wireframe etched on front face */}
            <g clipPath="url(#front-slab-clip)">
              <polygon
                points="14,62 98,110 98,128 14,80"
                fill="rgba(255,255,255,0.16)"
              />
              <polygon
                points="14,92 64,121 64,185 14,156"
                fill="rgba(255,255,255,0.09)"
              />
              <polygon
                points="72,126 98,141 98,205 72,190"
                fill="rgba(255,255,255,0.12)"
              />
              {/* Gliding highlight beam */}
              <polygon
                points="0,32 114,98 114,122 0,56"
                fill="rgba(191,219,254,0.45)"
                className="anim-scanline"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * 3. Figma — Deep Matte Obsidian modular component matrix with animated bounding box & cursor
 */
function FigmaArtwork() {
  const cols = [0, 1, 2, 3, 4];
  const rows = [0, 1, 2];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101012]">
      <svg
        viewBox="0 0 360 320"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="360" height="320" fill="#101012" />

        {/* Structural lattice guide lines */}
        {rows.map((r) => (
          <line
            key={`hline-${r}`}
            x1="48"
            y1={104 + r * 52}
            x2="312"
            y2={104 + r * 52}
            stroke="#27272C"
            strokeWidth="1"
          />
        ))}
        {cols.map((c) => (
          <line
            key={`vline-${c}`}
            x1={66 + c * 57}
            y1="86"
            x2={66 + c * 57}
            y2="226"
            stroke="#27272C"
            strokeWidth="1"
          />
        ))}

        {/* Isometric modular component cubes with calm staggered wave */}
        {rows.map((r) =>
          cols.map((c) => {
            const x = 52 + c * 57;
            const y = 88 + r * 52;
            const isViolet = r === 1 && c === 2;
            const isCyan = r === 0 && c === 4;
            const isCoral = r === 2 && c === 1;
            const delay = `${((r * 2 + c) * 0.22).toFixed(2)}s`;

            const topFill = isViolet
              ? "#C084FC"
              : isCyan
              ? "#38BDF8"
              : isCoral
              ? "#FB7185"
              : "#71717A";
            const leftFill = isViolet
              ? "#9333EA"
              : isCyan
              ? "#0284C7"
              : isCoral
              ? "#E11D48"
              : "#3F3F46";
            const rightFill = isViolet
              ? "#6B21A8"
              : isCyan
              ? "#0369A1"
              : isCoral
              ? "#9F1239"
              : "#27272A";

            return (
              <g key={`cube-${r}-${c}`} transform={`translate(${x}, ${y})`}>
                <g
                  className={isViolet || isCyan || isCoral ? "anim-cube-wave" : ""}
                  style={{ animationDelay: delay }}
                >
                  <polygon points="14,0 28,7 14,14 0,7" fill={topFill} />
                  <polygon points="0,7 14,14 14,30 0,23" fill={leftFill} />
                  <polygon points="14,14 28,7 28,23 14,30" fill={rightFill} />
                </g>
              </g>
            );
          })
        )}

        {/* Animated Figma Selection Bounding Box + Sharp Cursor gliding between nodes */}
        <g transform="translate(159, 134)">
          <g className="anim-cursor-glide">
            {/* Selection frame with 4 sharp square handles */}
            <rect
              x="0"
              y="0"
              width="42"
              height="42"
              fill="rgba(56, 189, 248, 0.08)"
              stroke="#38BDF8"
              strokeWidth="1.2"
            />
            <rect x="-2.5" y="-2.5" width="5" height="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1" />
            <rect x="39.5" y="-2.5" width="5" height="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1" />
            <rect x="-2.5" y="39.5" width="5" height="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1" />
            <rect x="39.5" y="39.5" width="5" height="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1" />

            {/* Minimal geometric pointer cursor */}
            <polygon
              points="38,38 38,54 43,50 47,56 50,54 46,48 52,48"
              fill="#FFFFFF"
              stroke="#09090B"
              strokeWidth="1"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * 4. Laravel — Vermilion Red architectural portal with gently rising luminous sun & breathing light spill
 */
function LaravelArtwork() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F53003]">
      <svg
        viewBox="0 0 360 480"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="portal-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF9A76" />
            <stop offset="52%" stopColor="#FFD2BE" />
            <stop offset="100%" stopColor="#FFF0E8" />
          </linearGradient>
          <linearGradient id="portal-wall" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF6B42" />
            <stop offset="100%" stopColor="#F0471A" />
          </linearGradient>
        </defs>

        {/* Outer vermilion architectural frame */}
        <rect width="360" height="480" fill="#F53003" />

        {/* Inner doorway sky */}
        <rect x="74" y="76" width="212" height="284" fill="url(#portal-sky)" />

        {/* Left recessed inner wall */}
        <polygon points="74,76 112,76 112,330 74,360" fill="url(#portal-wall)" />

        {/* Inner floor sill */}
        <polygon points="74,360 112,330 286,330 286,360" fill="#FFCCB5" />

        {/* Animated rising sun disc with gentle halo pulse */}
        <g className="anim-sun-float">
          <circle
            cx="212"
            cy="176"
            r="28"
            fill="none"
            stroke="rgba(255,250,245,0.55)"
            strokeWidth="1.2"
            className="anim-beacon"
          />
          <circle cx="212" cy="176" r="19" fill="#FFF9F5" />
        </g>

        {/* Subtle ascending light dust squares inside portal */}
        <rect
          x="148"
          y="258"
          width="4"
          height="4"
          fill="#FFFFFF"
          fillOpacity="0.7"
          className="anim-float-slow"
        />
        <rect
          x="240"
          y="286"
          width="3"
          height="3"
          fill="#FFFFFF"
          fillOpacity="0.6"
          className="anim-float-slow"
          style={{ animationDelay: "1.4s" }}
        />

        {/* Dark crimson ground band */}
        <rect x="0" y="410" width="360" height="70" fill="#9A1B02" />

        {/* Breathing light spill trapezoid on the floor */}
        <polygon
          points="74,410 286,410 330,480 0,480"
          fill="#FFD3C0"
          className="anim-breathe"
        />
      </svg>
    </div>
  );
}

export function TrackArtwork({ track }: { track: TrackId }) {
  switch (track) {
    case "laravel":
      return <LaravelArtwork />;
    case "wordpress":
      return <WordPressArtwork />;
    case "figma":
      return <FigmaArtwork />;
    case "web-absen":
      return <WebAbsenArtwork />;
  }
}
