import { useEffect } from 'react';
import { X } from 'lucide-react';

// Visible through the end of January 20, 2027 (IST); automatically vanishes starting Jan 21, 2027 00:00 IST.
export const NEW_YEAR_EXPIRY_MS = new Date('2027-01-21T00:00:00+05:30').getTime();
const DISMISS_KEY = 'nexontech-ny2027-dismissed';

interface NewYearBannerProps {
  visible: boolean;
  onDismiss: () => void;
}

interface BulbSpec {
  x: number;
  y: number;
  color: string;
  glow: string;
  delay: string;
  duration: string;
}

const BULB_PALETTE = [
  { color: '#FDE047', glow: 'rgba(253, 224, 71, 0.72)' }, // warm gold
  { color: '#A3FF12', glow: 'rgba(163, 255, 18, 0.65)' }, // neon lime
  { color: '#FB7185', glow: 'rgba(251, 113, 133, 0.68)' }, // soft ruby
  { color: '#60A5FA', glow: 'rgba(96, 165, 250, 0.68)' }, // winter blue
  { color: '#FDBA74', glow: 'rgba(253, 186, 116, 0.72)' }, // warm amber
];

// Exact quadratic Bezier arc positions matching "M0,4 Q100,26 200,4 T..."
const BULBS: BulbSpec[] = Array.from({ length: 24 }, (_, i) => {
  const count = 24;
  const x = ((i + 0.5) / count) * 1200;
  const localT = (x % 200) / 200;
  const y = 4 + 44 * localT * (1 - localT);
  const palette = BULB_PALETTE[i % BULB_PALETTE.length];
  return {
    x,
    y,
    color: palette.color,
    glow: palette.glow,
    delay: `${(i % 6) * 0.45}s`,
    duration: `${2.8 + (i % 4) * 0.55}s`,
  };
});

export function isNewYearSeasonActive(): boolean {
  if (typeof window === 'undefined') return false;
  if (Date.now() >= NEW_YEAR_EXPIRY_MS) return false;
  try {
    return sessionStorage.getItem(DISMISS_KEY) !== '1';
  } catch {
    return true;
  }
}

export function NewYearBanner({ visible, onDismiss }: NewYearBannerProps) {
  useEffect(() => {
    if (!visible) return;
    const remaining = NEW_YEAR_EXPIRY_MS - Date.now();
    if (remaining <= 0) {
      onDismiss();
      return;
    }
    if (remaining <= 86_400_000) {
      const timer = window.setTimeout(onDismiss, remaining);
      return () => window.clearTimeout(timer);
    }
  }, [visible, onDismiss]);

  if (!visible) return null;

  const handleDismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    onDismiss();
  };

  return (
    <div
      role="region"
      aria-label="New Year 2027 wishes"
      className="nt-no-print relative overflow-hidden border-b border-[#DCDFE6] dark:border-[#242832] bg-[#14171E] text-[#F5F7FA]"
    >
      {/* Draped serial Christmas string lights across the top edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-8 block pointer-events-none select-none"
      >
        {/* Subtle dark green-charcoal wire arcs */}
        <path
          d="M0,4 Q100,26 200,4 Q300,26 400,4 Q500,26 600,4 Q700,26 800,4 Q900,26 1000,4 Q1100,26 1200,4"
          fill="none"
          stroke="#334155"
          strokeWidth="1.4"
        />
        {BULBS.map((bulb, idx) => (
          <g key={idx}>
            {/* Tiny socket cap */}
            <rect
              x={bulb.x - 2}
              y={bulb.y - 3}
              width="4"
              height="3.5"
              rx="0.8"
              fill="#475569"
            />
            {/* Soft outer halo */}
            <circle
              cx={bulb.x}
              cy={bulb.y + 4.5}
              r="7"
              fill={bulb.glow}
              className="nt-light-glow"
              style={{
                animationDelay: bulb.delay,
                animationDuration: bulb.duration,
              }}
            />
            {/* Glass bulb core */}
            <ellipse
              cx={bulb.x}
              cy={bulb.y + 4.5}
              rx="3"
              ry="4.2"
              fill={bulb.color}
              className="nt-light-bulb"
              style={{
                animationDelay: bulb.delay,
                animationDuration: bulb.duration,
              }}
            />
          </g>
        ))}
      </svg>

      {/* Festive New Year 2027 wishes line */}
      <div className="max-w-[1200px] mx-auto px-6 pb-2.5 pt-0.5 flex items-center justify-center relative">
        <p className="text-center text-xs sm:text-[13px] leading-snug pr-8 sm:pr-0">
          <span className="font-display font-semibold text-[#FDE047] tracking-tight">
            Happy New Year 2027
          </span>
          <span aria-hidden="true" className="mx-2 text-[#64748B]">
            ·
          </span>
          <span className="text-[#E2E8F0]">
            Wishing you, your team, and your family a joyful, prosperous, and seamlessly automated year ahead from NexonTech Solutions.
          </span>
        </p>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Hide New Year 2027 wishes"
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-6 h-6 rounded-md text-[#94A3B8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
