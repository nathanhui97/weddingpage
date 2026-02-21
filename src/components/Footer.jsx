export default function Footer() {
  return (
    <footer className="py-14 px-6 bg-sage/12 border-t border-sage/15">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-2xl md:text-3xl text-charcoal/80 mb-1">
          Nathan & Nicole
        </h2>
        <p className="font-serif text-base text-rose italic">
          June 7, 2026 &bull; Burlington
        </p>

        <div className="flex items-center justify-center gap-3 my-5">
          <WatercolorPawFooter color="#9bb89a" />
          <span className="block w-8 h-px bg-sage/25" />
          <WatercolorHeart />
          <span className="block w-8 h-px bg-sage/25" />
          <WatercolorPawFooter color="#d4a0ac" />
        </div>

        <p className="text-sm text-warm-gray max-w-md mx-auto leading-relaxed">
          We are so grateful to have you in our lives and can&apos;t wait to celebrate
          this special day with the people we love most.
        </p>

        <div className="mt-6 text-xs text-warm-gray/50">
          <p>Made with love (and paw prints)</p>
        </div>
      </div>
    </footer>
  );
}

function WatercolorPawFooter({ color }) {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <g opacity="0.45">
        <ellipse cx="8" cy="7" rx="2.2" ry="2.8" fill={color} />
        <ellipse cx="16" cy="7" rx="2.2" ry="2.8" fill={color} />
        <ellipse cx="4.5" cy="13" rx="2" ry="2.5" fill={color} />
        <ellipse cx="19.5" cy="13" rx="2" ry="2.5" fill={color} />
        <path d="M12 22c-4 0-7-3-7-5.5S9 12 12 12s7 2 7 4.5S16 22 12 22z" fill={color} />
      </g>
    </svg>
  );
}

function WatercolorHeart() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5">
      <defs>
        <filter id="wcHeart">
          <feTurbulence baseFrequency="0.06" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="1" />
        </filter>
      </defs>
      <g filter="url(#wcHeart)" opacity="0.45">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#d4a0ac" />
      </g>
    </svg>
  );
}
