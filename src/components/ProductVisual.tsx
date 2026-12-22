import { useState } from 'react';
import { Headphones } from 'lucide-react';

export function DockStandVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center bg-[#06070a] overflow-hidden ${className}`}
      aria-label="ZYVEN DOCK PRO CNC aluminum charging stand"
    >
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 62%, rgba(96, 165, 250, 0.22) 0%, rgba(30, 58, 138, 0.08) 42%, rgba(6, 7, 10, 0) 74%)',
        }}
      />
      <svg
        viewBox="0 0 320 320"
        className="relative z-10 w-[82%] h-[82%]"
        role="img"
        aria-label="CNC aluminum desk charging stand"
      >
        <defs>
          <linearGradient id="dockMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="45%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="dockStem" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="35%" stopColor="#cbd5e1" />
            <stop offset="70%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="dockBase" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="35%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <radialGradient id="dockRingGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="160" cy="252" rx="94" ry="18" fill="#000" opacity="0.65" />

        {/* Glowing magnetic charging ring */}
        <ellipse cx="160" cy="236" rx="74" ry="16" fill="url(#dockRingGlow)" opacity="0.45" />

        {/* Weighted base cylinder */}
        <path
          d="M84 226 L84 242 C84 252 118 260 160 260 C202 260 236 252 236 242 L236 226 Z"
          fill="url(#dockBase)"
        />
        <ellipse cx="160" cy="226" rx="76" ry="16" fill="url(#dockMetal)" />
        <ellipse cx="160" cy="226" rx="68" ry="12" fill="#0f172a" />
        <ellipse cx="160" cy="226" rx="66" ry="11" fill="none" stroke="#60a5fa" strokeWidth="1.5" opacity="0.7" />

        {/* Magnetic pogo pins */}
        <circle cx="146" cy="226" r="2.6" fill="#60a5fa" />
        <circle cx="160" cy="227" r="2.6" fill="#93c5fd" />
        <circle cx="174" cy="226" r="2.6" fill="#60a5fa" />

        {/* Vertical CNC billet stem */}
        <path
          d="M150 78 L170 78 L174 224 C174 228 146 228 146 224 Z"
          fill="url(#dockStem)"
        />
        <line x1="157" y1="80" x2="155" y2="223" stroke="#f8fafc" strokeWidth="1" opacity="0.35" />

        {/* Curved headband saddle cradle */}
        <path
          d="M108 72 C132 52 188 52 212 72 C216 76 213 84 206 83 C182 70 138 70 114 83 C107 84 104 76 108 72 Z"
          fill="url(#dockMetal)"
        />
        <path
          d="M114 73 C136 57 184 57 206 73"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Underside cushion slot */}
        <path
          d="M132 80 Q160 72 188 80 L185 88 Q160 81 135 88 Z"
          fill="#111318"
        />

        {/* Subtle status LED dot on base front */}
        <circle cx="160" cy="249" r="2.2" fill="#60a5fa" />
      </svg>
    </div>
  );
}

export function ExplodedSchematicVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center bg-[#06070a] overflow-hidden ${className}`}
      aria-label="ZYVEN acoustic exploded schematic"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.16) 0%, rgba(30, 58, 138, 0.06) 45%, rgba(6, 7, 10, 0) 76%)',
        }}
      />
      <svg viewBox="0 0 320 320" className="relative z-10 w-[86%] h-[86%]" role="img" aria-label="Exploded acoustic layer diagram">
        <defs>
          <linearGradient id="schLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        {/* Axis line */}
        <line x1="36" y1="160" x2="284" y2="160" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 5" opacity="0.45" />

        {/* Outer CNC Cup */}
        <g transform="translate(64 160)">
          <ellipse cx="0" cy="0" rx="22" ry="62" fill="#1e222d" stroke="url(#schLine)" strokeWidth="1.5" />
          <ellipse cx="-8" cy="0" rx="18" ry="54" fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.6" />
        </g>

        {/* S2 Silicon PCB */}
        <g transform="translate(126 160)">
          <ellipse cx="0" cy="0" rx="16" ry="48" fill="#0f172a" stroke="#60a5fa" strokeWidth="1.4" />
          <rect x="-5" y="-12" width="10" height="24" rx="2" fill="#2563eb" stroke="#93c5fd" strokeWidth="1" />
        </g>

        {/* 40mm Titanium Driver */}
        <g transform="translate(188 160)">
          <ellipse cx="0" cy="0" rx="18" ry="52" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.4" />
          <ellipse cx="4" cy="0" rx="10" ry="28" fill="none" stroke="#d97706" strokeWidth="2.5" />
          <ellipse cx="7" cy="0" rx="4" ry="12" fill="#60a5fa" opacity="0.7" />
        </g>

        {/* Magnetic Memory Foam Cushion */}
        <g transform="translate(248 160)">
          <ellipse cx="0" cy="0" rx="20" ry="60" fill="none" stroke="#94a3b8" strokeWidth="14" opacity="0.35" />
          <ellipse cx="0" cy="0" rx="20" ry="60" fill="none" stroke="#60a5fa" strokeWidth="1.2" strokeDasharray="3 3" />
        </g>
      </svg>
    </div>
  );
}

export function ProductImage({
  src,
  alt,
  isCustomDock,
  className = '',
  cutout = true,
}: {
  src: string;
  alt: string;
  isCustomDock?: boolean;
  className?: string;
  cutout?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (isCustomDock) {
    return <DockStandVisual className={className} />;
  }

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-dark-surface-container-lowest text-dark-on-surface-variant ${className}`}
      >
        <Headphones className="w-10 h-10 text-dark-primary opacity-75" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${cutout ? 'hero-headphone-cutout' : ''}`}
    />
  );
}
