import type { RideServiceId } from '../lib/dili-mock';
import { ServiceIcon } from './service-icon';

export function HeroCarArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 170"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dili-hero-car" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#FFE680" />
          <stop offset="0.55" stopColor="#F6B800" />
          <stop offset="1" stopColor="#E2A800" />
        </linearGradient>
        <clipPath id="dili-hero-window">
          <path d="M122 64 L140 64 C143 64 145 66 146 69 L152 94 L122 94 Z" />
        </clipPath>
      </defs>

      <ellipse cx="116" cy="153" rx="96" ry="8" fill="#141414" opacity="0.16" />

      <path
        d="M13 126 C13 112 23 104 41 101 L70 96 L95 69 C101 62 110 58 121 58 L156 58 C170 58 181 64 189 76 L199 95 L208 99 C216 102 219 108 219 118 L219 125 C219 131 214 135 208 135 L24 135 C17 135 13 131 13 126 Z"
        fill="url(#dili-hero-car)"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M101 63 C107 59.5 114 57.5 122 57.5 L150 57.5"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.5"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <path
        d="M76 94 L98 69 C101 66 105 64 110 64 L116 64 L116 94 Z"
        fill="#262626"
        stroke="#141414"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M93 91 L108 69"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M122 64 L140 64 C143 64 145 66 146 69 L152 94 L122 94 Z"
        fill="#262626"
        stroke="#141414"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <g clipPath="url(#dili-hero-window)">
        <path d="M124 100 C125 88 131 84 137 84 C143 84 149 88 150 100 Z" fill="#F5F5F7" />
        <circle cx="137" cy="76" r="7.4" fill="#F0C39B" />
        <path
          d="M129.5 76 C129.5 69.5 133 67 137.5 67 C142.5 67 145.5 71 144.5 77 C141 73 135 72 129.5 76 Z"
          fill="#141414"
        />
        <path
          d="M132 84 L137 90 L142 84"
          fill="none"
          stroke="#F6B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M125 91 L146 67"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M128 90 C121 84 117 76 116 69"
        fill="none"
        stroke="#F5F5F7"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <circle cx="115.5" cy="66" r="4.6" fill="#F0C39B" stroke="#141414" strokeWidth="1.4" />

      <path d="M118 96 L118 130" fill="none" stroke="#141414" strokeOpacity="0.22" strokeWidth="1.5" />
      <rect x="124" y="102" width="14" height="4" rx="2" fill="#141414" opacity="0.8" />

      <text
        x="99"
        y="124"
        textAnchor="middle"
        fontFamily="'Barlow Condensed', sans-serif"
        fontSize="14"
        fontWeight="800"
        fill="#141414"
        letterSpacing="0.4"
      >
        DILI
      </text>

      <rect x="15" y="106" width="11" height="9" rx="3" fill="#FFFFFF" stroke="#141414" strokeWidth="1.5" />
      <rect x="207" y="104" width="10" height="8" rx="3" fill="#141414" />
      <path d="M16 129 H216" fill="none" stroke="#141414" strokeOpacity="0.18" strokeWidth="1.4" />

      <circle cx="64" cy="135" r="17" fill="#141414" />
      <circle cx="64" cy="135" r="7.5" fill="#E5E7EB" />
      <circle cx="64" cy="135" r="3" fill="#141414" />
      <circle cx="178" cy="135" r="17" fill="#141414" />
      <circle cx="178" cy="135" r="7.5" fill="#E5E7EB" />
      <circle cx="178" cy="135" r="3" fill="#141414" />

      <path
        d="M24 44 l3.2 7 7 3.2 -7 3.2 -3.2 7 -3.2 -7 -7 -3.2 7 -3.2 z"
        fill="#FFFFFF"
        opacity="0.65"
      />
      <circle cx="52" cy="30" r="3" fill="#FFFFFF" opacity="0.55" />
      <circle cx="196" cy="42" r="4" fill="#141414" opacity="0.12" />
    </svg>
  );
}

const deliveryWindowRows = [16, 38, 60, 82, 104, 126];
const deliveryWindowColumns = [266, 283, 300];

