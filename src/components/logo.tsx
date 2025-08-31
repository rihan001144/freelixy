import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Freelixy Home">
      <svg width="32" height="32" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: 'hsl(190, 80%, 55%)', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: 'hsl(175, 80%, 45%)', stopOpacity: 1}} />
          </linearGradient>
          <linearGradient id="logoShadowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: 'hsl(190, 80%, 45%)', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: 'hsl(175, 80%, 35%)', stopOpacity: 1}} />
          </linearGradient>
        </defs>
        <g>
          {/* Shadow/underneath layer */}
          <path
            d="M30 40 Q30 30 40 30 L80 30 Q90 30 90 40 L90 45 Q90 55 80 55 L55 55 L55 85 Q55 95 45 95 L40 95 Q30 95 30 85 Z"
            fill="url(#logoShadowGradient)"
          />
          {/* Main top layer */}
          <path
            d="M25 35 Q25 25 35 25 L75 25 Q85 25 85 35 L85 40 Q85 50 75 50 L50 50 L50 80 Q50 90 40 90 L35 90 Q25 90 25 80 Z"
            fill="url(#logoGradient)"
          />
          {/* Pixels */}
          <rect x="25" y="75" width="8" height="8" fill="hsl(175, 80%, 45%)" />
          <rect x="25" y="85" width="8" height="8" fill="hsl(175, 80%, 45%)" />
          <rect x="35" y="85" width="8" height="8" fill="hsl(175, 80%, 45%)" />
          <rect x="15" y="65" width="8" height="8" fill="hsl(175, 80%, 50%)" />
          <rect x="15" y="75" width="8" height="8" fill="hsl(175, 80%, 50%)" />
        </g>
      </svg>
      <span className="text-lg font-bold tracking-tight text-foreground">Freelixy</span>
    </Link>
  );
}
