import React from 'react';

export default function Logo({ variant = 'horizontal', width = 'auto', height = 'auto', className = '' }) {
  // SVG Emblem Mark (Circle, Pillar, Scales, Interlocking A & P)
  const renderEmblem = () => (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      className="logo-emblem-svg"
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#F3E5AB" />
          <stop offset="100%" stopColor="#AA7C11" />
        </linearGradient>
        <linearGradient id="navyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B132B" />
          <stop offset="100%" stopColor="#1C2541" />
        </linearGradient>
      </defs>

      {/* Split Golden/Dark Circular border */}
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="none"
        stroke="url(#goldGrad)"
        strokeWidth="3.2"
        strokeDasharray="210 130"
        transform="rotate(-50 60 60)"
      />
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="none"
        stroke="url(#navyGrad)"
        strokeWidth="3.2"
        strokeDasharray="110 230"
        transform="rotate(110 60 60)"
      />

      {/* Letter 'A' (Gold) in background left */}
      <text
        x="38"
        y="80"
        fontFamily="'Playfair Display', serif"
        fontSize="62"
        fontWeight="bold"
        fill="url(#goldGrad)"
        opacity="0.85"
      >
        A
      </text>

      {/* Letter 'P' (Navy/Chamber Black) in front right */}
      <text
        x="58"
        y="80"
        fontFamily="'Playfair Display', serif"
        fontSize="62"
        fontWeight="bold"
        fill="url(#navyGrad)"
      >
        P
      </text>

      {/* Core Pillar (Gold) */}
      {/* Base */}
      <rect x="53" y="80" width="14" height="4" rx="1" fill="url(#goldGrad)" />
      {/* Shaft */}
      <rect x="56" y="52" width="8" height="28" fill="url(#goldGrad)" />
      <line x1="58" y1="53" x2="58" y2="79" stroke="#5C4008" strokeWidth="0.8" />
      <line x1="62" y1="53" x2="62" y2="79" stroke="#5C4008" strokeWidth="0.8" />
      {/* Capital/Top */}
      <rect x="54" y="49" width="12" height="3" rx="0.5" fill="url(#goldGrad)" />
      <polygon points="60,43 57,49 63,49" fill="url(#goldGrad)" />

      {/* Balance Scale Beam */}
      <line x1="38" y1="49" x2="82" y2="49" stroke="url(#navyGrad)" strokeWidth="2.5" />
      {/* Center Pivot Point */}
      <circle cx="60" cy="49" r="2.5" fill="url(#goldGrad)" />

      {/* Left Pan */}
      <line x1="38" y1="49" x2="33" y2="62" stroke="url(#navyGrad)" strokeWidth="0.8" />
      <line x1="38" y1="49" x2="43" y2="62" stroke="url(#navyGrad)" strokeWidth="0.8" />
      <path d="M 31 62 Q 38 67 45 62 Z" fill="none" stroke="url(#navyGrad)" strokeWidth="1.2" />

      {/* Right Pan */}
      <line x1="82" y1="49" x2="77" y2="62" stroke="url(#navyGrad)" strokeWidth="0.8" />
      <line x1="82" y1="49" x2="87" y2="62" stroke="url(#navyGrad)" strokeWidth="0.8" />
      <path d="M 75 62 Q 82 67 89 62 Z" fill="none" stroke="url(#navyGrad)" strokeWidth="1.2" />
    </svg>
  );

  if (variant === 'emblem') {
    return (
      <div className={`logo-container logo-emblem ${className}`} style={{ width, height }}>
        {renderEmblem()}
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`logo-container logo-stacked text-center ${className}`} style={{ width, height }}>
        <div style={{ marginBottom: '8px' }}>{renderEmblem()}</div>
        <div className="logo-text">
          <h1
            className="logo-title"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '3px',
              color: '#f5f5f5',
              margin: '0',
              textTransform: 'uppercase',
            }}
          >
            Akhand Pandey
          </h1>
          <div
            className="logo-divider"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              margin: '3px 0',
            }}
          >
            <span style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, #c5a880)' }}></span>
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '20px',
                color: '#c5a880',
                fontStyle: 'italic',
              }}
            >
              &
            </span>
            <span style={{ width: '40px', height: '1px', background: 'linear-gradient(to left, transparent, #c5a880)' }}></span>
          </div>
          <h2
            className="logo-subtitle"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '20px',
              fontWeight: 600,
              letterSpacing: '5px',
              color: '#f5f5f5',
              margin: '0',
              textTransform: 'uppercase',
            }}
          >
            Associates
          </h2>
          <div
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '11px',
              color: '#c5a880',
              letterSpacing: '6px',
              textTransform: 'uppercase',
              margin: '8px 0',
            }}
          >
            — Consortium —
          </div>
          <div
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '9px',
              color: '#a0a0a0',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginTop: '4px',
            }}
          >
            Advocacy <span style={{ color: '#c5a880' }}>|</span> Advisory <span style={{ color: '#c5a880' }}>|</span> Trust
          </div>
        </div>
      </div>
    );
  }

  // Horizontal variant (default) - Good for Navigation bar
  return (
    <div
      className={`logo-container logo-horizontal ${className}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        width,
        height,
      }}
    >
      <div style={{ transform: 'scale(0.38)', width: '46px', height: '46px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '-30px' }}>
        {renderEmblem()}
      </div>
      <div className="logo-text" style={{ marginLeft: '12px' }}>
        <h1
          className="logo-title"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '16px',
            fontWeight: 700,
            letterSpacing: '1.5px',
            color: '#f5f5f5',
            margin: '0',
            textTransform: 'uppercase',
            lineHeight: 1.1,
          }}
        >
          Akhand Pandey
        </h1>
        <h2
          className="logo-subtitle"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '2.5px',
            color: '#c5a880',
            margin: '2px 0 0 0',
            textTransform: 'uppercase',
            lineHeight: 1,
          }}
        >
          & Associates
        </h2>
      </div>
    </div>
  );
}
