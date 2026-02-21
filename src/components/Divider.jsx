export default function Divider() {
  return (
    <div className="flex items-center justify-center py-4 px-6">
      <div className="flex-1 max-w-24 h-px bg-gradient-to-r from-transparent to-rose/30" />
      <div className="mx-3 flex items-center gap-2">
        <WatercolorPaw className="w-5 h-5 text-rose" side="left" />
        <WatercolorLeaf className="w-5 h-5" />
        <WatercolorPaw className="w-5 h-5 text-rose" side="right" />
      </div>
      <div className="flex-1 max-w-24 h-px bg-gradient-to-l from-transparent to-sage/30" />
    </div>
  );
}

function WatercolorPaw({ className, side }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ transform: side === "right" ? "scaleX(-1)" : undefined }}>
      <defs>
        <filter id={`wcPaw${side}`}>
          <feTurbulence baseFrequency="0.06" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="1" />
        </filter>
      </defs>
      <g filter={`url(#wcPaw${side})`} opacity="0.45">
        <ellipse cx="8" cy="7" rx="2.2" ry="2.8" fill="#dbb882" />
        <ellipse cx="16" cy="7" rx="2.2" ry="2.8" fill="#dbb882" />
        <ellipse cx="4.5" cy="13" rx="2" ry="2.5" fill="#c9a66a" />
        <ellipse cx="19.5" cy="13" rx="2" ry="2.5" fill="#c9a66a" />
        <path d="M12 22c-4 0-7-3-7-5.5S9 12 12 12s7 2 7 4.5S16 22 12 22z" fill="#dbb882" />
      </g>
    </svg>
  );
}

function WatercolorLeaf({ className }) {
  return (
    <svg viewBox="0 0 24 28" fill="none" className={className}>
      <defs>
        <filter id="wcLeafDiv">
          <feTurbulence baseFrequency="0.06" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="1" />
        </filter>
      </defs>
      <g filter="url(#wcLeafDiv)" opacity="0.45">
        <path d="M12 2 Q20 10 18 20 Q15 26 12 27 Q9 26 6 20 Q4 10 12 2Z" fill="#9bb89a" />
        <path d="M12 6 Q12 15 12 25" stroke="#7a9e7e" strokeWidth="0.6" opacity="0.5" />
        <path d="M12 12 Q9 10 7 14" stroke="#7a9e7e" strokeWidth="0.5" opacity="0.4" />
        <path d="M12 17 Q15 15 17 18" stroke="#7a9e7e" strokeWidth="0.5" opacity="0.4" />
      </g>
    </svg>
  );
}
