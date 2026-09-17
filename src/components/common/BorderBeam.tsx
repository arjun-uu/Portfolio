import { cn } from '../../utils/cn';

interface BorderBeamProps {
  className?: string;
  duration?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  rx?: number | string;
}

export function BorderBeam({
  className,
  duration = 6,
  borderWidth = 1.5,
  colorFrom = '#10b981',
  colorTo = '#06b6d4',
  rx = '8',
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20',
        className
      )}
    >
      <svg
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorFrom} stopOpacity="1" />
            <stop offset="50%" stopColor={colorTo} stopOpacity="0.8" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect
          x={borderWidth}
          y={borderWidth}
          width={`calc(100% - ${borderWidth * 2}px)`}
          height={`calc(100% - ${borderWidth * 2}px)`}
          rx={rx}
          fill="none"
          stroke="url(#beam-gradient)"
          strokeWidth={borderWidth}
          strokeDasharray="180 500"
          className="animate-border-laser"
          style={{
            animationDuration: `${duration}s`,
            filter: 'drop-shadow(0 0 5px rgba(16, 185, 129, 0.75))',
          }}
        />
      </svg>
    </div>
  );
}

