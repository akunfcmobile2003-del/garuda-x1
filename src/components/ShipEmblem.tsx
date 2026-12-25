import React, { useState } from 'react';

interface ShipEmblemProps {
  src?: string;
  alt: string;
  accentColor: string;
  hullColor?: string;
}

export const ShipEmblem: React.FC<ShipEmblemProps> = ({ src, alt, accentColor, hullColor = '#475569' }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="w-16 h-16 rounded-xl relative overflow-hidden flex items-center justify-center shrink-0 border border-slate-700/80 shadow-lg shadow-black/40"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${accentColor}33, #090D16 80%)`,
        }}
        aria-label={alt}
      >
        {/* 3D Glass Bevel & Highlight Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/70 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/40" />

        {/* HD 3D Rendered Miniature Vector Ship */}
        <svg
          className="w-10 h-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:scale-110"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2L26 24L16 19L6 24L16 2Z"
            fill={hullColor}
            stroke={accentColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16 8L20 18L16 15L12 18L16 8Z" fill={accentColor} />
          <ellipse cx="16" cy="13" rx="2" ry="3.5" fill="#0F172A" />
          <path
            d="M13 24L16 31L19 24"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-950 border border-slate-700/70 shrink-0 relative shadow-lg shadow-black/40">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
    </div>
  );
};
