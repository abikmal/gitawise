/** Decorative lotus ornament used as section dividers and accents. */
export function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g fill="currentColor">
        {/* center petal */}
        <path d="M32 4c3.5 6 5 12 5 17.5C37 29 34.8 34 32 36c-2.8-2-5-7-5-14.5C27 16 28.5 10 32 4z" />
        {/* inner side petals */}
        <path
          opacity="0.75"
          d="M20 10c5 4 8.4 8.6 10 13.2 1.4 4.2 1.3 8.3.1 11.3-3.3-.8-6.8-3.9-9.1-8.8C19 21 18.7 15.4 20 10z"
        />
        <path
          opacity="0.75"
          d="M44 10c-5 4-8.4 8.6-10 13.2-1.4 4.2-1.3 8.3-.1 11.3 3.3-.8 6.8-3.9 9.1-8.8C45 21 45.3 15.4 44 10z"
        />
        {/* outer side petals */}
        <path
          opacity="0.45"
          d="M8 19c6 1.6 10.8 4.3 14.1 7.6 2.9 3 4.7 6.4 5.2 9.4-3.3 1-8-.1-12.2-3C10.9 30 8.6 24.6 8 19z"
        />
        <path
          opacity="0.45"
          d="M56 19c-6 1.6-10.8 4.3-14.1 7.6-2.9 3-4.7 6.4-5.2 9.4 3.3 1 8-.1 12.2-3C53.1 30 55.4 24.6 56 19z"
        />
      </g>
    </svg>
  );
}

/** Horizontal rule with a lotus centered on it. */
export function LotusDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500/60 sm:w-24" />
      <Lotus className="h-6 w-10 text-flame-500" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500/60 sm:w-24" />
    </div>
  );
}
