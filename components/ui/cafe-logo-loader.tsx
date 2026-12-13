export function CafeLogoLoader({
  onDrawingComplete,
}: {
  onDrawingComplete?: () => void;
} = {}) {
  return (
    <div className="flex flex-col items-center gap-4">
      <svg
        aria-hidden="true"
        className="h-20 w-20"
        fill="none"
        viewBox="0 0 64 64"
      >
        <g
          stroke="#e98015"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="cafe-loader-draw cafe-loader-leaves"
            strokeWidth="4"
            d="M29 19C18 19 12 12 12 5c10 0 17 5 17 14Zm6 0C35 9 42 5 52 5c0 8-6 14-17 14Z"
          />
          <circle
            className="cafe-loader-draw cafe-loader-fruit"
            cx="32"
            cy="41"
            r="20"
            strokeWidth="4"
          />
          <g className="cafe-loader-rays" strokeWidth="4">
            <path
              onAnimationEnd={onDrawingComplete}
              d="M32 27v8m0 12v8M18 41h8m12 0h8M22 31l6 6m8 8 6 6m0-20-6 6m-8 8-6 6"
            />
          </g>
          <circle
            className="cafe-loader-center"
            cx="32"
            cy="41"
            r="2.5"
            fill="#e98015"
            stroke="none"
          />
        </g>
      </svg>
      <span className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
        Orange Café
      </span>
    </div>
  );
}
