import { Target } from 'lucide-react';

const AnimatedGlobe = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-25 -25 50 50"
      width="28"
      height="28"
      className="drop-shadow-lg"
    >
      <defs>
        <path
          id="land-sm"
          d="M-10.4 6.4l-0.8-0.8-0.8-0.8c-1.2-0.2-2 0-2-1-0.4-2.4 0-4.8 1-6.8 0.4-1 0-1.8-1-2-1-0.2-2 0.2-2.8 0.8l-0.8 0.6-0.8 0.8-0.4 0.6-0.4 0.6-0.4 0.8-0.6 0.6-0.6 0.4-0.8 0.4-0.8 0.2-0.8 0.2-0.6 0.2-0.6 0-0.6-0.2-0.6-0.2-0.6-0.4-0.4-0.6-0.4-0.8-0.4-1-0.4-1-0.6-0.8-0.8-0.6-1-0.4-1-0.4-1.2-0.2-1.4 0-1.4 0.2-1.2 0.4-1 0.6-0.8 0.8-0.8 1-0.6 1-0.6 1.2-0.6 1.2-0.4 1.2-0.4 1.4-0.2 1.4-0.2 1.4 0 1.2 0 1.2 0.2 1 0.2 1 0.2 0.8 0.4 0.8 0.4 0.6 0.4 0.6 0.6 0.4 0.8 0.2 0.8 0.2 1 0 1 0 1-0.2 1-0.2 0.8-0.4 0.8-0.4 0.6-0.6 0.4-0.8 0.4-0.8 0.2-0.8 0.2-0.8 0-0.8 0-0.6 0.2-0.6 0.2-0.4 0.4-0.4 0.6-0.4 0.8-0.2 0.8-0.2 1 0 1 0 1 0.2 1 0.2 0.8 0.4 0.6 0.4 0.6 0.6 0.4 0.8 0.4 0.8 0.2 0.8 0.2 0.8 0 0.8 0 0.6-0.2 0.6-0.2 0.4-0.4 0.4-0.6 0.4-0.8 0.2-0.8 0.2-1 0-1z"
          fill="hsl(var(--primary))"
          opacity="0.7"
        />
        <clipPath id="clip-sm">
          <circle cx="0" cy="0" r="20" />
        </clipPath>
      </defs>
      <circle cx="0" cy="0" r="20" fill="hsl(var(--primary) / 0.1)" />
      <g clipPath="url(#clip-sm)">
        <g>
          <use href="#land-sm" />
          <use href="#land-sm" transform="translate(40 0)" />
          <animateTransform
            attributeName="transform"
            type="translate"
            from="0 0"
            to="-40 0"
            dur="15s"
            repeatCount="indefinite"
          />
        </g>
      </g>
      <circle
        cx="0"
        cy="0"
        r="20"
        stroke="hsl(var(--primary))"
        strokeWidth="0.5"
        fill="none"
        opacity="0.3"
      />
    </svg>
  );

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <AnimatedGlobe />
      <h1 className="text-xl font-bold tracking-tight text-sidebar-foreground">
        NOVAFind
      </h1>
    </div>
  );
}
