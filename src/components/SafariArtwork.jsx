import React from 'react';

export function CanopyLights() {
  const bulbs = [
    { cx: 70, cy: 27, cls: 'bulb-twinkle-1', fill: '#F4C430' },
    { cx: 155, cy: 35, cls: 'bulb-twinkle-2', fill: '#FFE588' },
    { cx: 245, cy: 27, cls: 'bulb-twinkle-3', fill: '#FFB830' },
    { cx: 335, cy: 16, cls: 'bulb-twinkle-1', fill: '#F4C430' },
    { cx: 425, cy: 11, cls: 'bulb-twinkle-2', fill: '#FFE588' },
    { cx: 515, cy: 13, cls: 'bulb-twinkle-3', fill: '#FFB830' },
    { cx: 600, cy: 23, cls: 'bulb-twinkle-1', fill: '#F4C430' },
    { cx: 685, cy: 31, cls: 'bulb-twinkle-2', fill: '#FFE588' },
    { cx: 775, cy: 30, cls: 'bulb-twinkle-3', fill: '#FFB830' },
    { cx: 865, cy: 20, cls: 'bulb-twinkle-1', fill: '#F4C430' },
    { cx: 955, cy: 12, cls: 'bulb-twinkle-2', fill: '#FFE588' },
    { cx: 1045, cy: 13, cls: 'bulb-twinkle-3', fill: '#FFB830' },
    { cx: 1135, cy: 22, cls: 'bulb-twinkle-1', fill: '#F4C430' },
  ];

  return (
    <div className="pointer-events-none relative z-10 w-full overflow-hidden" aria-hidden="true">
      {/* Dense Layered Rainforest Palm & Monstera Canopy */}
      <svg
        className="animate-leaf-sway absolute -top-3 -left-8 h-32 w-44 opacity-95 sm:h-44 sm:w-64"
        viewBox="0 0 220 160"
      >
        <path d="M0,0 L165,0 C128,46 82,78 0,94 Z" fill="#0B2414" />
        <path d="M0,18 C72,14 134,46 172,102 C110,98 48,74 0,44 Z" fill="#2A6D38" />
        <path d="M0,54 C52,58 96,86 122,138 C70,126 26,104 0,76 Z" fill="#4C9A2A" opacity="0.9" />
        <path d="M10,0 C28,44 64,84 114,116" stroke="#143D22" strokeWidth="2.5" fill="none" />
      </svg>

      <svg
        className="animate-leaf-sway-slow absolute -top-3 -right-8 h-32 w-44 opacity-95 sm:h-44 sm:w-64"
        viewBox="0 0 220 160"
      >
        <path d="M220,0 L55,0 C92,46 138,78 220,94 Z" fill="#0B2414" />
        <path d="M220,18 C148,14 86,46 48,102 C110,98 172,74 220,44 Z" fill="#2A6D38" />
        <path d="M220,54 C168,58 124,86 98,138 C150,126 194,104 220,76 Z" fill="#4C9A2A" opacity="0.9" />
        <path d="M210,0 C192,44 156,84 106,116" stroke="#143D22" strokeWidth="2.5" fill="none" />
      </svg>

      {/* Draped Trailing Jungle Vine + Fairy String Lights */}
      <svg className="h-14 w-full sm:h-16" viewBox="0 0 1200 68" preserveAspectRatio="none">
        <defs>
          <filter id="bulb-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Leafy vine strand */}
        <path
          d="M0,8 Q165,46 335,14 T685,26 T1045,10 T1200,20"
          fill="none"
          stroke="#4C9A2A"
          strokeWidth="3"
          opacity="0.7"
        />
        {/* Light wire */}
        <path
          d="M0,11 Q165,52 335,16 T685,30 T1045,12 T1200,22"
          fill="none"
          stroke="#5A3918"
          strokeWidth="2.5"
        />
        {bulbs.map((b, i) => (
          <g key={i} className={b.cls} style={{ transformOrigin: `${b.cx}px ${b.cy}px` }}>
            <circle cx={b.cx} cy={b.cy} r="6" fill={b.fill} filter="url(#bulb-glow)" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function FloatingSafariDecor() {
  const fireflies = [
    { top: '18%', left: '8%', delay: '0s' },
    { top: '34%', right: '7%', delay: '1.1s' },
    { top: '55%', left: '5%', delay: '2.2s' },
    { top: '72%', right: '9%', delay: '0.7s' },
    { top: '86%', left: '12%', delay: '1.8s' },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient Sunlit Rainforest Foliage Silhouettes along viewport edges */}
      <svg
        className="animate-leaf-sway absolute top-44 -left-14 w-36 opacity-35 sm:w-52"
        viewBox="0 0 160 220"
      >
        <path d="M0,40 C65,24 115,60 142,124 C84,126 36,104 0,74 Z" fill="#4C9A2A" />
        <path d="M0,112 C56,102 104,132 126,188 C74,186 28,164 0,136 Z" fill="#0C2916" />
      </svg>

      <svg
        className="animate-leaf-sway-slow absolute top-72 -right-14 w-36 opacity-35 sm:w-52"
        viewBox="0 0 160 220"
      >
        <path d="M160,40 C95,24 45,60 18,124 C76,126 124,104 160,74 Z" fill="#4C9A2A" />
        <path d="M160,112 C104,102 56,132 34,188 C86,186 132,164 160,136 Z" fill="#0C2916" />
      </svg>

      <svg
        className="animate-leaf-sway absolute bottom-20 -left-12 w-36 opacity-40 sm:w-48"
        viewBox="0 0 160 160"
      >
        <path d="M0,160 C24,88 74,40 142,24 C128,88 78,136 0,160 Z" fill="#4C9A2A" />
        <path d="M0,160 C46,112 88,68 142,24" stroke="#0F2F1B" strokeWidth="3" fill="none" />
      </svg>

      <svg
        className="animate-leaf-sway-slow absolute bottom-24 -right-12 w-36 opacity-40 sm:w-48"
        viewBox="0 0 160 160"
      >
        <path d="M160,160 C136,88 86,40 18,24 C32,88 82,136 160,160 Z" fill="#4C9A2A" />
        <path d="M160,160 C114,112 72,68 18,24" stroke="#0F2F1B" strokeWidth="3" fill="none" />
      </svg>

      {/* Soft Glowing Jungle Fireflies */}
      {fireflies.map((f, idx) => (
        <span
          key={idx}
          className="animate-firefly absolute h-2.5 w-2.5 rounded-full bg-[#F4C430] shadow-[0_0_12px_4px_rgba(244,196,48,0.65)]"
          style={{ top: f.top, left: f.left, right: f.right, animationDelay: f.delay }}
        />
      ))}
    </div>
  );
}

export function HangingVineDivider() {
  return (
    <div className="pointer-events-none my-1 flex justify-center overflow-hidden" aria-hidden="true">
      <svg className="h-9 w-56 sm:w-72" viewBox="0 0 280 38" fill="none">
        <path
          d="M10 18 Q75 32 140 18 T270 18"
          stroke="#4C9A2A"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path d="M62 23 C54 12 42 10 34 15 C42 22 52 25 62 23 Z" fill="#4C9A2A" />
        <path d="M106 23 C114 33 126 33 132 26 C124 21 114 20 106 23 Z" fill="#70B944" />
        <path d="M174 14 C166 5 154 5 148 11 C156 16 166 17 174 14 Z" fill="#70B944" />
        <path d="M218 22 C226 11 238 9 246 14 C238 21 228 24 218 22 Z" fill="#4C9A2A" />
        <circle cx="140" cy="18" r="4" fill="#F4C430" />
      </svg>
    </div>
  );
}

export function JungleSectionHeader({ title, subtitle, id }) {
  return (
    <div className="mb-6 text-center">
      <div className="wood-signpost relative inline-flex items-center gap-3 rounded-2xl px-6 py-2.5 sm:px-8 sm:py-3">
        <span className="h-2.5 w-2.5 rounded-full border border-[#4A2E14] bg-[#F4C430]" />
        <h2
          id={id}
          className="text-xl font-bold tracking-wide text-[#FFF8E7] drop-shadow-xs sm:text-2xl"
        >
          {title}
        </h2>
        <span className="h-2.5 w-2.5 rounded-full border border-[#4A2E14] bg-[#F4C430]" />
      </div>
      {subtitle && (
        <p className="mx-auto mt-2.5 max-w-xl text-sm font-semibold text-[#E8F3D6] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function JungleFloorSilhouette() {
  return (
    <div className="pointer-events-none mt-8 w-full overflow-hidden" aria-hidden="true">
      <svg className="h-14 w-full sm:h-20" viewBox="0 0 1200 90" preserveAspectRatio="none">
        <path
          d="M0,90 L0,58 Q60,34 120,62 Q180,26 260,60 Q340,38 420,64 Q510,22 600,58 Q700,32 790,62 Q880,26 970,60 Q1060,36 1135,58 Q1170,46 1200,56 L1200,90 Z"
          fill="#0C2615"
          opacity="0.7"
        />
        <path
          d="M0,90 L0,68 Q85,48 165,72 Q250,44 335,70 Q435,50 535,72 Q635,44 735,70 Q845,48 945,72 Q1045,46 1130,68 L1200,64 L1200,90 Z"
          fill="#081C0F"
        />
      </svg>
    </div>
  );
}

export function CrownBadgeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 40 32" aria-hidden="true">
      <path
        d="M5 25L3 9l10 8 7-12 7 12 10-8-2 16H5z"
        fill="#F4C430"
        stroke="#633D19"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="3" cy="7" r="2.2" fill="#F4C430" stroke="#633D19" strokeWidth="1.4" />
      <circle cx="20" cy="4" r="2.6" fill="#F4C430" stroke="#633D19" strokeWidth="1.4" />
      <circle cx="37" cy="7" r="2.2" fill="#F4C430" stroke="#633D19" strokeWidth="1.4" />
    </svg>
  );
}

export function PawPrintIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 36 36" aria-hidden="true">
      <ellipse cx="18" cy="24" rx="7.2" ry="5.8" fill="#8B5A2B" opacity="0.88" />
      <circle cx="9.5" cy="14.5" r="3" fill="#8B5A2B" opacity="0.88" />
      <circle cx="15" cy="10" r="3" fill="#8B5A2B" opacity="0.88" />
      <circle cx="21.5" cy="10" r="3" fill="#8B5A2B" opacity="0.88" />
      <circle cx="27" cy="14.5" r="3" fill="#8B5A2B" opacity="0.88" />
    </svg>
  );
}

export function BotanicalSprig({ className = 'w-12 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 64 28" fill="none" aria-hidden="true">
      <path d="M6 14C18 14 26 14 32 14C38 14 46 14 58 14" stroke="#8B5A2B" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
      <path d="M22 14C19 8 13 6 9 8C11 12 16 14 22 14Z" fill="#4C9A2A" opacity="0.8" />
      <path d="M42 14C45 8 51 6 55 8C53 12 48 14 42 14Z" fill="#4C9A2A" opacity="0.8" />
      <circle cx="32" cy="14" r="3.5" fill="#F4C430" stroke="#8B5A2B" strokeWidth="1.4" />
    </svg>
  );
}