export function DeliveryPromoArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dili-promo-delivery-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFD0DF" />
          <stop offset="0.55" stopColor="#E7E4DC" />
          <stop offset="1" stopColor="#D8C8B4" />
        </linearGradient>
      </defs>

      <rect width="320" height="200" fill="url(#dili-promo-delivery-sky)" />
      <circle cx="86" cy="46" r="38" fill="#FFFFFF" opacity="0.42" />

      <rect x="0" y="86" width="58" height="80" fill="#8F9CAB" opacity="0.45" />
      <rect x="8" y="98" width="8" height="10" fill="#FFFFFF" opacity="0.35" />
      <rect x="24" y="98" width="8" height="10" fill="#FFFFFF" opacity="0.35" />
      <rect x="40" y="98" width="8" height="10" fill="#FFFFFF" opacity="0.35" />
      <rect x="8" y="118" width="8" height="10" fill="#FFFFFF" opacity="0.35" />
      <rect x="24" y="118" width="8" height="10" fill="#FFFFFF" opacity="0.35" />

      <rect x="208" y="30" width="52" height="140" fill="#2C333D" />
      <rect x="218" y="44" width="9" height="11" fill="#F6B800" opacity="0.8" />
      <rect x="233" y="44" width="9" height="11" fill="#DCE3EA" opacity="0.35" />
      <rect x="218" y="66" width="9" height="11" fill="#DCE3EA" opacity="0.35" />
      <rect x="233" y="66" width="9" height="11" fill="#DCE3EA" opacity="0.25" />
      <rect x="218" y="88" width="9" height="11" fill="#DCE3EA" opacity="0.25" />
      <rect x="233" y="88" width="9" height="11" fill="#F6B800" opacity="0.55" />

      <rect x="256" y="0" width="64" height="172" fill="#1C2128" />
      {deliveryWindowRows.flatMap((y) =>
        deliveryWindowColumns.map((x, columnIndex) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="9"
            height="11"
            fill="#F5F5F7"
            opacity={(x + y + columnIndex) % 5 === 0 ? 0.42 : 0.2}
          />
        )),
      )}

      <rect y="150" width="320" height="4" fill="#F1EDE4" opacity="0.35" />
      <rect y="152" width="320" height="48" fill="#2E3239" />
      <rect x="18" y="178" width="36" height="5" rx="2.5" fill="#F6B800" opacity="0.85" />
      <rect x="86" y="178" width="36" height="5" rx="2.5" fill="#F6B800" opacity="0.85" />
      <rect x="152" y="178" width="36" height="5" rx="2.5" fill="#F6B800" opacity="0.85" />
      <rect x="268" y="178" width="36" height="5" rx="2.5" fill="#F6B800" opacity="0.85" />

      <line x1="140" y1="118" x2="158" y2="124" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
      <rect x="114" y="72" width="46" height="44" rx="7" fill="#F6B800" stroke="#141414" strokeWidth="2" />
      <path d="M114 84 H160" stroke="#141414" strokeOpacity="0.22" strokeWidth="1.6" />
      <text
        x="137"
        y="102"
        textAnchor="middle"
        fontFamily="'Barlow Condensed', sans-serif"
        fontSize="17"
        fontWeight="800"
        fill="#141414"
        letterSpacing="0.4"
      >
        DILI
      </text>

      <circle cx="148" cy="152" r="13" fill="#141414" />
      <circle cx="148" cy="152" r="5" fill="#9CA3AF" />
      <circle cx="216" cy="152" r="13" fill="#141414" />
      <circle cx="216" cy="152" r="5" fill="#9CA3AF" />
      <path d="M136 148 L145 128 C147 123 152 120 158 120 L176 120 L191 148 Z" fill="#141414" />
      <path
        d="M178 130 L198 130 L206 113 L214 113"
        fill="none"
        stroke="#141414"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M197 130 L208 104 L214 128 Z" fill="#141414" />

      <circle cx="178" cy="74" r="10" fill="#F0C39B" stroke="#141414" strokeWidth="1.6" />
      <path d="M178 83 L178 90" stroke="#F0C39B" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M163 124 C163 105 166 93 172 88 L183 88 C191 95 193 110 193 124 Z"
        fill="#F5F5F7"
        stroke="#141414"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M167 75 C166 65 172 59 180 60 C187 61 191 67 189 76 L184 76 C181 70 174 68 167 75 Z"
        fill="#141414"
      />
      <path d="M183 93 C194 97 202 104 208 110" fill="none" stroke="#F5F5F7" strokeWidth="6.5" strokeLinecap="round" />
      <path
        d="M183 93 C194 97 202 104 208 110"
        fill="none"
        stroke="#141414"
        strokeOpacity="0.2"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="209" cy="111" r="3.8" fill="#F0C39B" stroke="#141414" strokeWidth="1.2" />
      <path d="M168 122 C172 132 178 138 183 141" fill="none" stroke="#141414" strokeWidth="8" strokeLinecap="round" />
      <path d="M181 142 L190 143" fill="none" stroke="#141414" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function MotoPromoArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dili-promo-moto-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9C63D" />
          <stop offset="0.55" stopColor="#E38F1B" />
          <stop offset="1" stopColor="#6B4A1F" />
        </linearGradient>
      </defs>

      <rect width="320" height="200" fill="url(#dili-promo-moto-sky)" />
      <circle cx="244" cy="72" r="54" fill="#FFE08A" opacity="0.5" />

      <path d="M32 40 H86" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      <path d="M48 54 H112" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 68 H70" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />

      <rect x="0" y="128" width="70" height="72" fill="#2A2118" opacity="0.8" />
      <rect x="62" y="108" width="48" height="92" fill="#33271B" />
      <rect x="74" y="120" width="8" height="10" fill="#F6B800" opacity="0.55" />
      <rect x="90" y="120" width="8" height="10" fill="#F6B800" opacity="0.3" />
      <rect x="74" y="140" width="8" height="10" fill="#F6B800" opacity="0.3" />
      <rect x="250" y="118" width="70" height="82" fill="#2A2118" opacity="0.85" />
      <rect x="264" y="134" width="8" height="10" fill="#F6B800" opacity="0.4" />
      <rect x="282" y="134" width="8" height="10" fill="#F6B800" opacity="0.25" />
      <rect x="300" y="134" width="8" height="10" fill="#F6B800" opacity="0.4" />

      <rect y="148" width="320" height="52" fill="#1C1813" />
      <rect y="148" width="320" height="3" fill="#FFE08A" opacity="0.3" />
      <rect x="16" y="176" width="38" height="5" rx="2.5" fill="#F6B800" opacity="0.8" />
      <rect x="76" y="176" width="38" height="5" rx="2.5" fill="#F6B800" opacity="0.8" />
      <rect x="136" y="176" width="38" height="5" rx="2.5" fill="#F6B800" opacity="0.8" />
      <rect x="280" y="176" width="30" height="5" rx="2.5" fill="#F6B800" opacity="0.8" />

      <circle cx="182" cy="164" r="14" fill="#141414" />
      <circle cx="182" cy="164" r="5.5" fill="#E2A800" />
      <circle cx="256" cy="164" r="14" fill="#141414" />
      <circle cx="256" cy="164" r="5.5" fill="#E2A800" />
      <path d="M170 160 L180 136 C182 130 188 127 194 127 L214 127 L232 160 Z" fill="#141414" />
      <path
        d="M220 140 L240 140 L250 118 L258 118"
        fill="none"
        stroke="#141414"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M238 140 L250 108 L258 134 Z" fill="#141414" />

      <path d="M202 132 C202 108 205 92 213 86 L226 86 C234 93 238 112 238 132 Z" fill="#F6B800" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
      <path d="M198 98 C192 102 191 114 195 124 L203 126 L204 100 Z" fill="#141414" />
      <circle cx="220" cy="70" r="13" fill="#141414" />
      <path d="M226 66 L236 69 L233 76 L225 74 Z" fill="#FFFFFF" opacity="0.8" />
      <path d="M220 82 L220 89" stroke="#F0C39B" strokeWidth="6" strokeLinecap="round" />
      <path d="M228 92 C240 98 250 110 254 118" fill="none" stroke="#141414" strokeWidth="9" strokeLinecap="round" />
      <path d="M228 92 C240 98 250 110 254 118" fill="none" stroke="#F6B800" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="255" cy="119" r="4" fill="#F0C39B" stroke="#141414" strokeWidth="1.2" />
      <path d="M210 130 C214 142 222 150 228 153" fill="none" stroke="#141414" strokeWidth="9" strokeLinecap="round" />
      <path d="M226 154 L236 155" fill="none" stroke="#141414" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

const thumbThemes: Record<RideServiceId, string> = {
  car: 'from-[#DCE4EC] via-[#C5D0DC] to-[#9EACBC]',
  moto: 'from-[#F4E8D6] via-[#E5D0B4] to-[#C5A780]',
  delivery: 'from-[#FFE18F] via-[#F6B800] to-[#E0A300]',
};

interface HistoryThumbnailProps {
  service: RideServiceId;
  className?: string;
}

export function HistoryThumbnail({ service, className = '' }: HistoryThumbnailProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${thumbThemes[service]} ${className}`}
    >
      <span className="absolute -right-4 -top-5 h-16 w-16 rounded-full bg-white/40" />
      <span className="absolute -bottom-7 -left-4 h-20 w-20 rounded-full bg-white/25" />
      <span className="absolute inset-x-0 bottom-0 h-5 bg-dili-dark/10" />
      <ServiceIcon
        service={service}
        className="relative h-8 w-8 text-dili-dark drop-shadow-[0_2px_2px_rgba(255,255,255,0.35)]"
        strokeWidth={1.6}
      />
    </span>
  );
}
